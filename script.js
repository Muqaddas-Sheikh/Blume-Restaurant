
// Menu Data
const items=[
  {cat:'starter',img:'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600&q=80',tag:'Starter',name:'Seared Scallops',desc:'Pan-seared Atlantic scallops with cauliflower purée, crispy capers, and lemon beurre blanc.',price:'$28'},
  {cat:'starter',img:'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&q=80',tag:'Starter',name:'Foie Gras Torchon',desc:'Silky foie gras with brioche toast, fig compote, and micro herb salad.',price:'$32'},
  {cat:'main',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',tag:'Main Course',name:'Wagyu Tenderloin',desc:'A5 Wagyu with truffle jus, bone marrow butter, charred leek, and pomme purée.',price:'$95'},
  {cat:'main',img:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80',tag:'Main Course',name:'Lobster Thermidor',desc:'Whole lobster baked in rich cream, Cognac, and Gruyère cheese with fresh tarragon.',price:'$78'},
  {cat:'main',img:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',tag:'Main Course',name:'Duck Confit',desc:'Slow-cooked duck leg with cherry gastrique, sautéed spinach, and roasted root vegetables.',price:'$52'},
  {cat:'dessert',img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',tag:'Dessert',name:'Valrhona Soufflé',desc:'Warm dark chocolate soufflé with salted caramel ice cream and gold flake garnish.',price:'$22'},
];

function renderMenu(f){
  const g=document.getElementById('mgrid');
  const d=f==='all'?items:items.filter(i=>i.cat===f);
  g.innerHTML=d.map(m=>`<div class="mcard"><img class="mcard-img" src="${m.img}" alt="${m.name}" loading="lazy"/><div class="mcard-body"><div class="mcard-tag">${m.tag}</div><h3>${m.name}</h3><p>${m.desc}</p><div class="mcard-foot"><div class="mprice">${m.price}</div><div class="morder">Order Now</div></div></div></div>`).join('');
}

function fMenu(cat,btn){
  document.querySelectorAll('.mtab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

renderMenu('all');

// Navbar scroll
window.addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('scrolled',scrollY>60));

// Hamburger
const hbg=document.getElementById('hbg'),mob=document.getElementById('mobMenu');
hbg.addEventListener('click',()=>{hbg.classList.toggle('open');mob.classList.toggle('open');});

function cMob(){
  hbg.classList.remove('open');
  mob.classList.remove('open');
}

// Scroll Reveal
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(r=>obs.observe(r));

// Reservation
function submitRes(){
  const b=document.getElementById('resbtn');
  b.textContent='Reservation Confirmed!';
  b.style.background='#145214';
  setTimeout(()=>{b.textContent='Confirm Reservation';b.style.background='';},3000);
}