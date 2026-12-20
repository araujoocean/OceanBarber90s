const money=v=>'R$ '+v.toFixed(2).replace('.',',');
const wa=t=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(t)}`;
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
