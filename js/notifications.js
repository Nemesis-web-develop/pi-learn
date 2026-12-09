/* Pi-Learn – sons et rappels de révision (API Notification si autorisée, sinon toast) */
const SND={notify:"assets/audio/notify.wav",success:"assets/audio/success.wav"};
const Sound={play(n){try{const a=new Audio(SND[n]);a.volume=.6;a.play().catch(()=>{})}catch(e){}}};
const Notif={
 async enable(){
  if(!("Notification" in window)){toast("Notifications non prises en charge");S.notif=false;save();return}
  const p=await Notification.requestPermission();
  if(p!=="granted"){toast("Autorisation refusée");S.notif=false;save();return}
  Notif.show("Pi-Learn","Rappels de révision activés");Notif.schedule()},
 toggle(){S.notif=!S.notif;save();if(S.notif)Notif.enable().then(()=>draw());else{clearTimeout(Notif.t);draw()}},
 show(t,b){Sound.play("notify");if("Notification" in window&&Notification.permission==="granted")new Notification(t,{body:b,icon:"assets/icons/icon-192.png"});else toast(t+" – "+b)},
 schedule(){clearTimeout(Notif.t);if(S.notif)Notif.t=setTimeout(()=>Notif.show("Pi-Learn","C’est l’heure de réviser : "+CH[S.last].t),30*60000)}
};
