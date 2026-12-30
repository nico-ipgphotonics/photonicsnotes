const INDEX=[
 {t:'Concetti del laser',u:'concetti.html',d:'Emissione stimolata, storia, CO₂ e fibra',k:'laser storia co2 fibra emissione stimolata cavità pompaggio'},
 {t:'Sorgenti in fibra',u:'fibra.html',d:'CW, QCW, MOPA, ultrafast e applicazioni',k:'cw qcw mopa nanosecondi ultrafast verde uv applicazioni taglio saldatura marcatura'},
 {t:'Materiali e gas di processo',u:'materiali-gas.html',d:'Metalli, assorbimento, ossigeno, azoto, argon',k:'acciaio inox alluminio rame ottone titanio gas ossigeno azoto argon aria elio'},
 {t:'Calcoli e unità di misura',u:'calcoli.html',d:'BPP, M², NA, fluenza, calcolatori',k:'bpp m2 apertura numerica fluenza irradianza potenza picco energia calcolatore'},
 {t:'Ottiche gaussiane',u:'ottiche-gaussiane.html',d:'Waist, Rayleigh, divergenza, focalizzazione',k:'gaussiano waist rayleigh divergenza lente fibra accoppiamento aberrazioni'},
 {t:'Sicurezza e normativa',u:'sicurezza-normativa.html',d:'Classi laser, DPI, norme e macchine',k:'sicurezza classi dpi occhiali od mpe en 60825 iso 11553 regolamento macchine ce'}
];
document.querySelectorAll('[data-search]').forEach(input=>{
 const box=input.parentElement.querySelector('.search-results');
 input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase();
  if(q.length<2){box.innerHTML='';box.hidden=true;return}
  const hits=INDEX.filter(x=>(x.t+' '+x.d+' '+x.k).toLowerCase().includes(q));
  box.innerHTML=hits.length?hits.map(x=>`<a href="${x.u}"><strong>${x.t}</strong><small>${x.d}</small></a>`).join(''):'<a href="#">Nessun risultato<small>Prova: BPP, rame, azoto, sicurezza…</small></a>';
  box.hidden=false;
 });
 document.addEventListener('click',e=>{if(!input.parentElement.contains(e.target))box.hidden=true});
});
const num=id=>parseFloat(document.getElementById(id)?.value);
const fmt=(v,u='')=>Number.isFinite(v)?v.toLocaleString('it-IT',{maximumSignificantDigits:5})+' '+u:'—';
function calcBPP(){
 const bpp=num('bpp'),lam=num('bpp-lambda');if(!bpp||!lam)return;
 const m2=Math.PI*bpp/lam,limit=lam/Math.PI;
 document.getElementById('bpp-out').textContent=`M² ≈ ${fmt(m2)} · limite di diffrazione BPP₀ ≈ ${fmt(limit,'mm·mrad')}`;
}
function calcSpot(){
 const lam=num('spot-lambda')*1e-6,m2=num('spot-m2'),f=num('spot-f')/1000,D=num('spot-D')/1000;
 if(![lam,m2,f,D].every(Boolean))return;
 const d=4*lam*m2*f/(Math.PI*D),w=d/2,z=Math.PI*w*w/(m2*lam);
 document.getElementById('spot-out').textContent=`Diametro focale 1/e² ≈ ${fmt(d*1e6,'µm')} · zR ≈ ${fmt(z*1000,'mm')} · profondità di fuoco ≈ ${fmt(2*z*1000,'mm')}`;
}
function calcPulse(){
 const p=num('pulse-p'),f=num('pulse-f')*1000,tau=num('pulse-tau'),d=num('pulse-d');
 if(![p,f,tau,d].every(Boolean))return;
 const E=p/f,peak=E/(tau*1e-9),area=Math.PI*Math.pow(d/10,2)/4,flu=E/area;
 document.getElementById('pulse-out').textContent=`Energia impulso ≈ ${fmt(E*1000,'mJ')} · potenza di picco ≈ ${fmt(peak/1000,'kW')} · fluenza media sullo spot ≈ ${fmt(flu,'J/cm²')}`;
}
['bpp','bpp-lambda'].forEach(id=>document.getElementById(id)?.addEventListener('input',calcBPP));
['spot-lambda','spot-m2','spot-f','spot-D'].forEach(id=>document.getElementById(id)?.addEventListener('input',calcSpot));
['pulse-p','pulse-f','pulse-tau','pulse-d'].forEach(id=>document.getElementById(id)?.addEventListener('input',calcPulse));
calcBPP();calcSpot();calcPulse();
