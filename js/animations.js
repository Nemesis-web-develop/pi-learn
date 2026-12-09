/* Pi-Learn – animations discrètes : barres de progression et compteurs. Désactivées par le réglage « Animations » ou la préférence système. */
const Anim={run(){
 if(!S.motion||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 document.querySelectorAll(".bar i").forEach(i=>{const w=i.style.width;i.style.width="0";i.getBoundingClientRect();i.style.transition="width .6s ease";i.style.width=w});
 document.querySelectorAll(".big").forEach(el=>{const m=el.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m)return;const to=+m[2],t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/600);el.textContent=m[1]+Math.round(to*k)+m[3];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}};
