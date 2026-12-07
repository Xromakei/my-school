const CACHE_NAME = 'school-diary-v16';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
  // Если у тебя есть icon.png, добавь его сюда: './icon.png'
];

// Установка: кэшируем файлы
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Активация: удаляем старый кэш, если версия обновилась
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Перехват запросов: отдаем из кэша, если нет сети
self.addEventListener('fetch', e => {
  // Для навигации (открытия страницы) всегда отдаем index.html
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then(response => {
        return response || fetch(e.request);
      })
    );
    return;
  }

  // Для остальных файлов: сначала кэш, потом сеть
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    }).catch(() => {
      // Если нет сети и нет в кэше — ничего не делаем
    })
  );
});
