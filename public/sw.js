/** Bump when deploy must invalidate old caches */
const CACHE_NAME = 'polygraph-business-v4'

/** Only long-lived static files — never cache index.html or hashed /assets/ */
const PRECACHE_URLS = ['/manifest.webmanifest', '/logo-for-applications.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

function isHashedAsset(pathname) {
  return pathname.startsWith('/assets/')
}

function isNavigation(request) {
  return request.mode === 'navigate'
}

/** HTML: always try network first so new deploy hashes load immediately */
async function networkFirst(request) {
  try {
    const response = await fetch(request)
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME)
      await cache.put(request, response.clone())
    }
    return response
  } catch {
    const cached = await caches.match(request)
    if (cached) return cached
    throw new Error('offline')
  }
}

/** Icons / manifest: cache first, fine to stay stale briefly */
async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME)
    await cache.put(request, response.clone())
  }
  return response
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin) return

  if (isHashedAsset(url.pathname)) {
    event.respondWith(fetch(event.request))
    return
  }

  if (isNavigation(event.request) || url.pathname === '/' || url.pathname.endsWith('.html')) {
    event.respondWith(networkFirst(event.request))
    return
  }

  if (PRECACHE_URLS.includes(url.pathname)) {
    event.respondWith(cacheFirst(event.request))
    return
  }

  event.respondWith(fetch(event.request))
})
