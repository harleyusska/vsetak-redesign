/* ВсеТак — концепт. Спільні шапка, підвал, дані товарів, кошик. */
const ICONS = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="star" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></symbol>
  <symbol id="heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.3-9.2C1.6 7.8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.4 3.3 4.3 6.3C19.5 15.4 12 20 12 20z"/></symbol>
  <symbol id="cart" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20.5" r="1.2"/><circle cx="17.5" cy="20.5" r="1.2"/></symbol>
  <symbol id="truck" viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></symbol>
  <symbol id="gift" viewBox="0 0 24 24"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9S10.5 4 8 4.5 7 9 12 9zm0 0s1.5-5 4-4.5S17 9 12 9z"/></symbol>
  <symbol id="shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>
  <symbol id="return" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/></symbol>
  <symbol id="search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></symbol>
  <symbol id="user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></symbol>
  <symbol id="menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></symbol>
  <symbol id="check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
  <symbol id="box" viewBox="0 0 24 24"><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5L12 12l9-4.5M12 12v9"/></symbol>
  <symbol id="spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></symbol>
  <symbol id="clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
  <symbol id="filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></symbol>
  <symbol id="arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="card" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></symbol>
  <symbol id="cash" viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></symbol>
  <symbol id="split" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.5 6"/></symbol>
  <symbol id="phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></symbol>
  <symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></symbol>
  <symbol id="eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
