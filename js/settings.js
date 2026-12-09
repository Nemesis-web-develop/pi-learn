/* Pi-Learn – réglages : application du thème, de la taille du texte et des animations ; synchronisation */
function theme(){document.documentElement.dataset.theme=S.theme;document.documentElement.dataset.motion=S.motion?"on":"off";document.documentElement.style.setProperty("--fs",S.fs+"px")}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.a==="sel"){S[t.dataset.k]=["fs","speed"].includes(t.dataset.k)?+t.value:t.value;if(t.dataset.k==="lang")toast("Traduction simulée");theme();save();draw()}});
Object.assign(A,{sync(){Api.sync().then(r=>{toast(`${r.pushed} notes synchronisées (mode ${r.mode})`);draw()}).catch(e=>toast(e.message))}});
