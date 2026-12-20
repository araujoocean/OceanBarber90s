/* ===== AGENDAMENTO ONLINE =====
 Camada de dados trocável: hoje grava só neste aparelho (localStorage).
 Para o Supabase, reimplemente list() e create() — a interface não muda. */
const bookingApi={
 list(){try{return JSON.parse(localStorage.getItem('ob_bookings')||'[]')}catch(e){return[]}},
 create(b){try{const l=this.list();l.push(b);localStorage.setItem('ob_bookings',JSON.stringify(l))}catch(e){}return Promise.resolve(b)}
};
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const slotsFor=()=>{const a=[];for(let m=SITE.open*60;m+SITE.slotMinutes<=SITE.close*60;m+=SITE.slotMinutes)a.push(`${pad(Math.floor(m/60))}:${pad(m%60)}`);return a};
const days=()=>Array.from({length:SITE.days},(_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);return d});
const fmtDate=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})};
let st={step:1,svc:null,date:null,time:null,name:'',phone:'',err:''};
const wiz=$('#wiz');
function bar(){return `<div class="steps" aria-hidden="true">${[1,2,3,4,5].map(i=>`<span class="${i<=st.step?'on':''}"></span>`).join('')}</div>`}
function render(){
 let h=bar();
 if(st.step===1){h+=`<h3>1. Escolha o serviço</h3><div class="svcs">${SITE.services.map(s=>`<button class="chip${st.svc===s.id?' sel':''}" data-svc="${s.id}"><span>${s.name}</span><span>${money(s.price)}</span></button>`).join('')}</div><div class="nav2"><span></span><button class="btn" data-go="2" ${st.svc?'':'disabled'}>Continuar</button></div>`}
 if(st.step===2){h+=`<h3>2. Escolha o dia</h3><div class="grid">${days().map(d=>{const k=key(d);return `<button class="chip${st.date===k?' sel':''}" data-date="${k}">${d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')}<small>${pad(d.getDate())}/${pad(d.getMonth()+1)}</small></button>`}).join('')}</div><div class="nav2"><button class="btn alt" data-go="1">Voltar</button><button class="btn" data-go="3" ${st.date?'':'disabled'}>Continuar</button></div>`}
 if(st.step===3){const taken=bookingApi.list().filter(b=>b.date===st.date).map(b=>b.time),now=new Date(),today=key(now)===st.date;
  h+=`<h3>3. Escolha o horário</h3><p class="note" style="margin:0 0 12px">${fmtDate(st.date)}. Funcionamos das ${SITE.open}h às ${SITE.close}h.</p><div class="grid">${slotsFor().map(t=>{const off=taken.includes(t)||(today&&(+t.slice(0,2)*60+ +t.slice(3))<=now.getHours()*60+now.getMinutes());return `<button class="chip${st.time===t?' sel':''}" data-time="${t}" ${off?'disabled':''}>${t}</button>`}).join('')}</div><p class="note">Horários riscados já passaram ou foram pedidos neste aparelho. A barbearia confirma a disponibilidade final pelo WhatsApp.</p><div class="nav2"><button class="btn alt" data-go="2">Voltar</button><button class="btn" data-go="4" ${st.time?'':'disabled'}>Continuar</button></div>`}
 if(st.step===4){h+=`<h3>4. Seus dados</h3><label>Nome<input id="fName" autocomplete="name" value="${esc(st.name)}"></label><label>Telefone com DDD<input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(64) 99999-9999" value="${esc(st.phone)}"></label><p class="err" id="err">${st.err}</p><div class="nav2"><button class="btn alt" data-go="3">Voltar</button><button class="btn" id="toReview">Revisar</button></div>`}
 if(st.step===5){const s=SITE.services.find(x=>x.id===st.svc);h+=`<h3>5. Revise e confirme</h3><div class="sum"><div><span>Serviço</span><b>${s.name}</b></div><div><span>Valor</span><b>${money(s.price)}</b></div><div><span>Dia</span><b>${fmtDate(st.date)}</b></div><div><span>Horário</span><b>${st.time}</b></div><div><span>Nome</span><b>${esc(st.name)}</b></div><div><span>Telefone</span><b>${esc(st.phone)}</b></div></div><p class="note">Pagamento na barbearia, em Pix ou dinheiro.</p><div class="nav2"><button class="btn alt" data-go="4">Corrigir</button><button class="btn" id="confirm">Confirmar agendamento</button></div>`}
 if(st.step===6){const s=SITE.services.find(x=>x.id===st.svc);const msg=`Olá! Fiz um pedido de agendamento pelo site da Ocean Barber.\n\nServiço: ${s.name} (${money(s.price)})\nDia: ${fmtDate(st.date)}\nHorário: ${st.time}\nNome: ${st.name}\nTelefone: ${st.phone}`;
  h=`<h3>Pedido registrado</h3><p>Falta um passo: envie o pedido para a barbearia pelo WhatsApp para garantir seu horário.</p><div class="sum"><div><span>${s.name}</span><b>${fmtDate(st.date)}, ${st.time}</b></div></div><div class="nav2"><button class="btn alt" id="again">Novo agendamento</button><a class="btn" target="_blank" rel="noopener" href="${wa(msg)}">Enviar pelo WhatsApp</a></div>`}
 wiz.innerHTML=h;
}
wiz.onclick=async e=>{
 const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;
 if(d.svc){st.svc=d.svc;render()}
 else if(d.date){st.date=d.date;st.time=null;render()}
 else if(d.time){st.time=d.time;render()}
 else if(d.go){st.step=+d.go;st.err='';render()}
 else if(t.id==='toReview'){
  st.name=$('#fName').value.trim();st.phone=$('#fPhone').value.trim();
  const digits=st.phone.replace(/\D/g,'');
  if(st.name.length<2)st.err='Informe seu nome.';
  else if(digits.length<10||digits.length>11)st.err='Informe o telefone com DDD, de 10 ou 11 números.';
  else{st.err='';st.step=5}
  render();if(st.err)$('#fName').focus();
 }
 else if(t.id==='confirm'){t.disabled=true;await bookingApi.create({service:st.svc,date:st.date,time:st.time,name:st.name,phone:st.phone,createdAt:new Date().toISOString()});st.step=6;render()}
 else if(t.id==='again'){st={step:1,svc:null,date:null,time:null,name:'',phone:'',err:''};render()}
};
render();
