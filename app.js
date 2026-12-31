const units=[
{name:"InfinitySorcerer",value:"60k",demand:"8/10",trend:"Stable / Dropping",image:"assets/units/InfinitySorcerer.jpg"},
{name:"CursedKing",value:"30k",demand:"Sin confirmar",trend:"Unstable",image:"assets/units/CursedKing.jpg"},
{name:"RestrictedAssassin",value:"110k",demand:"9/10",trend:"Unstable",image:"assets/units/RestrictedAssassin.jpg"},
{name:"AssistantSorcerer",value:"7.5k",demand:"9/10",trend:"Stable",image:"assets/units/AssistantSorcerer.jpg"},
{name:"VesselSorcerer",value:"5k",demand:"7/10",trend:"Stable",image:"assets/units/VesselSorcerer.jpg"},
{name:"RatioSorcerer",value:"4.5k",demand:"5/10",trend:"Stable",image:"assets/units/RatioSorcerer.jpg"},
{name:"ShadowSorcerer",value:"240k+",demand:"10/10",trend:"Rising / Unstable",image:"assets/units/ShadowSorcerer.jpg"},
{name:"DrunkSorcerer",value:"50k",demand:"Sin confirmar",trend:"Unstable",image:"assets/units/DrunkSorcerer.jpg"},
{name:"ProjectionSorcerer",value:"20k",demand:"Sin confirmar",trend:"Dropping / Unstable",image:"assets/units/ProjectionSorcerer.jpg"},
{name:"BloodCurse",value:"200",demand:"1/10",trend:"Dropping",image:"assets/units/BloodCurse.jpg"},
{name:"BoogieSorcerer",value:"20",demand:"1/10",trend:"Dropping",image:"assets/units/BoogieSorcerer.jpg"},
{name:"Middleman",value:"20",demand:"2/10",trend:"Dropping",image:"assets/units/Middleman.jpg"},
{name:"GunSorcerer (Tradeable)",value:"35k",demand:"1/10",trend:"Small Rising",image:"assets/units/GunSorcerer.jpg"}
];
const grid=document.querySelector('#unitGrid'),search=document.querySelector('#search'),count=document.querySelector('#unitCount');
function render(){const q=search.value.toLowerCase();const f=document.querySelector('.filter.active').dataset.filter;const filtered=units.filter(u=>u.name.toLowerCase().includes(q)&&(f==='Todas'||u.trend.toLowerCase().includes(f.toLowerCase())));count.textContent=filtered.length+' de '+units.length+' unidades';grid.innerHTML=filtered.map(u=>`<article class="unit-card"><img class="unit-image" src="${u.image}" alt="${u.name}"><div class="unit-info"><h3>${u.name}</h3><p class="value">${u.value}</p><p>Demanda: ${u.demand}</p><p>Tendencia: ${u.trend}</p></div></article>`).join('')||'<div class="muted">No se encontraron unidades.</div>'}
search.addEventListener('input',render);document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');render()}));
function show(view){document.querySelectorAll('.view').forEach(s=>s.classList.toggle('hidden',s.id!==view));document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.view===view));window.scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
document.querySelector('#compare').addEventListener('click',()=>{const a=Number(document.querySelector('#yourValue').value),b=Number(document.querySelector('#theirValue').value),r=document.querySelector('#result');if(!a||!b||a<0||b<0){r.className='result';r.textContent='Ingresá dos valores mayores que cero.';return}const diff=b-a,ratio=Math.abs(diff)/Math.max(a,b);r.className='result '+(ratio<=.05?'fair':diff>0?'win':'lose');r.textContent=ratio<=.05?'F (Fair): los valores son muy parecidos.':diff>0?'W (Win): recibís más valor según los números ingresados.':'L (Lose): recibís menos valor según los números ingresados.'});render();