</svg>`;

const THEMES = ['Новорічні','Квіти','Тварини','Природа','На кухню','Люди','Україна','Дитячі'];
// [id, назва, розмір, ціна, тема, тип, мітка, стара ціна]
const RAW = [
 ['p01','Різдвяна казка','40×50',850,'Новорічні','mosaic','hit'],
 ['p02','Українське Різдво','60×60',1800,'Новорічні','mosaic','new'],
 ['p03','Зима в горах','40×40',780,'Природа','mosaic','new'],
 ['p04','Коза з подарунком','40×40',780,'Тварини','mosaic','new'],
 ['p05','Світло зимової казки','30×50',750,'Новорічні','mosaic','new'],
 ['p06','Біла ведмедиця з малюком','30×50',750,'Тварини','mosaic',''],
 ['p07','Цариця з леопардами','60×80',2400,'Люди','mosaic',''],
 ['p08','Капучино','40×50',1045,'На кухню','mosaic','holo'],
 ['p09','Сінабони','40×50',1045,'На кухню','mosaic','holo'],
 ['p10','Ніжний подарунок','40×50',490,'Квіти','mosaic','sale',650],
 ['p11','Дівчина в піонах','30×40',450,'Люди','mosaic',''],
 ['p12','Єдинороги на узбережжі','30×40',450,'Дитячі','mosaic',''],
 ['p13','Розкішні квіти в кошику','40×65',1180,'Квіти','mosaic','hit'],
 ['p14','Зрізані соняшники. Ван Гог','40×50',840,'Квіти','mosaic',''],
 ['p15','Зимові будиночки','40×50',840,'Новорічні','mosaic','hit'],
 ['p16','Погляд сови','40×50',840,'Тварини','mosaic',''],
 ['p17','Харків. Кришталева струя','40×50',840,'Україна','mosaic',''],
 ['p18','Світанок в лісі','40×60',1100,'Природа','mosaic',''],
 ['p19','Вид з вікна','45×65',1250,'Природа','mosaic',''],
 ['p20','Чарівний сад','45×65',1250,'Природа','mosaic','sale',1450],
 ['p21','Лимонна гілка та оливи','40×50',523,'На кухню','pbn',''],
 ['p22','Зимовий вечір у горах','40×50',523,'Новорічні','pbn','hit'],
 ['p23','Мона Ліза. Леонардо да Вінчі','40×50',523,'Люди','pbn',''],
 ['p24','Доброго вечора, ми з України','40×50',523,'Україна','pbn',''],
];
const PRODUCTS = RAW.map(([id,name,size,price,theme,type,label,old],i)=>{
  const [w,h]=size.split('×').map(Number); const area=w*h;
  const level = area<=1300?1:area<=2600?2:3;
  return {id,name,size,price,theme,type,label,old,img:`img/p/${id}.webp`,
    level, hours: type==='pbn'?Math.round(area/160):Math.round(area/55),
    rating:(4.6+((i*7)%5)/10).toFixed(1), reviews:6+((i*13)%40), area};
});
const LEVELS=['','Легко','Середньо','Для досвідчених'];
const fmt = n => n.toLocaleString('uk-UA').replace(/ /g,' ') + ' ₴';
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- store (живе між сторінками, якщо браузер дозволяє) ---------- */
const store = {
  get(k,d){try{const v=localStorage.getItem('vt_'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('vt_'+k,JSON.stringify(v))}catch(e){}}
};
let CART = store.get('cart',[]);           // [{id,qty}]
let FAVS = new Set(store.get('favs',['p01']));
const saveCart=()=>{store.set('cart',CART);renderCart()};
const EXTRA=[{id:'a_lapka',name:'Органайзер «Лапка» 6 в 1',price:395,img:'img/a2.webp',size:''}];
const byId = id => PRODUCTS.find(p=>p.id===id) || EXTRA.find(p=>p.id===id) || {id,name:'Товар',price:0,img:'',size:''};
const sz = p => p.size? p.size+' см' : 'аксесуар';
function addToCart(id,qty=1,silent){const it=CART.find(x=>x.id===id);it?it.qty+=qty:CART.push({id,qty});saveCart();if(!silent)openCart();}
function cartTotal(){return CART.reduce((s,x)=>s+byId(x.id).price*x.qty,0)}
function cartCount(){return CART.reduce((s,x)=>s+x.qty,0)}

/* ---------- layout ---------- */
function header(active){
  const nav=[['catalog.html','Алмазна мозаїка','mosaic'],['catalog.html?type=pbn','Картини за номерами','pbn'],['catalog.html','Органайзери та інструменти'],['catalog.html','Рамки і підрамники'],['catalog.html?theme=Дитячі','Набори для дітей'],['catalog.html?theme=Новорічні','Новорічні сюжети ❄','xmas','hot'],['catalog.html?sale=1','Знижки']];
  return `
  <div class="concept">Концепт редизайну ВсеТак · <b>демо</b> · рейтинги, відгуки й окремі ціни — приклад <a href="index.html">← до презентації</a></div>
  <div class="promo"><div class="wrap">
    <span><svg class="i"><use href="#truck"/></svg>Безкоштовна доставка від 1500 ₴</span>
    <span><svg class="i"><use href="#gift"/></svg>Лак у подарунок до кожного набору</span>
    <span><svg class="i"><use href="#return"/></svg>Обмін і повернення 14 днів</span>
  </div></div>
  <header class="site">
    <div class="wrap hdr">
      <a class="logo" href="home.html"><span class="mark">В</span><span class="t">ВсеТак</span></a>
      <button class="catbtn" id="catBtn" aria-expanded="false"><svg class="i"><use href="#menu"/></svg><span>Каталог</span></button>
      <form class="search" action="catalog.html"><svg class="i" style="color:var(--muted)"><use href="#search"/></svg><input name="q" placeholder="Сюжет, розмір, «подарунок мамі»…"><kbd>/</kbd></form>
      <nav class="hicons">
        <a class="hicon hide-m" href="#"><svg class="i"><use href="#user"/></svg><small>Увійти</small></a>
        <a class="hicon" href="#"><svg class="i"><use href="#heart"/></svg><small>Бажане</small><span class="badge" id="favBadge"></span></a>
        <button class="hicon" id="cartTop"><svg class="i"><use href="#cart"/></svg><small>Кошик</small><span class="badge" id="cartBadge"></span></button>
      </nav>
    </div>
    <div class="wrap nav">${nav.map(([h,t,k,c])=>`<a href="${h}" class="${k&&k===active?'on':''} ${c||''}">${t}</a>`).join('')}</div>
    <div class="mega" id="mega"><div class="wrap">
      <div><h5>Алмазна мозаїка</h5><ul><li><a href="catalog.html">Усі набори</a></li><li><a href="catalog.html?level=1">Для початківців</a></li><li><a href="catalog.html">З підрамником</a></li><li><a href="catalog.html">Зі спец. стразами 💎</a></li><li><a href="catalog.html?sale=1">Розпродаж</a></li></ul></div>
      <div><h5>За тематикою</h5><ul>${THEMES.slice(0,6).map(t=>`<li><a href="catalog.html?theme=${t}">${t}</a></li>`).join('')}</ul></div>
      <div><h5>Картини за номерами</h5><ul><li><a href="catalog.html?type=pbn">Усі картини</a></li><li><a href="catalog.html?type=pbn">З фарбами металік</a></li><li><a href="catalog.html?type=pbn">40×50 см</a></li></ul><h5 style="margin-top:18px">Аксесуари</h5><ul><li><a href="catalog.html">Органайзери</a></li><li><a href="catalog.html">Інструменти</a></li></ul></div>
      <div><h5>Подарунки</h5><ul><li><a href="home.html#quiz">Підбір за 30 секунд</a></li><li><a href="catalog.html">Мамі / бабусі</a></li><li><a href="catalog.html?theme=Дитячі">Дитині</a></li><li><a href="#">Сертифікати</a></li></ul></div>
      <a class="promo-card" href="catalog.html?theme=Новорічні" style="background-image:url(img/p/p15.webp)"><div><small>Колекція</small><div class="serif" style="font-size:22px">Новорічні сюжети</div><small>48 наборів →</small></div></a>
    </div></div>
  </header>`;
}
function footer(){return `
  <footer class="site"><div class="wrap">
    <div class="fgrid">
      <div><a class="logo" href="home.html" style="color:#fff"><span class="mark">В</span>ВсеТак</a><p style="margin-top:14px;max-width:300px">Український магазин для рукоділля: алмазна мозаїка, картини за номерами, органайзери та інструменти.</p>
        <div class="socials"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Telegram">TG</a><a href="#" aria-label="Facebook">FB</a><a href="#" aria-label="Threads">@</a></div></div>
      <div><h4>Покупцям</h4><ul><li><a href="#">Доставка і оплата</a></li><li><a href="#">Обмін і повернення</a></li><li><a href="#">Клуб постійних клієнтів</a></li><li><a href="#">Подарункові сертифікати</a></li></ul></div>
      <div><h4>Каталог</h4><ul><li><a href="catalog.html">Алмазна мозаїка</a></li><li><a href="catalog.html?type=pbn">Картини за номерами</a></li><li><a href="catalog.html">Органайзери</a></li><li><a href="catalog.html">Рамки</a></li></ul></div>
      <div><h4>−10% на перше замовлення</h4><p>Промокод і добірка новинок — раз на тиждень, без спаму.</p><form class="sub-form" onsubmit="event.preventDefault();toast('Готово! Промокод на пошті (демо)')"><input type="email" placeholder="Ваш email" aria-label="Email"><button>OK</button></form></div>
    </div>
    <div class="fbot"><span>© 2026 ВсеТак · концепт редизайну</span><span>Пн–Пт 9:00–18:00 · 097 285 43 70</span></div>
  </div></footer>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Кошик">
    <div class="dh"><h3 class="serif">Кошик</h3><button id="dClose" aria-label="Закрити"><svg class="i"><use href="#close"/></svg></button></div>
    <div class="db" id="dBody"></div>
    <div class="df"><div class="tot"><span>Разом</span><span id="dTot">0 ₴</span></div><a class="btn btn-main" href="checkout.html">Оформити замовлення</a><button class="btn btn-ghost" id="dCont">Продовжити покупки</button></div>
  </aside>
  <div class="modal" id="qv"><div class="box" id="qvBox"></div></div>
  <div class="toast" id="toast"></div>`;}

/* ---------- card ---------- */
const LBL={new:['new','Новинка'],hit:['hit','Хіт'],sale:['sale','Знижка'],holo:['holo','💎 Голограмні стрази']};
function card(p){
  const l=p.label?`<span class="lbl ${LBL[p.label][0]}">${LBL[p.label][1]}</span>`:'';
  return `<article class="card" data-id="${p.id}">
    <a class="ph" href="product.html"><img src="${p.img}" alt="${p.name}" loading="lazy"><div class="lbls">${l}</div></a>
    <button class="f ${FAVS.has(p.id)?'on':''}" data-fav="${p.id}" aria-label="В бажане"><svg class="i"><use href="#heart"/></svg></button>
    <button class="qv" data-qv="${p.id}">Швидкий перегляд</button>
    <div class="bd">
      <a class="nm" href="product.html">${p.type==='pbn'?'Картина за номерами':'Алмазна мозаїка'} «${p.name}»</a>
      <div class="sub"><span>${p.size} см</span>·<span>${LEVELS[p.level]}</span>·<span style="display:flex;gap:3px;align-items:center"><svg><use href="#star"/></svg>${p.rating}</span></div>
      <div class="pr"><div><b>${fmt(p.price)}</b>${p.old?`<s>${fmt(p.old)}</s>`:''}</div><button class="add" data-add="${p.id}" aria-label="В кошик"><svg class="i"><use href="#cart"/></svg></button></div>
    </div></article>`;
}

function renderCart(){
  const n=cartCount(), b=$('#cartBadge'); if(b){b.textContent=n;b.classList.toggle('on',n>0)}
  const fb=$('#favBadge'); if(fb){fb.textContent=FAVS.size;fb.classList.toggle('on',FAVS.size>0)}
  const body=$('#dBody'); if(!body) return;
  const tot=cartTotal();
  if(!CART.length){body.innerHTML='<div class="empty">Кошик поки порожній 🛍️<br><a href="catalog.html" style="color:var(--brand);font-weight:700">Перейти до каталогу</a></div>'}
  else{
    const left=Math.max(0,1500-tot);
    body.innerHTML=CART.map(x=>{const p=byId(x.id);return `<div class="ditem"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${sz(p)} · ${x.qty} шт.</small></div><div class="x"><b>${fmt(p.price*x.qty)}</b><button style="color:var(--muted);font-size:12px" data-rm="${x.id}">Видалити</button></div></div>`}).join('')+
    `<div class="ditem"><img src="img/lak.webp" alt="" style="object-fit:contain;background:var(--bg)"><div><b>Лак акриловий 20 мл</b><small>Подарунок</small></div><b class="x" style="color:var(--ok)">0 ₴</b></div>
     <div class="progress"><div>${left?`Ще <b>${fmt(left)}</b> до безкоштовної доставки`:'🎉 Доставка безкоштовна'}</div><span><i style="width:${Math.min(100,tot/15)}%"></i></span></div>`;
  }
  $('#dTot').textContent=fmt(tot);
}
function openCart(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeAll(){$$('#drawer,#scrim,#qv').forEach(e=>e.classList.remove('on'))}
function quickView(id){
  const p=byId(id);
  $('#qvBox').innerHTML=`<img src="${p.img}" alt=""><div class="inf"><button class="close" data-close aria-label="Закрити"><svg class="i"><use href="#close"/></svg></button>
    <span class="eyebrow">${p.type==='pbn'?'Картина за номерами':'Алмазна мозаїка'} · ${p.theme}</span>
    <h3 class="serif" style="font-size:26px;line-height:1.2">${p.name}</h3>
    <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:13px">
      <span class="lbl">${p.size} см</span><span class="lbl">${LEVELS[p.level]}</span><span class="lbl">≈ ${p.hours} год</span><span class="lbl">★ ${p.rating} · ${p.reviews} відгуків</span></div>
    <p style="color:var(--muted);font-size:14px">У наборі: полотно ${p.type==='pbn'?'з контурами і номерами, акрилові фарби, пензлі':'з клейовою основою на підрамнику, стрази з номерами, стілус, пінцет, лоток'}. Лак — у подарунок.</p>
    <div style="font-size:30px;font-weight:800">${fmt(p.price)}</div>
    <div style="color:var(--ok);font-weight:700;font-size:13.5px">● В наявності · відправимо сьогодні</div>
    <div style="display:flex;gap:10px;margin-top:auto;flex-wrap:wrap"><button class="btn btn-main" data-add="${p.id}" style="flex:1">В кошик</button><a class="btn btn-ghost" href="product.html">Детальніше</a></div></div>`;
  $('#qv').classList.add('on');$('#scrim').classList.add('on');
}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)}

function mountLayout(active){
  document.body.insertAdjacentHTML('afterbegin',ICONS+header(active));
  document.body.insertAdjacentHTML('beforeend',footer());
  renderCart();
  const mega=$('#mega'),cb=$('#catBtn');
  cb.onclick=()=>{const on=mega.classList.toggle('on');cb.setAttribute('aria-expanded',on)};
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-add],[data-fav],[data-qv],[data-rm],[data-close],#cartTop,#scrim,#dClose,#dCont');
    if(!e.target.closest('#mega,#catBtn'))mega.classList.remove('on');
    if(!t)return;
    if(t.dataset.add){e.preventDefault();$('#qv').classList.remove('on');addToCart(t.dataset.add)}
    else if(t.dataset.fav){e.preventDefault();const id=t.dataset.fav;FAVS.has(id)?FAVS.delete(id):FAVS.add(id);store.set('favs',[...FAVS]);t.classList.toggle('on');renderCart();toast(FAVS.has(id)?'Додано в бажане':'Прибрано з бажаного')}
    else if(t.dataset.qv){e.preventDefault();quickView(t.dataset.qv)}
    else if(t.dataset.rm){CART=CART.filter(x=>x.id!==t.dataset.rm);saveCart()}
    else if(t.id==='cartTop')openCart();
    else closeAll();
  });
  $('#qv').addEventListener('click',e=>{if(e.target.id==='qv')closeAll()});
  addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();mega.classList.remove('on')}
    if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('.search input').focus()}});
}
