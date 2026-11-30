// Sin servicios externos: solo se atienden peticiones del mismo origen.
const CACHE_VERSION = 'cv-generador-v2';
const STATIC_ASSETS = [
    './',
    './index.html',
    './generator.html',
    './styles.css',
    './script.js',
    './i18n.js',
    './qr.js',
    './manifest.webmanifest',
    './templates/config.js',
    './templates/classic.js',
    './templates/modern.js',
    './templates/minimal.js',
    './templates/executive.js',
    './templates/creative.js',
    './templates/academic.js',
    './templates/ats.js',
    './templates/double.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then(cache => cache.addAll(STATIC_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys
                .filter(key => key.startsWith('cv-generador-') && key !== CACHE_VERSION)
                .map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    let url;
    try { url = new URL(event.request.url); } catch (e) { return; }
    if (url.origin !== self.location.origin) return; // nunca se contacta a terceros

    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;
            // Solo para lo que no estaba precacheado: misma origen, sin red externa.
            return fetch(event.request).then(response => {
                if (response && response.ok) {
                    const copia = response.clone();
                    caches.open(CACHE_VERSION).then(cache => cache.put(event.request, copia));
                }
                return response;
            }).catch(() => event.request.mode === 'navigate' ? caches.match('./index.html') : undefined);
        })
    );
});
