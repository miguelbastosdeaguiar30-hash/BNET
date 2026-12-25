// BNET — service worker do push (FCM web), onda 4 item 20.
// Fica ao lado do index.html no GitHub Pages (mesma pasta = mesmo escopo).
// Só mostra a notificação quando a BNET está fechada/em segundo plano;
// quem envia é o push-worker.js (Cloudflare) — sem ele, nada chega.
// A config abaixo é a pública do Firebase (a mesma do index.html).
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

const firebaseConfig = {
  apiKey: "AIzaSyAX6Kg0MSRWfAbMXJe08UOPRknA9JaajeA",
  authDomain: "bnet-bfcff.firebaseapp.com",
  projectId: "bnet-bfcff",
  storageBucket: "bnet-bfcff.firebasestorage.app",
  messagingSenderId: "1086727287447",
  appId: "1:1086727287447:web:4711c97794322b8ffdefd2"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  self.registration.showNotification(n.title || "BNET", {
    body: n.body || "Nova mensagem na BNET",
    tag: "bnet-" + (d.kind || "push"),
    renotify: true,
    data: d,
  });
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
      for (const c of list) {
        if ("focus" in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
