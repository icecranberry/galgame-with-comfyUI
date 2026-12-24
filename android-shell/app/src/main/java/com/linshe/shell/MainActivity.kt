package com.linshe.shell

import android.Manifest
import android.annotation.SuppressLint
import android.app.ActivityManager
import android.content.ContentValues
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Bitmap
import org.json.JSONObject
import android.graphics.BitmapFactory
import android.content.pm.PackageManager
import android.net.Uri
import android.net.http.SslCertificate
import android.net.http.SslError
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.os.PowerManager
import android.provider.MediaStore
import android.provider.Settings
import android.util.Base64
import android.view.View
import android.view.WindowManager
import android.webkit.ValueCallback
import android.webkit.JavascriptInterface
import android.webkit.SslErrorHandler
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.animation.ObjectAnimator
import android.animation.ValueAnimator
import android.graphics.Outline
import android.media.MediaScannerConnection
import android.view.MotionEvent
import android.view.ViewOutlineProvider
import android.widget.CompoundButton
import android.widget.EditText
import android.widget.ImageView
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.core.widget.doAfterTextChanged
import java.io.File
import java.security.cert.CertificateFactory
import java.security.cert.X509Certificate
import java.util.concurrent.Executors

class MainActivity : AppCompatActivity() {

    companion object {
        private const val PREFS_NAME = "shell"
        private const val KEY_URL = "url"
        private const val ACTION_SETUP = "com.linshe.shell.SETUP"

        /** 通知服务据此判断 App 是否在前台（前台时不弹系统通知） */
        @Volatile
        var inForeground = false
    }

    private lateinit var webView: WebView
    private lateinit var gravitySensor: StandingGravitySensor
    private var gravityForeground = false
    private var gravityDestroyed = false
    private lateinit var setupPanel: View
    private lateinit var urlInput: EditText
    private lateinit var hintText: TextView
    private var openingTarget: String? = null
    private var canResumePage = false

    private val prefs by lazy { getSharedPreferences(PREFS_NAME, MODE_PRIVATE) }

    private val notifyToggleIds = mapOf(
        SseNotificationService.CAT_CHAT to R.id.notifyChat,
        SseNotificationService.CAT_MOMENTS to R.id.notifyMoments,
        SseNotificationService.CAT_COMMENTS to R.id.notifyComments,
        SseNotificationService.CAT_GROUP to R.id.notifyGroup,
        SseNotificationService.CAT_MAILBOX to R.id.notifyMailbox,
        SseNotificationService.CAT_EVENTS to R.id.notifyEvents,
    )

