const $=s=>document.querySelector(s),L=$('#loader'),f=n=>n.toLocaleString('en-KE');
const WA='254140928845',TEL='+254140928845';

/* video loader on every button and button-like link */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,WAIT=calm?300:1400;
L.innerHTML=`<div class="lbox" role="status" aria-label="Loading"><video src="loader.mp4" muted playsinline preload="auto"${calm?' poster="logo.webp"':''}></video><div class="lbar"><span></span></div></div>`;
const V=L.querySelector('video');V.muted=true;
let busy=false,pass=false,timer;
const hide=()=>{clearTimeout(timer);busy=false;L.classList.remove('on');V.pause()};
function load(done){busy=true;L.classList.remove('on');void L.offsetWidth;L.classList.add('on');
if(!calm){V.currentTime=0;V.play().catch(()=>V.poster='logo.webp')}
timer=setTimeout(()=>{hide();if(done)done()},WAIT)}
addEventListener('pageshow',hide);
document.addEventListener('click',e=>{if(pass)return;
if(busy){e.preventDefault();e.stopImmediatePropagation();return}
const el=e.target.closest('button,.btn,header a,nav a,.bar a,.float a,footer a,a.more');
if(!el||(el.form&&el.type=='submit')||e.ctrlKey||e.metaKey||e.shiftKey)return;
const a=el.closest('a[href]');
/* new tabs and phone calls must open at once, or the browser blocks them */
if(a&&(a.target||a.protocol!==location.protocol)){load();return}
e.preventDefault();e.stopImmediatePropagation();
const page=a&&!(a.hash&&a.pathname===location.pathname);
load(()=>{if(page){L.classList.add('on');location.href=a.href;return}pass=true;el.click();pass=false})},true);
$('#menu').onclick=()=>{const o=$('header nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};

/* hero slides */
const S=[...document.querySelectorAll('.slides img')];let i=0;if(S.length)setInterval(()=>{S[i].classList.remove('on');i=(i+1)%S.length;S[i].classList.add('on')},3500);

/* catalogue */
const P=[[1000,8500],[1500,10500],[2000,13500],[2500,15500],[3000,17500],[4000,22500],[5000,29500],[6000,33500],[8000,42500],[10000,59500],[12000,75000],[15000,92500],[16000,98500],[20000,137500],[24000,175500],[30000,245000]];
const COL={Black:'#1a1a1a',Green:'#1f7a3a',Orange:'#f07a12'};
const all=P.flatMap(([l,p])=>['Black','Green','Orange'].map(c=>({l,p,c})));
const idx=x=>all.findIndex(a=>a.l==x.l&&a.c==x.c);
const card=x=>`<article class="card"><span class="pic"><img data-zoom src="${x.c.toLowerCase()}.webp" alt="${f(x.l)} litre ${x.c} water tank" loading="lazy"></span><h3>${f(x.l)} L</h3><span class="col"><i class="dot" style="background:${COL[x.c]}"></i>${x.c}</span><b>KSh ${f(x.p)}</b><button data-add="${idx(x)}">Add to cart</button></article>`;
const G=$('[data-shop]');
function shop(){if(!G)return;if(G.dataset.shop=='popular'){G.innerHTML=all.filter(x=>x.c=='Black'&&[1000,2000,5000,10000].includes(x.l)).map(card).join('');return}
const q=$('#q').value.replace(/\D/g,''),s=$('#size').value,c=$('#colour').value;
const r=all.filter(x=>String(x.l).startsWith(q)&&(!c||x.c==c)&&(!s||(s=='home'?x.l<=3000:s=='farm'?x.l>3000&&x.l<=10000:x.l>10000))).sort((a,b)=>(a.p-b.p)*$('#sort').value);
G.innerHTML=r.map(card).join('');$('#count').textContent=r.length?r.length+' tanks':'No match. Try another size.'}
['q','size','colour','sort'].forEach(id=>$('#'+id)&&($('#'+id).oninput=shop));
function calc(){const n=$('#people').value*$('#use').value*$('#days').value,m=P.find(x=>x[0]>=n);$('#result').textContent=`You need about ${f(n)} L. `+(m?`Choose a ${f(m[0])} L tank (KSh ${f(m[1])}).`:'Combine two or more large tanks.')}
if($('#people')){['people','use','days'].forEach(id=>$('#'+id).oninput=calc);calc()}

/* injected UI: floating contact buttons, bottom bar, cart drawer, lightbox */
const I={
wa:'<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
tel:'<svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>',
home:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg>',
shop:'<svg viewBox="0 0 24 24"><path d="M4 7h16l-1.2 12.2a1 1 0 01-1 .8H6.2a1 1 0 01-1-.8L4 7zM8 7a4 4 0 018 0"/></svg>',
cart:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 11.4a1 1 0 001 .8h9.3a1 1 0 001-.8L20.5 7H6"/></svg>',
x:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>'};
const path=location.pathname.replace(/\/+$/,'').split('/').pop().replace('.html','');
const cur=p=>(p==''?(path==''||path=='index'):path==p)?' class="on" aria-current="page"':'';
document.body.insertAdjacentHTML('beforeend',`
<div class="float"><a class="fw" href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a><a class="fc" href="tel:${TEL}" aria-label="Call 0140 928 845">${I.tel}</a></div>
<div class="bar"><a href="./"${cur('')}>${I.home}Home</a><a href="shop"${cur('shop')}>${I.shop}Shop</a><button type="button" id="opencart" aria-label="Open cart">${I.cart}Cart<span id="badge" hidden>0</span></button></div>
<div id="veil"></div>
<aside id="drawer" aria-label="Your cart"><div class="dh"><h2>Your Cart</h2><button type="button" id="closecart" aria-label="Close cart">${I.x}</button></div>
<div class="db"><div id="cartview"><div id="cfull"><ul id="clist"></ul><div class="tot"><span>Total</span><span id="ctotal"></span></div><button type="button" class="btn full" id="tocheckout">Proceed to order</button><button type="button" class="btn alt full" id="keep">Continue shopping</button></div>
<div class="empty" id="cempty"><p>Your cart is empty.</p><a class="btn" href="shop">Browse tanks</a></div></div>
<form id="cform" hidden><h3>Proceed to order</h3><p class="lead">Your cart gives us the tank size and quantity. Fill in the rest so we can confirm the total cost and delivery schedule.</p>
<select id="f-col" required><option value="" disabled selected>Colour preference *</option><option>As selected in my cart</option><option>Black</option><option>Green</option><option>Orange</option></select>
<input id="f-name" placeholder="Full name *" autocomplete="name" required>
<input id="f-tel" type="tel" placeholder="Phone number *" autocomplete="tel" required>
<input id="f-mail" type="email" placeholder="Email *" autocomplete="email" required>
<textarea id="f-addr" placeholder="Exact delivery address, with nearby landmarks (school, church, mosque...) *" required></textarea>
<label for="f-when">Preferred delivery date &amp; time *</label><select id="f-when" required></select>
<label for="f-inst">Do you need installation?</label><select id="f-inst"><option>No</option><option>Yes</option></select>
<label for="f-tap">Do you want a fixed tap?</label><select id="f-tap"><option>No</option><option>Yes</option></select>
<textarea id="f-msg" placeholder="Message (optional)"></textarea>
<p class="note">Once we receive these details, we'll confirm the total cost and delivery schedule. Immediately after payment, delivery may take around 24–48hrs.</p>
<button type="submit" class="btn wa">Order now</button><button type="button" class="btn alt full" id="back">Back to cart</button></form></div></aside>
<div id="toast" role="status"></div>
<div id="lb"><button type="button" aria-label="Close">&times;</button><img alt=""></div>`);

/* delivery slots: from tomorrow, 14 days */
(()=>{const d=new Date(),o=['<option value="" disabled selected>Select date &amp; time</option>'];
for(let k=1;k<=14;k++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+k),t=x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
['Morning (8am–12pm)','Afternoon (12pm–5pm)'].forEach(s=>o.push(`<option>${t}, ${s}</option>`))}$('#f-when').innerHTML=o.join('')})();

/* cart */
let cart=[];try{cart=JSON.parse(localStorage.cart2||'[]').filter(x=>all[x.i])}catch(e){}
const save=()=>{try{localStorage.cart2=JSON.stringify(cart)}catch(e){}};
const total=()=>cart.reduce((a,x)=>a+all[x.i].p*x.q,0);
function render(){const n=cart.reduce((a,x)=>a+x.q,0);$('#badge').textContent=n;$('#badge').hidden=!n;
$('#cfull').hidden=!cart.length;$('#cempty').hidden=!!cart.length;if(!cart.length&&!$('#cform').hidden)view('cart');
$('#clist').innerHTML=cart.map((x,k)=>{const a=all[x.i];return `<li><img src="${a.c.toLowerCase()}.webp" alt=""><div><b>${f(a.l)} L ${a.c}</b><span>KSh ${f(a.p)} each</span></div><div class="qty"><button type="button" data-dec="${k}" aria-label="Decrease">&minus;</button><span>${x.q}</span><button type="button" data-inc="${k}" aria-label="Increase">+</button></div><button type="button" class="rm" data-del="${k}" aria-label="Remove">&times;</button></li>`}).join('');
$('#ctotal').textContent='KSh '+f(total())}
function view(v){$('#cartview').hidden=v!='cart';$('#cform').hidden=v!='form';$('.db').scrollTop=0}
function openCart(v){view(v||'cart');document.body.classList.add('cart-open');$('#opencart').classList.add('on')}
function closeCart(){document.body.classList.remove('cart-open');$('#opencart').classList.remove('on')}
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-add],[data-inc],[data-dec],[data-del],#opencart,#closecart,#veil,#keep,#tocheckout,#back,img[data-zoom],#lb');if(!t)return;const d=t.dataset;
if(d.add!==undefined){const n=+d.add,x=cart.find(c=>c.i==n);x?x.q++:cart.push({i:n,q:1});toast(`${f(all[n].l)} L ${all[n].c} added to cart`)}
else if(d.inc!==undefined)cart[+d.inc].q++;
else if(d.dec!==undefined){const x=cart[+d.dec];x.q>1?x.q--:cart.splice(+d.dec,1)}
else if(d.del!==undefined)cart.splice(+d.del,1);
else if(t.id=='opencart'){openCart();return}
else if(t.id=='closecart'||t.id=='veil'||t.id=='keep'){closeCart();return}
else if(t.id=='tocheckout'){view('form');return}
else if(t.id=='back'){view('cart');return}
else if(t.tagName=='IMG'){$('#lb img').src=t.currentSrc||t.src;$('#lb img').alt=t.alt;$('#lb').classList.add('on');return}
else if(t.id=='lb'){t.classList.remove('on');return}
save();render()});
addEventListener('keydown',e=>{if(e.key=='Escape'){$("#lb").classList.remove("on");closeCart()}});

$('#cform').onsubmit=e=>{e.preventDefault();if(!cart.length)return;const v=id=>$('#f-'+id).value.trim();
const m=['*New TopTank order*','',...cart.map((x,k)=>`${k+1}. ${f(all[x.i].l)} L ${all[x.i].c} x ${x.q} = KSh ${f(all[x.i].p*x.q)}`),'',`*Listed total:* KSh ${f(total())}`,'',
`*Colour preference:* ${v('col')}`,`*Name:* ${v('name')}`,`*Phone:* ${v('tel')}`,`*Email:* ${v('mail')}`,`*Delivery address:* ${v('addr')}`,`*Preferred delivery:* ${v('when')}`,`*Installation:* ${v('inst')}`,`*Fixed tap:* ${v('tap')}`];
if(v('msg'))m.push(`*Message:* ${v('msg')}`);
const url=`https://wa.me/${WA}?text=${encodeURIComponent(m.join('\n'))}`;const w=window.open(url,'_blank');if(w){w.opener=null;load()}else location.href=url};

shop();render();
