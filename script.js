/* ═══════════════════ VELOZ — script.js ═══════════════════ */

/* ── CURSOR ── */
const cur = document.querySelector('.cursor');
const crg = document.querySelector('.cursor-ring');
if(cur){
  document.addEventListener('mousemove',e=>{
    cur.style.left=crg.style.left=e.clientX+'px';
    cur.style.top=crg.style.top=e.clientY+'px';
  });
  document.querySelectorAll('a,button,.pcard,.nav-icon').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.classList.add('hov');crg.classList.add('hov')});
    el.addEventListener('mouseleave',()=>{cur.classList.remove('hov');crg.classList.remove('hov')});
  });
}

/* ── NAVBAR ── */
const nav = document.getElementById('nav');
if(nav) window.addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>40));

/* ── ACTIVE LINK ── */
const pg = location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{
  if(a.getAttribute('href')===pg) a.classList.add('active');
});

/* ── MENU MOBILE ── */
const tog  = document.querySelector('.nav-tog');
const nls  = document.querySelector('.nav-links');
tog?.addEventListener('click',()=>{
  nls?.classList.toggle('open');
  const sp=tog.querySelectorAll('span');
  if(nls?.classList.contains('open')){
    sp[0].style.transform='rotate(45deg) translate(5px,5px)';
    sp[1].style.opacity='0';
    sp[2].style.transform='rotate(-45deg) translate(5px,-5px)';
  } else {
    sp.forEach(s=>{s.style.transform='';s.style.opacity=''});
  }
});

/* ── CARRINHO ── */
let cart = JSON.parse(localStorage.getItem('veloz')||'[]');

function saveCart(){ localStorage.setItem('veloz',JSON.stringify(cart)) }

function updateBadge(){
  const total = cart.reduce((a,i)=>a+i.qty,0);
  document.querySelectorAll('.cart-badge').forEach(b=>{
    b.textContent=total;
    b.style.display=total>0?'flex':'none';
  });
}

function openCart(){
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
  renderCart();
}

function closeCart(){
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
}

function renderCart(){
  const body=document.getElementById('cartBody');
  const total=document.getElementById('cartTotalVal');
  if(!body) return;
  if(!cart.length){
    body.innerHTML='<div class="cart-empty"><i class="bi bi-bag"></i>Seu carrinho está vazio</div>';
  } else {
    body.innerHTML=cart.map((item,i)=>`
      <div class="cart-item">
        <div class="cart-item-img"><img src="${item.img}" alt="${item.nome}"></div>
        <div class="cart-item-info">
          <div class="cart-item-nome">${item.nome}</div>
          <div class="cart-item-tam">Tamanho: ${item.tam}</div>
          <div class="cart-item-preco">R$ ${item.preco}</div>
        </div>
        <button class="cart-item-rm" onclick="removeCart(${i})"><i class="bi bi-x-lg"></i></button>
      </div>`).join('');
  }
  const soma = cart.reduce((a,i)=>a+parseFloat(i.preco.replace(',','.')),0);
  if(total) total.textContent='R$ '+soma.toFixed(2).replace('.',',');
}

function addCart(nome,preco,img,tam='42'){
  cart.push({nome,preco,img,tam,qty:1});
  saveCart(); updateBadge();
  showToast('✓ Adicionado ao carrinho');
}

function removeCart(i){
  cart.splice(i,1);
  saveCart(); updateBadge(); renderCart();
}

window.addCart=addCart; window.removeCart=removeCart;
window.openCart=openCart; window.closeCart=closeCart;

document.getElementById('cartOverlay')?.addEventListener('click',closeCart);
updateBadge();

/* ── TOAST ── */
function showToast(msg){
  let t=document.querySelector('.toast-v');
  if(!t){t=document.createElement('div');t.className='toast-v';document.body.appendChild(t)}
  t.innerHTML=`<i class="bi bi-check-circle-fill"></i>${msg}`;
  t.classList.add('on');
  setTimeout(()=>t.classList.remove('on'),2800);
}
window.showToast=showToast;

/* ── REVEAL ── */
const obs=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(e.isIntersecting){
      const d=parseFloat(e.target.dataset.d||0);
      setTimeout(()=>e.target.classList.add('on'),d*1000);
      obs.unobserve(e.target);
    }
  });
},{threshold:.08});
document.querySelectorAll('.rev,.rev-l,.rev-r').forEach(el=>obs.observe(el));

/* ── COUNTDOWN ── */
document.querySelectorAll('.countdown').forEach(el=>{
  const end=Date.now()+parseInt(el.dataset.h||24)*3600000;
  const tick=()=>{
    const d=end-Date.now();
    if(d<=0){el.textContent='00:00:00';return}
    const h=String(Math.floor(d/3600000)).padStart(2,'0');
    const m=String(Math.floor((d%3600000)/60000)).padStart(2,'0');
    const s=String(Math.floor((d%60000)/1000)).padStart(2,'0');
    el.textContent=`${h}:${m}:${s}`;
  };
  tick(); setInterval(tick,1000);
});

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(!t) return;
    e.preventDefault();
    window.scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:'smooth'});
    nls?.classList.remove('open');
  });
});
