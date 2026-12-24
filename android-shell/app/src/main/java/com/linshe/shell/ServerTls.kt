package com.linshe.shell

import java.net.URI
import java.security.KeyStore
import java.security.MessageDigest
import java.security.cert.X509Certificate
import javax.net.ssl.HttpsURLConnection
import javax.net.ssl.SSLContext
import javax.net.ssl.TrustManagerFactory
import javax.net.ssl.X509TrustManager

/** 网页和通知共用同一个 HTTPS 地址及叶证书指纹。原有 HTTP 地址不走此逻辑。 */
internal object ServerTls {
    private val sakuraHost = Regex("""(?:.*\.)?(?:frp-[a-z0-9-]+\.com|natfrp\.(?:com|cloud)|nyat\.app)""")

    fun normalize(input: String): String {
        val address = input.trim()
        if (address.startsWith("https://", true)) return "https://" + address.substring(8)
        if (address.startsWith("http://", true)) return "http://" + address.substring(7)
        // 只推断常见的樱花域名，避免改变局域网主机名、自建 DNS 和 IP 的原有行为。
        val host = runCatching { URI("https://$address").host?.lowercase() }.getOrNull()
        return if (host != null && sakuraHost.matches(host)) "https://$address" else "http://$address"
    }

    fun origin(address: String?): String? {
        val uri = runCatching { URI(address ?: return null) }.getOrNull() ?: return null
        if (!uri.scheme.equals("https", true) || uri.rawUserInfo != null) return null
        val host = uri.host?.lowercase() ?: return null
        val port = if (uri.port == -1) 443 else uri.port
        return if (port in 1..65535) "https://$host:$port" else null
    }

    fun pinKey(origin: String) = "self_signed_sha256:$origin"

    /** 只允许仍在有效期内、确实由自己签发的证书进入配对流程。 */
    fun fingerprint(cert: X509Certificate): String? = runCatching {
        if (cert.subjectX500Principal != cert.issuerX500Principal) return null
        cert.checkValidity()
        cert.verify(cert.publicKey)
        MessageDigest.getInstance("SHA-256").digest(cert.encoded)
            .joinToString("") { "%02X".format(it) }
    }.getOrNull()

    /** 只在这一次通知连接上扩展信任，不改变系统默认值，也不向重定向目标传递授权。 */
    fun configureStream(conn: HttpsURLConnection, server: String, pin: String) {
        require(origin(conn.url.toString()) == server && pin.isNotEmpty())
        conn.instanceFollowRedirects = false
        val system = TrustManagerFactory.getInstance(TrustManagerFactory.getDefaultAlgorithm()).apply {
            init(null as KeyStore?)
        }.trustManagers.filterIsInstance<X509TrustManager>().single()
        val trusted = object : X509TrustManager by system {
            override fun checkServerTrusted(chain: Array<out X509Certificate>, authType: String) {
                if (chain.isNotEmpty() && fingerprint(chain.first()) == pin) return
                // 例如隧道已换成公开 CA 证书，仍须按系统规则验证。
                system.checkServerTrusted(chain, authType)
            }
        }
        conn.sslSocketFactory = SSLContext.getInstance("TLS").apply {
            init(null, arrayOf(trusted), null)
        }.socketFactory
        // 部分 frpc 自签证书仅有 CN。只对刚才配对的地址和完整证书允许以指纹验证身份。
        val defaultVerifier = conn.hostnameVerifier
        conn.setHostnameVerifier { host, session ->
            if (!host.equals(conn.url.host, true)) return@setHostnameVerifier false
            val peer = runCatching { session.peerCertificates.first() as X509Certificate }.getOrNull()
            (peer != null && fingerprint(peer) == pin) || defaultVerifier.verify(host, session)
        }
    }
}
