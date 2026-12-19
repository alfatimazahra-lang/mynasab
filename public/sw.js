const CACHE_NAME = 'mynasab-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

const CACHE_STRATEGIES = {
  // Cache-first for static assets
  STATIC: 'static-first',
  // Network-first for API calls
  NETWORK_FIRST: 'network-first',
  // Stale-while-revalidate for content
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate'
};

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip non-https requests
  if (!url.protocol.startsWith('https')) {
    return;
  }

  // Skip chrome-extension and other non-http(s) schemes
  if (!url.protocol.startsWith('http')) {
    return;
  }

  // Determine caching strategy based on request
  const strategy = getCacheStrategy(request);
  
  event.respondWith(handleRequest(request, strategy));
});

function getCacheStrategy(request: Request): string {
  const url = new URL(request.url);
  
  // Static assets - cache first
  if (
    request.destination === 'image' ||
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    url.pathname.match(/\.(js|css|png|jpg|jpeg|webp|svg|woff2?|ico)$/)
  ) {
    return CACHE_STRATEGIES.STATIC;
  }

  // API calls - network first
  if (url.pathname.startsWith('/api/') || url.hostname.includes('supabase')) {
    return CACHE_STRATEGIES.NETWORK_FIRST;
  }

  // HTML pages - stale while revalidate
  if (request.destination === 'document') {
    return CACHE_STRATEGIES.STALE_WHILE_REVALIDATE;
  }

  // Default to stale-while-revalidate
  return CACHE_STRATEGIES.STALE_WHILE_REVALIDATE;
}

async function handleRequest(request: Request, strategy: string): Promise<Response> {
  switch (strategy) {
    case 'static-first':
      return staticFirst(request);
    case 'network-first':
      return networkFirst(request);
    case 'stale-while-revalidate':
    default:
      return staleWhileRevalidate(request);
  }
}

// Cache-first strategy for static assets
async function staticFirst(request: Request): Promise<Response> {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    // Return a fallback for critical resources
    if (request.destination === 'document') {
      return new Response(
        '<!DOCTYPE html><html><body><h1>Offline</h1><p>Please check your connection</h1></body></html>',
        { headers: { 'Content-Type': 'text/html' } }
      );
    }
    throw error;
  }
}

// Network-first strategy for API calls
async function networkFirst(request: Request): Promise<Response> {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    // Fallback to cache
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline page for navigation requests
    if (request.destination === 'document') {
      return new Response(
        '<!DOCTYPE html><html><body><h1>Offline</h1><p>Please check your connection</p></body></html>',
        { headers: { 'Content-Type': 'text/html' } }
      );
    }
    
    throw error;
  }
}

// Stale-while-revalidate for content
async function staleWhileRevalidate(request: Request): Promise<Response> {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  
  // Fetch fresh version in background
  const fetchPromise = fetch(request).then((networkResponse) => {
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  }).catch(() => {
    // Ignore network errors, use cached version
  });
  
  // Return cached version immediately if available
  if (cachedResponse) {
    // Trigger background update
    fetchPromise.catch(() => {});
    return cachedResponse;
  }
  
  // No cache, wait for network
  try {
    const networkResponse = await fetchPromise;
    return networkResponse;
  } catch (error) {
    if (request.destination === 'document') {
      return new Response(
        '<!DOCTYPE html><html><body><h1>Offline</h1><p>Please check your connection</p></body></html>',
        { headers: { 'Content-Type': 'text/html' } }
      );
    }
    throw error;
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-duas') {
    event.waitUntil(syncDuas());
  } else if (event.tag === 'sync-ziyarats') {
    event.waitUntil(syncZiyarats());
  } else if (event.tag === 'sync-quran') {
    event.waitUntil(syncQuran());
  }
});

async function syncDuas() {
  // Implementation for syncing duas when online
  console.log('[SW] Syncing duas...');
}

async function syncZiyarats() {
  console.log('[SW] Syncing ziyarats...');
}

async function syncQuran() {
  console.log('[SW] Syncing quran...');
}

// Push notifications
self.addEventListener('push', (event) => {
  if (!event.data) return;
  
  const data = event.data.json();
  
  const options = {
    body: data.body,
    icon: '/icons/icon-192.png',
    badge: '/icons/badge-72.png',
    vibrate: [200, 100, 200],
    data: {
      url: data.url || '/'
    },
    actions: [
      { action: 'open', title: 'Open' },
      { action: 'close', title: 'Close' }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  if (event.action === 'close') return;
  
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      return clients.openWindow(event.notification.data.url || '/');
    })
  );
};

// Handle message from main thread
self.addEventListener('message', (event) => {
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => cache.addAll(event.data.urls))
    );
  }
});

console.log('[SW] Service Worker loaded');