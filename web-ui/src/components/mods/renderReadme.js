import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { githubReadmeImage } from '../../api/mods.js'

const tags = ('h1 h2 h3 h4 h5 h6 p br hr strong b i em del s sub sup kbd pre code blockquote ul ol li ' +
  'a img details summary div span table thead tbody tfoot tr th td').split(' ')

// Resolve relative paths from the repository root, never from the local app.
function resolveUrl(value, item, image) {
  const raw = value?.trim()
  if (!raw || raw.includes('\\')) return
  const ref = item.branch.split('/').map(encodeURIComponent).join('/')
  const blob = 'https://github.com/' + item.repo + '/blob/' + ref + '/'
  const source = 'https://raw.githubusercontent.com/' + item.repo + '/' + ref + '/'
  try {
    const url = new URL(raw, 'https://repo.invalid/')
    if (url.protocol !== 'https:' || url.username || url.password) return
    if (url.hostname === 'repo.invalid') {
      if (!image) return raw.startsWith('#') ? blob + 'README.md' + url.hash : blob + url.href.slice(url.origin.length + 1)
      return githubReadmeImage(item, decodeURIComponent(url.pathname.slice(1)))
    }
    if (!image) return url.href
    const host = url.hostname.replace(/\.+$/, '')
    if (host === 'api.github.com' || host === 'localhost' || host.endsWith('.localhost') || host.startsWith('[') ||
        /^\d+\./.test(host) || url.port) return
    if (host === 'github.com') {
      const match = /^\/([^/]+\/[^/]+)\/(?:blob|raw)\/(.+)$/.exec(url.pathname)
      if (match) return resolveUrl('https://raw.githubusercontent.com/' + match[1] + '/' + match[2], item, true)
    }
    if (url.href.startsWith(source)) {
      return githubReadmeImage(item, decodeURIComponent(url.pathname.slice(new URL(source).pathname.length)))
    }
    return url.href
  } catch { return }
}

export function renderReadme(markdown, item) {
  // Parse in an inert template so neither unsanitized HTML nor relative images
  // can trigger requests before all URLs have been rewritten.
  const template = document.createElement('template')
  template.innerHTML = marked.parse(markdown, { gfm: true, async: false })
  const content = DOMPurify.sanitize(template.content, {
    RETURN_DOM_FRAGMENT: true, ALLOWED_TAGS: tags,
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'align', 'width', 'start', 'open'],
    ALLOW_DATA_ATTR: false, ALLOW_ARIA_ATTR: false,
  })
  for (const link of content.querySelectorAll('a')) {
    const href = resolveUrl(link.getAttribute('href'), item, false)
    if (!href) {
      link.replaceWith(...link.childNodes)
      continue
    }
    link.href = href
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
  }
  for (const img of content.querySelectorAll('img')) {
    const src = resolveUrl(img.getAttribute('src'), item, true)
    if (!src) {
      img.replaceWith(img.alt)
      continue
    }
    img.loading = 'lazy'
    img.decoding = 'async'
    img.referrerPolicy = 'no-referrer'
    img.tabIndex = 0
    img.setAttribute('role', 'button')
    img.setAttribute('aria-label', '放大图片' + (img.alt ? ' ' + img.alt : ''))
    img.src = src
  }
  return content
}
