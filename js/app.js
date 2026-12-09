/* Pi-Learn – démarrage : navigation, réglages, rappels, service worker, routeur */
Sidebar.render();BottomNav.render();Navbar.render();theme();Notif.schedule();
window.addEventListener("hashchange",route);
// Le service worker exige http(s) ou localhost : ignoré en file://
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
route();
