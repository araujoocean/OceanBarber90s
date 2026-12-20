/* links de WhatsApp */
$('#bookWa').href=wa('Olá! Gostaria de agendar um horário na Ocean Barber.');
$('#ctWa').href=wa('Olá! Vim pelo site da Ocean Barber 90s.');
$('#proWa').href=wa('Olá, Adrian! Gostaria de agendar um corte.');

/* menu mobile */
const mb=$('#menuBtn'),ml=$('#menuList');
mb.onclick=()=>{const o=ml.classList.toggle('on');mb.setAttribute('aria-expanded',o)};
ml.onclick=e=>{if(e.target.tagName==='A'){ml.classList.remove('on');mb.setAttribute('aria-expanded',false)}};

/* serviços */
$('#svcList').innerHTML=SITE.services.map(s=>`<div class="row"><div><h3>${s.name}</h3><small>${s.desc}</small></div><span class="dots"></span><span class="pr">${money(s.price)}</span></div>`).join('')
+SITE.extras.map(x=>`<div class="row"><div><h3>${x.name}</h3></div><span class="dots"></span><span class="pr" style="font-size:1.2rem">${x.value}</span></div>`).join('');

/* planos */
$('#planList').innerHTML=SITE.plans.map(p=>{const per=p.price/p.cuts;return `<article class="plan${p.hl?' hl':''}"><h3>${p.name}</h3><span class="n">${p.cuts} cortes por mês</span><div class="p">${money(p.price)}<small> / 30 dias</small></div><p class="eco">Sai a ${money(per)} por corte.</p><a class="btn alt" target="_blank" rel="noopener" href="${wa('Olá! Quero saber mais sobre o '+p.name+' ('+p.cuts+' cortes por mês, '+money(p.price)+').')}">Consultar no WhatsApp</a></article>`}).join('');

/* galeria + lightbox */
$('#gal').innerHTML=SITE.gallery.map((g,i)=>g.src
 ?`<figure><button data-i="${i}" aria-label="Ampliar: ${g.alt}"><img src="${g.src}" alt="${g.alt}" style="aspect-ratio:${g.ratio};object-fit:cover" loading="lazy"></button></figure>`
 :`<figure><div class="empty" style="aspect-ratio:${g.ratio}">Foto do corte<br>em breve</div></figure>`).join('');
const lb=$('#lb');
$('#gal').onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=SITE.gallery[b.dataset.i];$('#lbImg').src=g.src;$('#lbImg').alt=g.alt;lb.classList.add('on');$('#lbClose').focus()};
const closeLb=()=>lb.classList.remove('on');
lb.onclick=e=>{if(e.target!==$('#lbImg'))closeLb()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLb()});