    // <input type="file"> 支持（头像上传等）
    private var fileChooserCallback: ValueCallback<Array<Uri>>? = null
    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        fileChooserCallback?.onReceiveValue(
            WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data)
        )
        fileChooserCallback = null
    }

    private val notifPermLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { /* 拒绝也不阻塞，网页功能不受影响 */ }

    // ── 网页相册保存（AndroidBridge.saveImage）──

    /** WebView 桥与主线程共享权限任务，避免连续点击覆盖待保存图片。 */
    private val saveLock = Any()
    private val saveExecutor = Executors.newSingleThreadExecutor()
    private var pendingSave: (() -> Unit)? = null

    private val albumPermLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) {
        val job = synchronized(saveLock) {
            pendingSave.also { pendingSave = null }
        }
        if (job != null) {
            if (hasAlbumPermission()) {
                saveExecutor.execute {
                    val message = runCatching {
                        job()
                        "已保存到相册「邻舍」"
                    }.getOrElse { "保存失败: ${it.message}" }
                    runOnUiThread { Toast.makeText(this, message, Toast.LENGTH_LONG).show() }
                }
            } else {
                Toast.makeText(this, "未获得相册权限，图片未保存。请在系统设置的应用权限中允许相册访问后重试。", Toast.LENGTH_LONG).show()
            }
        }
    }

    private fun albumPermissions(): Array<String> = when {
        Build.VERSION.SDK_INT >= 34 -> arrayOf(
            Manifest.permission.READ_MEDIA_IMAGES,
            Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED
        )
        Build.VERSION.SDK_INT >= 33 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES)
        Build.VERSION.SDK_INT >= 29 -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
        else -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE, Manifest.permission.WRITE_EXTERNAL_STORAGE)
    }

    private fun hasAlbumPermission(): Boolean {
        if (Build.VERSION.SDK_INT >= 34 &&
            checkSelfPermission(Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED) == PackageManager.PERMISSION_GRANTED
        ) return true
        return albumPermissions().filterNot {
            it == Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED
        }.all { checkSelfPermission(it) == PackageManager.PERMISSION_GRANTED }
    }

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        configureTaskDescription()

        webView = findViewById(R.id.webView)
        setupPanel = findViewById(R.id.setupPanel)
        urlInput = findViewById(R.id.urlInput)
        hintText = findViewById(R.id.hintText)

        // logo 圆角裁切
        findViewById<ImageView>(R.id.heroIcon).apply {
            clipToOutline = true
            outlineProvider = object : ViewOutlineProvider() {
                override fun getOutline(view: View, outline: Outline) {
                    val r = 20f * resources.displayMetrics.density
                    outline.setRoundRect(0, 0, view.width, view.height, r)
                }
            }
        }

        with(webView.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
            useWideViewPort = true
            loadWithOverviewMode = true
        }

        gravitySensor = StandingGravitySensor(this, ::canUseStandingGravity) { session, beta, gamma ->
            @Suppress("DEPRECATION")
            val angle = windowManager.defaultDisplay.rotation * 90
            emitGravityEvent("linshe-gravity", JSONObject()
                .put("session", session).put("beta", beta).put("gamma", gamma).put("angle", angle))
        }

        // 网页调用的原生存储桥（图片详情「下载」按钮），见 web-ui ImageLightbox
        webView.addJavascriptInterface(WebBridge(), "AndroidBridge")

        webView.webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                gravitySensor.stop()
                updateGalgameSystemBars(url)
                super.onPageStarted(view, url, favicon)
            }

            override fun onPageCommitVisible(view: WebView, url: String?) {
                if (view.visibility == View.VISIBLE) {
                    openingTarget = null
                    canResumePage = true
                }
            }

            override fun onReceivedSslError(view: WebView, handler: SslErrorHandler, error: SslError) {
                handleServerCertificate(handler, error)
            }

            override fun onReceivedHttpError(
                view: WebView, request: WebResourceRequest, errorResponse: WebResourceResponse
            ) {
                // 旧版已保存的 HTTP 地址可能命中 frpc 的 501 页面。仅建议修改，不自动降级或覆盖地址。
                if (request.isForMainFrame && errorResponse.statusCode == 501 &&
                    request.url.scheme == "http" && openingTarget?.startsWith("http://") == true) {
                    val suggestion = "https://" + prefs.getString(KEY_URL, "").orEmpty().removePrefix("http://")
                    showSetup(getString(R.string.https_required))
                    urlInput.setText(suggestion)
                }
            }

            override fun doUpdateVisitedHistory(view: WebView, url: String?, isReload: Boolean) {
                if (!canUseStandingGravity()) gravitySensor.stop()
                updateGalgameSystemBars(url)
                super.doUpdateVisitedHistory(view, url, isReload)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView, request: WebResourceRequest
            ): Boolean {
                val url = request.url.toString()
                if (url.startsWith("http://") || url.startsWith("https://")) return false
                // 非 http 协议（tel:/mailto: 等）交给系统
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, request.url)) }
                return true
            }

            override fun onReceivedError(
                view: WebView, request: WebResourceRequest, error: WebResourceError
            ) {
                if (request.isForMainFrame && view.visibility == View.VISIBLE) {
                    showSetup("无法连接：${error.description}\n请确认地址正确且服务已启动")
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                view: WebView,
                callback: ValueCallback<Array<Uri>>,
                params: FileChooserParams
            ): Boolean {
                fileChooserCallback?.onReceiveValue(null)
                fileChooserCallback = callback
                return try {
                    fileChooserLauncher.launch(params.createIntent())
                    true
                } catch (e: Exception) {
                    fileChooserCallback = null
                    false
                }
            }
        }

        findViewById<TextView>(R.id.hideServiceNotifyBtn).setOnClickListener {
            // 跳到「后台连接」渠道的系统设置页，用户关掉即可隐藏常驻通知（服务不受影响）
            SseNotificationService.ensureChannels(this)
            runCatching {
                startActivity(Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    putExtra(Settings.EXTRA_APP_PACKAGE, packageName)
                    putExtra(Settings.EXTRA_CHANNEL_ID, SseNotificationService.SERVICE_CHANNEL_ID)
                })
            }
        }

        findViewById<TextView>(R.id.goBackgroundSettingsBtn).setOnClickListener {
            // 应用详情页：后台权限（无限制）、自启动、电池策略都在这里设置
            runCatching {
                startActivity(Intent(
                    Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.parse("package:$packageName")
                ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            }
        }

        setupSwipeToConfirm()
        urlInput.doAfterTextChanged { resetCertificatePanel() }
        findViewById<View>(R.id.cancelCertificate).setOnClickListener { showSetup(null) }
        findViewById<View>(R.id.forgetCertificate).setOnClickListener {
            val server = ServerTls.origin(urlInput.text.toString()) ?: return@setOnClickListener
            prefs.edit().remove(ServerTls.pinKey(server)).apply()
            webView.clearSslPreferences()
            if (server == ServerTls.origin(prefs.getString(KEY_URL, null))) {
                canResumePage = false
                webView.stopLoading()
                stopService(Intent(this, SseNotificationService::class.java))
            }
            resetCertificatePanel()
            hintText.text = getString(R.string.tls_removed)
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                val savedUrl = prefs.getString(KEY_URL, null)
                when {
                    // 设置页按返回：已有保存地址则回到网页
                    findViewById<View>(R.id.certificatePanel).isShown -> showSetup(null)
                    setupPanel.visibility == View.VISIBLE && savedUrl != null && canResumePage -> showWeb()
                    webView.visibility == View.VISIBLE -> handleWebBack()
                    else -> confirmExit()
                }
            }
        })

        val savedUrl = prefs.getString(KEY_URL, null)
        val initialRoute = intent?.getStringExtra("route")
        intent?.removeExtra("route")
        if (savedUrl != null && intent?.action != ACTION_SETUP) {
            // 冷启动带路由（点通知拉起）：直接加载目标页，避免先加载首页再跳转
            val target = if (initialRoute != null)
                savedUrl.trimEnd('/') + "/#" + initialRoute
            else savedUrl
            openServer(target)
            syncNotificationService()
        } else {
            showSetup(null)
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        if (intent.action == ACTION_SETUP) showSetup(null) else handleRoute(intent)
    }

    /** 通知点击 → 跳转对应页面（hash 路由） */
    private fun handleRoute(intent: Intent?) {
        val route = intent?.getStringExtra("route") ?: return
        intent.removeExtra("route")
        val base = prefs.getString(KEY_URL, null) ?: return
        showWeb()
        val current = webView.url
        if (canResumePage && current != null && current.startsWith(base.trimEnd('/'))) {
            // SPA 已加载：原地改 hash 触发 vue-router 跳转，避免整页刷新。
            // 所有通知点击都先通知前端收起移动端角色列表。
            webView.evaluateJavascript(
                "window.dispatchEvent(new Event('linshe:notification-opened'));",
                null
            )
            // 重复点击朋友圈通知时 hash 不会变化，额外通知前端执行与 Navbar 重复点击相同的刷新动作。
            if (route == "/moments") {
                webView.evaluateJavascript(
                    """
                    if (window.location.hash === '#/moments') {
                        window.dispatchEvent(new CustomEvent('linshe:route-reselected', { detail: { route: '/moments' } }));
                    } else {
                        window.location.hash = '#/moments';
                    }
                    """.trimIndent(),
                    null
                )
            } else {
                webView.evaluateJavascript("window.location.hash = '#$route';", null)
            }
        } else {
            openServer(base.trimEnd('/') + "/#" + route)
        }
    }

    override fun onResume() {
        super.onResume()
        inForeground = true
        gravityForeground = true
        notifyGravityLifecycle()
        updateGalgameSystemBars()
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        updateGalgameSystemBars()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) updateGalgameSystemBars()
    }

    /** Only the configured server's landscape Galgame uses the full display. */
    private fun updateGalgameSystemBars(url: String? = if (::webView.isInitialized) webView.url else null) {
        if (!::webView.isInitialized) return
        val current = Uri.parse(url ?: "")
        val configured = Uri.parse(prefs.getString(KEY_URL, "") ?: "")
        val route = Uri.parse(current.fragment.orEmpty())
        fun port(uri: Uri) = if (uri.port != -1) uri.port else if (uri.scheme == "https") 443 else 80
        val immersive = webView.visibility == View.VISIBLE &&
            resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE &&
            current.scheme in listOf("http", "https") && current.scheme == configured.scheme &&
            current.host != null && current.host.equals(configured.host, ignoreCase = true) &&
            port(current) == port(configured) &&
            current.path.orEmpty().trimEnd('/') == configured.path.orEmpty().trimEnd('/') &&
            route.path.orEmpty().matches(Regex("/chat/[^/]+")) && route.getQueryParameter("mode") == "galgame"
        // Cutout permission expands the window, but DecorView otherwise still
        // insets its content, exposing a blank strip beside the WebView.
        WindowCompat.setDecorFitsSystemWindows(window, !immersive)
        // Hiding system bars alone leaves a black strip beside the camera cutout.
        // Let the stage fill it; the page keeps controls inside CSS safe-area insets.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            val cutoutMode = if (immersive) {
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            } else {
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_DEFAULT
            }
            if (window.attributes.layoutInDisplayCutoutMode != cutoutMode) {
                window.attributes = window.attributes.apply { layoutInDisplayCutoutMode = cutoutMode }
                window.decorView.requestApplyInsets()
            }
        }
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        controller.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        if (immersive) controller.hide(WindowInsetsCompat.Type.systemBars())
        else controller.show(WindowInsetsCompat.Type.systemBars())
    }

    override fun onPause() {
        inForeground = false
        gravityForeground = false
        gravitySensor.stop()
        notifyGravityLifecycle()
        super.onPause()
    }

    @Suppress("DEPRECATION")
    private fun configureTaskDescription() {
        val label = getString(R.string.app_title)
        val color = getColor(R.color.page_bg)
        setTaskDescription(if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            ActivityManager.TaskDescription(label, R.mipmap.ic_launcher, color)
        } else {
            val icon = BitmapFactory.decodeResource(resources, R.drawable.ic_launcher_image)
            ActivityManager.TaskDescription(label, icon, color)
        })
    }

    private fun handleWebBack() {
        webView.evaluateJavascript(
            """(function() {
                try {
                    return typeof window.__linsheHandleAndroidBack === 'function'
                        && window.__linsheHandleAndroidBack();
                } catch (_) {
                    return false;
                }
            })();""".trimIndent()
        ) { handled ->
            if (handled != "true") moveTaskToBack(true)
        }
    }

    private fun openServer(target: String) {
        canResumePage = false
        openingTarget = target
        webView.clearSslPreferences()
        showWeb()
        webView.loadUrl(target)
    }

    private fun readCertificate(ssl: SslCertificate): X509Certificate? = runCatching {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) ssl.x509Certificate
        else {
            // Android 8/9 没有公开的 X509 getter，使用系统保存的 DER。取不到时拒绝连接。
            val der = SslCertificate.saveState(ssl)?.getByteArray("x509-certificate") ?: return null
            CertificateFactory.getInstance("X.509").generateCertificate(der.inputStream()) as X509Certificate
        }
    }.getOrNull()

    private fun handleServerCertificate(handler: SslErrorHandler, error: SslError) {
        val base = prefs.getString(KEY_URL, null)
        val server = ServerTls.origin(base)
        if (server == null || server != ServerTls.origin(error.url) || webView.visibility != View.VISIBLE) {
            handler.cancel()
            return
        }
        val allowedError = (error.primaryError == SslError.SSL_UNTRUSTED ||
            error.primaryError == SslError.SSL_IDMISMATCH) &&
            !error.hasError(SslError.SSL_EXPIRED) && !error.hasError(SslError.SSL_NOTYETVALID)
        val pin = if (allowedError) error.certificate?.let(::readCertificate)?.let(ServerTls::fingerprint) else null
        val key = ServerTls.pinKey(server)
        val saved = prefs.getString(key, null)
        if (pin != null && pin == saved) {
            // WebView 自身会按主机缓存决定。清除该缓存，后续请求继续按地址、端口和证书核对。
            handler.proceed()
            webView.clearSslPreferences()
            return
        }

        // 未配对的请求一律取消。只在主动打开服务器时提供配对，子资源不能触发更换证书。
        val target = openingTarget
        handler.cancel()
        if (target == null || ServerTls.origin(target) != server) return
        if (pin == null) {
            showSetup(getString(R.string.tls_error))
            return
        }
        showSetup(getString(if (saved == null) R.string.tls_new else R.string.tls_changed))
        val panel = findViewById<View>(R.id.certificatePanel)
        findViewById<View>(R.id.forgetCertificate).visibility = View.GONE
        val digest = pin.chunked(16).joinToString("\n") { it.chunked(4).joinToString(" ") }
        findViewById<TextView>(R.id.certificateDetails).text = getString(R.string.tls_details, server, digest)
        findViewById<View>(R.id.trustCertificate).setOnClickListener {
            if (urlInput.text.toString() != base || prefs.getString(KEY_URL, null) != base) return@setOnClickListener
            prefs.edit().putString(key, pin).apply()
            resetCertificatePanel()
            syncNotificationService()
            openServer(target)
        }
        panel.alpha = 0f
        panel.visibility = View.VISIBLE
        panel.animate().alpha(1f).setDuration(300).start()
        panel.post {
            if (panel.isShown) panel.requestRectangleOnScreen(android.graphics.Rect(0, 0, panel.width, panel.height))
        }
    }

    private fun resetCertificatePanel() {
        val panel = findViewById<View>(R.id.certificatePanel)
        if (panel.isShown) hintText.text = getString(R.string.setup_hint)
        panel.visibility = View.GONE
        findViewById<View>(R.id.trustCertificate).setOnClickListener(null)
        val server = ServerTls.origin(urlInput.text.toString())
        findViewById<View>(R.id.forgetCertificate).visibility =
            if (server != null && prefs.contains(ServerTls.pinKey(server))) View.VISIBLE else View.GONE
    }

    // ── 上滑确认（代替保存按钮：滑动过程即执行保存动作）──

    private fun setupSwipeToConfirm() {
        // 箭头持续上浮提示
        val chevron = findViewById<View>(R.id.swipeChevron)
        ObjectAnimator.ofFloat(chevron, "translationY", 0f, -10f, 0f).apply {
            duration = 1400
            repeatCount = ValueAnimator.INFINITE
            start()
        }

        val threshold = 110f * resources.displayMetrics.density
        var downY = 0f
        findViewById<View>(R.id.swipeBar).setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downY = e.rawY
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    val dy = e.rawY - downY
                    // 整个欢迎页跟手上移（带一点阻尼）
                    setupPanel.translationY = if (dy < 0) dy / 1.4f else 0f
                    true
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    val dy = e.rawY - downY
                    val url = if (e.actionMasked == MotionEvent.ACTION_UP && dy < -threshold) performSave() else null
                    if (url != null) {
                        // 动画结束后再发起加载，避免快速返回的证书提示被退场动画盖住。
                        setupPanel.animate()
                            .translationY(-setupPanel.height.toFloat())
                            .setDuration(300)
                            .withEndAction {
                                setupPanel.translationY = 0f
                                openServer(url)
                            }
                            .start()
                    } else {
                        if (e.actionMasked == MotionEvent.ACTION_UP && dy < -threshold)
                            hintText.text = getString(R.string.url_empty_hint)
                        setupPanel.animate().translationY(0f).setDuration(180).start()
                    }
                    true
                }
                else -> false
            }
        }
    }

    private fun performSave(): String? {
        if (urlInput.text.isBlank()) return null
        val url = ServerTls.normalize(urlInput.text.toString())
        val editor = prefs.edit().putString(KEY_URL, url)
        for ((cat, id) in notifyToggleIds) {
            editor.putBoolean("notify_$cat", findViewById<CompoundButton>(id).isChecked)
        }
        editor.apply()
        syncNotificationService(interactive = true)
        return url
    }

    // ── 通知服务管理 ──

    /**
     * @param interactive 仅在用户主动操作（点保存）时为 true，此时才弹权限/白名单请求；
     *                    App 启动时静默启停服务，避免拒绝过的用户每次打开都被弹窗骚扰
     */
    private fun syncNotificationService(interactive: Boolean = false) {
        val intent = Intent(this, SseNotificationService::class.java)
        val url = prefs.getString(KEY_URL, null)
        if (url != null && SseNotificationService.anyCategoryEnabled(this)) {
            if (interactive) {
                if (Build.VERSION.SDK_INT >= 33 &&
                    checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED
                ) {
                    notifPermLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                }
                requestBatteryExemption()
            }
            startForegroundService(intent)
        } else {
            stopService(intent)
        }
    }

    /** 引导用户把 App 加入电池优化白名单，否则锁屏后 SSE 连接会被 Doze 掐断 */
    @SuppressLint("BatteryLife")
    private fun requestBatteryExemption() {
        val pm = getSystemService(POWER_SERVICE) as PowerManager
        if (!pm.isIgnoringBatteryOptimizations(packageName)) {
            runCatching {
                startActivity(
                    Intent(
                        Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                        Uri.parse("package:$packageName")
                    ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                )
            }
        }
    }

    // ── 视图切换 ──

    /**
     * 暴露给 WebView 的原生桥。返回值约定（同步）：
     * "ok" 成功；"permission_pending" 已发起存储权限弹窗，授权后自动落盘；其余为错误信息。
     */
    inner class WebBridge {
        @JavascriptInterface
        fun hasStandingGravity(): Boolean = gravitySensor.supported

        @JavascriptInterface
        fun startStandingGravity(session: String?) {
            if (session == null || !session.matches(Regex("[0-9]{1,16}"))) return
            runOnUiThread {
                if (gravityDestroyed) return@runOnUiThread
                if (!gravitySensor.start(session)) {
                    emitGravityEvent("linshe-gravity", JSONObject().put("session", session).put("error", "unavailable"))
                }
            }
        }

        @JavascriptInterface
        fun stopStandingGravity(session: String?) {
            if (session == null) return
            runOnUiThread { if (!gravityDestroyed) gravitySensor.stop(session) }
        }

        @JavascriptInterface
        fun saveImage(name: String?, dataUrl: String?): String {
            val mime = Regex("^data:(image/[a-z0-9.+-]+);base64,").find(dataUrl ?: "")?.groupValues?.get(1)
                ?: return "图片数据格式错误"
            val base64 = (dataUrl ?: "").substringAfter(";base64,", "")
            if (base64.isEmpty()) return "图片数据格式错误"
            val bytes = try {
                Base64.decode(base64, Base64.DEFAULT)
            } catch (_: IllegalArgumentException) {
                return "图片数据解码失败"
            }
            val cleanName = (name ?: "")
                .replace(Regex("[\\\\/:*?\"<>|]"), "_")
                .trim()
                .ifEmpty { "image.${extForMime(mime)}" }

            return try {
                val save = {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        saveViaMediaStore(cleanName, mime, bytes)
                    } else {
                        saveToPublicPictures(cleanName, mime, bytes)
                    }
                }
                if (!hasAlbumPermission()) {
                    synchronized(saveLock) {
                        if (pendingSave != null) return "请先完成当前相册权限请求"
                        pendingSave = save
                    }
                    runOnUiThread {
                        runCatching { albumPermLauncher.launch(albumPermissions()) }.onFailure {
                            synchronized(saveLock) { pendingSave = null }
                            Toast.makeText(this@MainActivity, "无法请求相册权限，请重试", Toast.LENGTH_LONG).show()
                        }
                    }
                    return "permission_pending"
                }
                save()
                "ok"
            } catch (e: Exception) {
                e.message ?: "保存失败"
            }
        }
    }

    private fun extForMime(mime: String): String = when (mime) {
        "image/jpeg" -> "jpg"
        "image/webp" -> "webp"
        "image/gif" -> "gif"
        else -> "png"
    }

    /** Android 10+：写入公共相册 Pictures/邻舍，无需存储权限 */
    private fun saveViaMediaStore(displayName: String, mime: String, bytes: ByteArray) {
        val values = ContentValues().apply {
            put(MediaStore.MediaColumns.DISPLAY_NAME, displayName)
            put(MediaStore.MediaColumns.MIME_TYPE, mime)
            put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/邻舍")
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val uri = contentResolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
            ?: throw IllegalStateException("无法写入相册")
        try {
            contentResolver.openOutputStream(uri)?.use { it.write(bytes) }
                ?: throw IllegalStateException("无法写入相册")
            values.clear()
            values.put(MediaStore.MediaColumns.IS_PENDING, 0)
            if (contentResolver.update(uri, values, null, null) != 1) {
                throw IllegalStateException("无法发布图片到相册")
            }
        } catch (e: Exception) {
            contentResolver.delete(uri, null, null)
            throw e
        }
    }

    /** Android 8–9：写公共 Pictures 目录并触发媒体扫描（需已授权 WRITE_EXTERNAL_STORAGE） */
    private fun saveToPublicPictures(displayName: String, mime: String, bytes: ByteArray) {
        val dir = File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "邻舍")
        if (!dir.exists() && !dir.mkdirs()) throw IllegalStateException("无法创建相册目录")
        val file = uniqueFile(dir, displayName)
        try {
            file.writeBytes(bytes)
        } catch (e: Exception) {
            file.delete()
            throw e
        }
        MediaScannerConnection.scanFile(this, arrayOf(file.absolutePath), arrayOf(mime), null)
    }

    private fun uniqueFile(dir: File, name: String): File {
        var file = File(dir, name)
        if (!file.exists()) return file
        val dot = name.lastIndexOf('.')
        val stem = if (dot > 0) name.substring(0, dot) else name
        val ext = if (dot > 0) name.substring(dot) else ""
        var i = 1
        while (file.exists()) {
            file = File(dir, "$stem ($i)$ext")
            i++
        }
        return file
    }

    private fun isGravityPage(): Boolean {
        val current = Uri.parse(webView.url ?: return false)
        val configured = Uri.parse(prefs.getString(KEY_URL, null) ?: return false)
        fun port(uri: Uri) = if (uri.port != -1) uri.port else if (uri.scheme == "https") 443 else 80
        val route = current.fragment?.substringBefore('?')
        return current.scheme in listOf("http", "https") &&
            current.scheme == configured.scheme && current.host != null &&
            current.host.equals(configured.host, ignoreCase = true) && port(current) == port(configured) &&
            current.path.orEmpty().trimEnd('/') == configured.path.orEmpty().trimEnd('/') &&
            (route == "/standing-display" || route == "/games/holo-card-arena")
    }

    private fun canUseStandingGravity(): Boolean = !gravityDestroyed && gravityForeground &&
        webView.visibility == View.VISIBLE && isGravityPage()

    private fun emitGravityEvent(name: String, detail: JSONObject) {
        if (gravityDestroyed || !isGravityPage()) return
        // Re-check the route in JS as navigation may occur before evaluation executes.
        val configured = JSONObject.quote(prefs.getString(KEY_URL, "") ?: "")
        val source = "if(location.origin===new URL($configured).origin&&" +
            "['#/standing-display','#/games/holo-card-arena'].includes(location.hash.split('?')[0])){" +
            "window.dispatchEvent(new CustomEvent(" + JSONObject.quote(name) + ",{detail:" + detail.toString() + "}));}"
        webView.evaluateJavascript(source, null)
    }

    private fun notifyGravityLifecycle() {
        if (::gravitySensor.isInitialized) emitGravityEvent("linshe-gravity-lifecycle",
            JSONObject().put("active", gravityForeground && webView.visibility == View.VISIBLE))
    }

    private fun showWeb() {
        // 状态栏跟随页面配色：网页为暖米白
        window.statusBarColor = getColor(R.color.page_bg)
        window.navigationBarColor = getColor(R.color.page_bg)
        setupPanel.visibility = View.GONE
        webView.visibility = View.VISIBLE
        notifyGravityLifecycle()
        updateGalgameSystemBars()
    }

    private fun showSetup(error: String?) {
        openingTarget = null
        setupPanel.animate().cancel()
        setupPanel.translationY = 0f
        if (error != null) canResumePage = false
        // 状态栏跟随页面配色：欢迎页为冷蓝白
        window.statusBarColor = getColor(R.color.setup_bg)
        window.navigationBarColor = getColor(R.color.setup_bg)
        urlInput.setText(prefs.getString(KEY_URL, "") ?: "")
        for ((cat, id) in notifyToggleIds) {
            findViewById<CompoundButton>(id).isChecked =
                prefs.getBoolean("notify_$cat", SseNotificationService.defaultFor(cat))
        }
        hintText.text = error ?: getString(R.string.setup_hint)
        webView.visibility = View.GONE
        setupPanel.visibility = View.VISIBLE
        findViewById<View>(R.id.setupScroll).scrollTo(0, 0)
        updateGalgameSystemBars()
        if (::gravitySensor.isInitialized) gravitySensor.stop()
        notifyGravityLifecycle()
    }

    private fun confirmExit() {
        AlertDialog.Builder(this)
            .setMessage(R.string.exit_confirm)
            .setPositiveButton(R.string.exit) { _, _ -> finish() }
            .setNegativeButton(R.string.change_url) { _, _ -> showSetup(null) }
            .setNeutralButton(R.string.cancel, null)
            .show()
    }

    override fun onDestroy() {
        gravityDestroyed = true
        if (::gravitySensor.isInitialized) gravitySensor.stop()
        synchronized(saveLock) { pendingSave = null }
        saveExecutor.shutdown()
        webView.destroy()
        super.onDestroy()
    }
}
