const $=s=>document.querySelector(s),L=$('#loader'),f=n=>n.toLocaleString('en-KE');
const flash=()=>{L.classList.add('on');setTimeout(()=>L.classList.remove('on'),600)};
addEventListener('pageshow',()=>L.classList.remove('on'));
document.addEventListener('click',e=>{const t=e.target.closest('a,button,summary');if(!t||e.ctrlKey||e.metaKey)return;const h=t.getAttribute('href');flash();
if(h&&!/^(mailto:|tel:|#)/.test(h)){e.preventDefault();L.classList.add('on');setTimeout(()=>location.href=t.href,500)}});
$('#menu').onclick=()=>$('header nav').classList.toggle('open');
const S=[...document.querySelectorAll('.slides img')];let i=0;if(S.length)setInterval(()=>{S[i].classList.remove('on');i=(i+1)%S.length;S[i].classList.add('on')},3500);
const P=[[1000,8500],[1500,10500],[2000,13500],[2500,15500],[3000,17500],[4000,22500],[5000,29500],[6000,33500],[8000,42500],[10000,59500],[12000,75000],[15000,92500],[16000,98500],[20000,137500],[24000,175500],[30000,245000]];
const all=P.flatMap(([l,p])=>['Black','Green','Orange'].map(c=>({l,p,c})));
let cart=[];try{cart=JSON.parse(localStorage.cart||'[]')}catch(e){}
const card=x=>`<article><img src="${x.c.toLowerCase()}.webp" alt="${f(x.l)} litre ${x.c} water tank" loading="lazy"><h3>${f(x.l)} L</h3>${x.c}<b>KSh ${f(x.p)}</b><button data-add="${all.findIndex(a=>a.l==x.l&&a.c==x.c)}">Add to quote</button></article>`;
const G=$('[data-shop]');
function shop(){if(!G)return;if(G.dataset.shop=='popular'){G.innerHTML=all.filter(x=>x.c=='Black'&&[1000,2000,5000,10000].includes(x.l)).map(card).join('');return}
const q=$('#q').value.replace(/\D/g,''),s=$('#size').value,c=$('#colour').value;
const r=all.filter(x=>String(x.l).startsWith(q)&&(!c||x.c==c)&&(!s||(s=='home'?x.l<=3000:s=='farm'?x.l>3000&&x.l<=10000:x.l>10000))).sort((a,b)=>(a.p-b.p)*$('#sort').value);
G.innerHTML=r.map(card).join('');$('#count').textContent=r.length?r.length+' tanks':'No match. Try another size.'}
function basket(){if(!$('#cart'))return;$('#cart').innerHTML=cart.map((n,k)=>`<li>${f(all[n].l)} L ${all[n].c}, KSh ${f(all[n].p)} <button data-del="${k}">Remove</button></li>`).join('')||'<li>Empty. Add a tank above.</li>';
const t=cart.reduce((a,n)=>a+all[n].p,0);$('#total').textContent='Total: KSh '+f(t);
$('#send').href='mailto:mail@toptank.com?subject=Tank quote&body='+encodeURIComponent(cart.map(n=>`${all[n].l} L ${all[n].c}`).join('\n')+'\nListed total: KSh '+f(t)+'\nMy location: ')}
document.addEventListener('click',e=>{const d=e.target.dataset;if(d.add)cart.push(+d.add);else if(d.del)cart.splice(+d.del,1);else return;try{localStorage.cart=JSON.stringify(cart)}catch(x){}basket()});
['q','size','colour','sort'].forEach(id=>$('#'+id)&&($('#'+id).oninput=shop));
function calc(){const n=$('#people').value*$('#use').value*$('#days').value,m=P.find(x=>x[0]>=n);$('#result').textContent=`You need about ${f(n)} L. `+(m?`Choose a ${f(m[0])} L tank (KSh ${f(m[1])}).`:'Combine two or more large tanks.')}
if($('#people')){['people','use','days'].forEach(id=>$('#'+id).oninput=calc);calc()}
shop();basket();