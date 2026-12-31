'use strict';
/* Photonics Notes — ricerca interna, calcolatori, verifica dual use 6A005 (orientativa) */
const INDEX=[
 {t:'Concetti del laser',u:'01-concetti.html',d:'Emissione stimolata, storia, CO₂ e fibra',k:'laser storia co2 fibra emissione stimolata cavità pompaggio'},
 {t:'Sorgenti laser e tecnologie',u:'02-fibra.html',d:'CW, QCW, MOPA, Q-switched, ultrafast, verde/UV, diodi diretti',k:'sorgenti tecnologia fibra iterbio yb cw qcw mopa q-switched ultrafast picosecondi femtosecondi seed risonatore duty cycle verde uv diodi diretti taglio saldatura marcatura'},
 {t:'Fisica del fascio',u:'03-fisica-del-fascio.html',d:'BPP, M², NA, fluenza, irradianza',k:'bpp m2 apertura numerica fluenza irradianza potenza picco energia'},
 {t:'Ottiche gaussiane',u:'04-ottiche-gaussiane.html',d:'Waist, Rayleigh, divergenza, focalizzazione',k:'gaussiano waist rayleigh divergenza lente fibra accoppiamento aberrazioni'},
 {t:'Sicurezza e normativa',u:'05-sicurezza-normativa.html',d:'Classi laser, DPI, norme, macchine e dual use 6A005',k:'sicurezza classi dpi occhiali od mpe en 60825 iso 11553 regolamento macchine ce dual use 6a005 export control uama eur-lex'},
 {t:'Materiali e gas di processo',u:'06-materiali-gas.html',d:'Metalli, assorbimento, ossigeno, azoto, argon',k:'acciaio inox alluminio rame ottone titanio gas ossigeno azoto argon aria elio'},
 {t:'Tavola periodica',u:'07-tavola-periodica.html',d:'118 elementi, categorie, laser e metallurgia',k:'tavola periodica elementi iterbio erbio tulio neodimio ferro cromo nichel rame alluminio titanio'},
 {t:'Metallurgia e sigle AISI',u:'06-materiali-gas.html',d:'Acciai 304 316 430, alluminio, rame, titanio',k:'metallurgia aisi 304 316 430 410 420 inox en uni alluminio rame ottone titanio nichel superleghe'},
 {t:'Fibre drogate',u:'02-fibra.html#fibre-drogate',d:'Yb Er Tm Ho Nd, core cladding, fotodarkening',k:'fibre drogate droganti iterbio erbio tulio olmio neodimio core cladding fotodarkening codroganti'},
 {t:'Calcolatori',u:'08-calcolatori.html',d:'Tutti gli strumenti di calcolo',k:'calcolatori calcolatore strumenti spot rayleigh impulso irradianza dual use'},
 {t:'Calcolatore BPP e M²',u:'08.1-calc-bpp-m2.html',d:'Da BPP a M² e viceversa',k:'bpp m2 qualità fascio diffrazione calcolatore'},
 {t:'Calcolatore spot e Rayleigh',u:'08.2-calc-spot-rayleigh.html',d:'Spot focale, Rayleigh, profondità di fuoco',k:'spot focale rayleigh profondità fuoco calcolatore'},
 {t:'Calcolatore spot da BPP, NA o fibra',u:'08.3-calc-spot-bpp-na.html',d:'Spot da BPP, core fibra o NA',k:'spot bpp na apertura numerica core fibra ingrandimento calcolatore'},
 {t:'Calcolatore impulso e fluenza',u:'08.4-calc-impulso-fluenza.html',d:'Energia, picco e fluenza',k:'impulso energia potenza picco fluenza calcolatore'},
 {t:'Calcolatore irradianza',u:'08.5-calc-irradianza.html',d:'Potenza per superficie, gaussiano e top-hat',k:'irradianza intensità w/cm2 mw/cm2 gaussiano top-hat calcolatore'},
 {t:'Verifica dual use 6A005',u:'08.6-calc-dual-use.html',d:'Soglie export laser 2026, Allegato I UE',k:'dual use export 6a005 controllo esportazioni licenza uama calcolatore'}
];
const fmt=(v,u='')=>Number.isFinite(v)?v.toLocaleString('it-IT',{maximumSignificantDigits:5})+(u?' '+u:''):'—';

/* ---------- Verifica dual use 6A005.a/b (Reg. delegato UE 2026/2288) ----------
   Orientativa, non consulenza legale. Soglie "superiore a" strette.
   status: 'controlled' | 'not' | 'insufficient' */
function evaluateDualUse(x){
 const out=(status,code,reason)=>({status,code,reason});
 if(x.ambito && x.ambito!=='nontunabile')
  return out('insufficient','fuori ambito','Questa verifica copre solo laser non accordabili 6A005.a/b. Per accordabili, semiconduttori/diodi, CO₂/eccimeri/chimici, conversione di frequenza, componenti e sistemi valgono altre voci (6A005.c/d, 6A205 e seguenti): consultare il testo ufficiale.');
 const lam=x.lambda, P=x.power;
 if(!Number.isFinite(lam)||lam<=0) return out('insufficient','','Specificare la lunghezza d’onda in nm.');
 let mode=null;
 if(Number.isFinite(x.m2)) mode=x.m2<1.3?'single':'multi';
 else if(x.mode==='single'||x.mode==='multi') mode=x.mode;
 const modeTxt=mode==='single'?'singolo modo':mode==='multi'?'multimodo':'modo non noto';
 if(x.regime==='pulsed') return evalPulsed(x,lam,P,mode,modeTxt,out);
 /* CW 6A005.a */
 if(!Number.isFinite(P)||P<0) return out('insufficient','','Specificare la potenza di uscita CW in W.');
 const simple=(code,thr,label)=>P>thr
   ?out('controlled',code,`Potenza ${fmt(P,'W')} superiore alla soglia di ${fmt(thr,'W')} per ${label} (${code}).`)
   :out('not',code,`Potenza ${fmt(P,'W')} non superiore alla soglia di ${fmt(thr,'W')} per ${label} (${code}).`);
 const byMode=(code,sThr,mThr,label)=>{
   if(mode==='single')return simple(code+'.a',sThr,label+', singolo modo');
   if(mode==='multi')return simple(code+'.b',mThr,label+', multimodo');
   if(P>mThr)return out('controlled',code,`Potenza ${fmt(P,'W')} superiore anche alla soglia multimodo di ${fmt(mThr,'W')} per ${label} (${code}): controllato a prescindere dal modo.`);
   if(P<=sThr)return out('not',code,`Potenza ${fmt(P,'W')} non superiore nemmeno alla soglia singolo modo di ${fmt(sThr,'W')} per ${label} (${code}).`);
   return out('insufficient',code,`Potenza tra soglia singolo modo (${fmt(sThr,'W')}) e multimodo (${fmt(mThr,'W')}) per ${label}: sono necessari M² (singolo modo se M² < 1,3) o il modo trasversale.`);
 };
 if(lam<150) return simple('6A005.a.1',1,'λ < 150 nm');
 if(lam<=510){
   if(x.argon&&P<=50) return out('not','6A005.a.2',`Laser ad argon con potenza ${fmt(P,'W')} ≤ 50 W: escluso dalla voce 6A005.a.2 (soglia generale > 30 W).`);
   return simple('6A005.a.2',30,'λ 150–510 nm'+(x.argon?' (argon oltre 50 W)':''));
 }
 if(lam<=540) return byMode('6A005.a.3',50,150,'λ > 510–540 nm');
 if(lam<=800) return simple('6A005.a.4',30,'λ > 540–800 nm');
 if(lam<=975) return byMode('6A005.a.5',50,80,'λ > 800–975 nm');
 if(lam<=1150){
   if(mode==='single'){
     const bw=x.bandwidth;
     if(Number.isFinite(bw)&&bw<40&&P>500) return out('controlled','6A005.a.6.a.1',`Singolo modo ${fmt(P,'W')} > 500 W con banda spettrale ${fmt(bw,'GHz')} < 40 GHz (6A005.a.6.a.1).`);
     if(P>2000) return out('controlled','6A005.a.6.a.2',`Singolo modo ${fmt(P,'W')} > 2 kW (6A005.a.6.a.2, soglia alzata da 1 kW nel 2026).`);
     if(Number.isFinite(bw)&&bw>=40&&bw<100&&P>1500) return out('controlled','6A005.a.6.a.3',`Singolo modo ${fmt(P,'W')} > 1,5 kW con banda spettrale ${fmt(bw,'GHz')} tra 40 e 100 GHz (6A005.a.6.a.3, regola nuova 2026).`);
     if(P<=500) return out('not','6A005.a.6.a',`Singolo modo ${fmt(P,'W')} ≤ 500 W: nessuna regola 6A005.a.6.a scatta.`);
     if(!Number.isFinite(bw)) return out('insufficient','6A005.a.6.a',`Singolo modo ${fmt(P,'W')} tra 500 W e 2 kW: è necessaria la larghezza di banda spettrale (GHz) per applicare a.6.a.1/a.6.a.3.`);
     return out('not','6A005.a.6.a',`Singolo modo ${fmt(P,'W')} con banda ${fmt(bw,'GHz')}: non scatta a.6.a.1 (banda < 40 GHz), a.6.a.2 (> 2 kW) né a.6.a.3 (> 1,5 kW e banda 40–100 GHz).`);
   }
   if(mode==='multi'){
     if(P<=3000) return out('not','6A005.a.6.b',`Multimodo ${fmt(P,'W')} ≤ 3 kW: non controllato da 6A005.a.6.b (soglia alzata da 2 kW nel 2026, via WPE rimossa).`);
     const ind=x.industrial==='yes';
     if(ind){
       if(P<=6000&&Number.isFinite(x.mass)&&x.mass>1200)
         return out('not','6A005.a.6.b nota',`Multimodo industriale ${fmt(P,'W')} (> 3–6 kW) con massa totale ${fmt(x.mass,'kg')} > 1200 kg: decontrollato dalla nota a 6A005.a.6.b.`);
       const bppThr=P<=12000?3.2:P<=20000?3.9:P<=40000?5:null;
       if(bppThr!==null&&Number.isFinite(x.bpp)&&x.bpp>bppThr)
         return out('not','6A005.a.6.b nota',`Multimodo industriale ${fmt(P,'W')} con BPP ${fmt(x.bpp,'mm·mrad')} > ${fmt(bppThr,'mm·mrad')}: decontrollato dalla nota BPP a 6A005.a.6.b.`);
     }
     let extra='';
     if(P<=40000&&x.industrial!=='no'&&!(ind&&Number.isFinite(x.bpp))) extra=' Decontrollo industriale non dimostrato con i dati inseriti: verificare uso industriale, BPP e massa totale.';
     return out('controlled','6A005.a.6.b',`Multimodo ${fmt(P,'W')} > 3 kW (6A005.a.6.b).`+extra);
   }
   if(P>3000) return out('controlled','6A005.a.6',`Potenza ${fmt(P,'W')} > 3 kW a λ > 975–1150 nm: controllato sia da singolo modo (a.6.a.2) sia da multimodo (a.6.b), salvo eventuale decontrollo industriale multimodo da dimostrare.`);
   if(P<=500) return out('not','6A005.a.6',`Potenza ${fmt(P,'W')} ≤ 500 W a λ > 975–1150 nm: nessuna regola 6A005.a.6 scatta.`);
   return out('insufficient','6A005.a.6','Potenza tra 500 W e 3 kW a λ > 975–1150 nm: sono necessari M² o modo trasversale e, per il singolo modo, la banda spettrale.');
 }
 if(lam<=1555) return byMode('6A005.a.7',50,80,'λ > 1150–1555 nm');
 if(lam<=1850) return simple('6A005.a.8',1,'λ > 1555–1850 nm');
 if(lam<=2100) return byMode('6A005.a.9',1,120,'λ > 1850–2100 nm');
 return simple('6A005.a.10',1,'λ > 2100 nm');
}
function evalPulsed(x,lam,P,mode,modeTxt,out){
 if(!(lam>975&&lam<=1150))
  return out('insufficient','6A005.b copertura parziale','Per i pulsati questa verifica applica in dettaglio solo la banda > 975–1150 nm. Per altre lunghezze d’onda pulsate le soglie 6A005.b vanno lette nel testo ufficiale: copertura parziale dichiarata.');
 const tau=x.tau; // secondi
 if(!Number.isFinite(tau)||tau<=0) return out('insufficient','6A005.b','Specificare la durata di impulso con la relativa unità.');
 let E=x.energy, peak=x.peak, avg=P;
 const prf=x.prf;
 if(!Number.isFinite(E)&&Number.isFinite(avg)&&Number.isFinite(prf)&&prf>0)E=avg/prf;
 if(!Number.isFinite(avg)&&Number.isFinite(E)&&Number.isFinite(prf))avg=E*prf;
 if(!Number.isFinite(peak)&&Number.isFinite(E))peak=E/tau;
 /* regola = lista di condizioni [valore, soglia, verso] verso '>' o '<=' */
 const evalRules=rules=>{
   let possible=null;
   for(const r of rules){
     let state='true';
     for(const [v,thr,dir] of r.conds){
       if(!Number.isFinite(v)){if(state==='true')state='possible';continue;}
       const ok=dir==='>'?v>thr:v<=thr;
       if(!ok){state='false';break;}
     }
     if(state==='true')return{hit:r};
     if(state==='possible'&&!possible)possible=r;
   }
   return{possible};
 };
 const C=(v,thr,dir='>')=>[v,thr,dir];
 let rulesByMode=null, band='';
 if(tau<1e-12){band='< 1 ps';
   rulesByMode={any:[{code:'6A005.b (975–1150, <1 ps)',label:'picco > 2 GW',conds:[C(peak,2e9)]},
     {code:'6A005.b (975–1150, <1 ps)',label:'potenza media > 30 W',conds:[C(avg,30)]},
     {code:'6A005.b (975–1150, <1 ps)',label:'energia impulso > 0,002 J',conds:[C(E,0.002)]}]};
 }else if(tau<1e-9){band='1 ps – < 1 ns';
   rulesByMode={any:[{code:'6A005.b (975–1150, 1 ps–<1 ns)',label:'picco > 5 GW',conds:[C(peak,5e9)]},
     {code:'6A005.b (975–1150, 1 ps–<1 ns)',label:'potenza media > 50 W',conds:[C(avg,50)]},
     {code:'6A005.b (975–1150, 1 ps–<1 ns)',label:'energia impulso > 0,1 J',conds:[C(E,0.1)]}]};
 }else if(tau<=1e-6){band='1 ns – 1 µs';
   rulesByMode={
    single:[{label:'picco > 100 MW',conds:[C(peak,1e8)]},
      {label:'media > 20 W con PRF ≤ 1 kHz',conds:[C(avg,20),C(prf,1000,'<=')]},
      {label:'WPE > 12%, media > 100 W e PRF > 1 kHz',conds:[C(x.wpe,12),C(avg,100),C(prf,1000)]},
      {label:'media > 150 W con PRF > 1 kHz',conds:[C(avg,150),C(prf,1000)]},
      {label:'energia impulso > 2 J',conds:[C(E,2)]}],
    multi:[{label:'picco > 400 MW',conds:[C(peak,4e8)]},
      {label:'WPE > 18% e media > 500 W',conds:[C(x.wpe,18),C(avg,500)]},
      {label:'potenza media > 2 kW',conds:[C(avg,2000)]},
      {label:'energia impulso > 4 J',conds:[C(E,4)]}]};
 }else{band='> 1 µs';
   rulesByMode={
    single:[{label:'picco > 500 kW',conds:[C(peak,5e5)]},
      {label:'WPE > 12% e media > 100 W',conds:[C(x.wpe,12),C(avg,100)]},
      {label:'potenza media > 150 W',conds:[C(avg,150)]}],
    multi:[{label:'picco > 1 MW',conds:[C(peak,1e6)]},
      {label:'WPE > 18% e media > 500 W',conds:[C(x.wpe,18),C(avg,500)]},
      {label:'potenza media > 2 kW',conds:[C(avg,2000)]}]};
 }
 const code='6A005.b (975–1150 nm, '+band+')';
 if(rulesByMode.any){
   const r=evalRules(rulesByMode.any);
   if(r.hit)return out('controlled',r.hit.code,`Pulsato ${band}: scatta la regola “${r.hit.label}” (${r.hit.code}).`);
   if(r.possible)return out('insufficient',code,`Pulsato ${band}: mancano dati per escludere la regola “${r.possible.label}” (energia, picco o potenza media).`);
   return out('not',code,`Pulsato ${band}: nessuna soglia ${code} superata con i dati inseriti.`);
 }
 if(mode){
   const r=evalRules(rulesByMode[mode]);
   if(r.hit)return out('controlled',code,`Pulsato ${band}, ${modeTxt}: scatta la regola “${r.hit.label}” (${code}).`);
   if(r.possible)return out('insufficient',code,`Pulsato ${band}, ${modeTxt}: mancano dati (PRF, WPE, energia o picco) per escludere la regola “${r.possible.label}”.`);
   return out('not',code,`Pulsato ${band}, ${modeTxt}: nessuna soglia ${code} superata con i dati inseriti.`);
 }
 const rs=evalRules(rulesByMode.single), rm=evalRules(rulesByMode.multi);
 if(rm.hit)return out('controlled',code,`Pulsato ${band}: scatta anche da multimodo la regola “${rm.hit.label}” (${code}).`);
 if(rs.hit||rs.possible||rm.possible)
   return out('insufficient',code,`Pulsato ${band}: sono necessari M² o modo trasversale${rs.hit?' (da singolo modo scatterebbe “'+rs.hit.label+'”)':''} e dati completi per la valutazione.`);
 return out('not',code,`Pulsato ${band}: nessuna soglia ${code} superata, né da singolo modo né da multimodo.`);
}
if(typeof module!=='undefined'&&module.exports)module.exports={evaluateDualUse};

/* ---------- DOM: menu, ricerca, calcolatori ---------- */
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const num=id=>{const el=$(id);if(!el)return NaN;const v=parseFloat(String(el.value).replace(',','.'));return Number.isFinite(v)?v:NaN;};
 document.querySelectorAll('.menu-toggle').forEach(btn=>{
   btn.addEventListener('click',()=>{
     const nav=$(btn.getAttribute('aria-controls'));
     const open=nav.classList.toggle('open');
     btn.setAttribute('aria-expanded',open?'true':'false');
   });
 });
 const navItems=[...document.querySelectorAll('.nav-item.has-submenu')];
 const setNavItem=(item,open)=>{
   item.classList.toggle('open',open);
   item.querySelector('.nav-category')?.setAttribute('aria-expanded',open?'true':'false');
 };
 const closeNavItems=except=>navItems.forEach(item=>{if(item!==except)setNavItem(item,false);});
 const mobileNav=window.matchMedia('(max-width: 900px)');
 const syncNavMode=()=>navItems.forEach(item=>{item.classList.remove('is-closed');setNavItem(item,mobileNav.matches);});
 navItems.forEach(item=>{
   const button=item.querySelector('.nav-category');
   button?.addEventListener('click',()=>{
     const open=!item.classList.contains('open');
     if(!mobileNav.matches)closeNavItems(item);
     item.classList.toggle('is-closed',!open&&!mobileNav.matches);
     setNavItem(item,open);
   });
   item.addEventListener('mouseenter',()=>{if(!mobileNav.matches&&!item.classList.contains('is-closed')){closeNavItems(item);setNavItem(item,true);}});
   item.addEventListener('mouseleave',()=>{if(!mobileNav.matches){if(!item.contains(document.activeElement))setNavItem(item,false);if(!item.contains(document.activeElement))item.classList.remove('is-closed');}});
   item.addEventListener('focusin',()=>{if(!mobileNav.matches&&!item.classList.contains('is-closed')){closeNavItems(item);setNavItem(item,true);}});
   item.addEventListener('focusout',event=>{
     if(!mobileNav.matches&&!item.contains(event.relatedTarget)){setNavItem(item,false);item.classList.remove('is-closed');}
   });
   item.addEventListener('keydown',event=>{
     if(event.key==='Escape'){
       item.classList.add('is-closed');
       setNavItem(item,false);
       button?.focus();
     }
   });
 });
 document.addEventListener('click',event=>{
   if(!mobileNav.matches&&!event.target.closest('.nav-item.has-submenu'))closeNavItems();
 });
 mobileNav.addEventListener?.('change',syncNavMode);
 syncNavMode();
 document.querySelectorAll('[data-search]').forEach(input=>{
  const box=input.parentElement.querySelector('.search-results');
  input.addEventListener('input',()=>{
   const q=input.value.trim().toLowerCase();
   if(q.length<2){box.innerHTML='';box.hidden=true;return}
   const hits=INDEX.filter(x=>(x.t+' '+x.d+' '+x.k).toLowerCase().includes(q));
   box.innerHTML=hits.length?hits.map(x=>`<a href="${x.u}"><strong>${x.t}</strong><small>${x.d}</small></a>`).join(''):'<a href="#">Nessun risultato<small>Termini suggeriti: BPP, rame, azoto, sicurezza</small></a>';
   box.hidden=false;
  });
  document.addEventListener('click',e=>{if(!input.parentElement.contains(e.target))box.hidden=true});
 });
 const bind=(ids,fn)=>{ids.forEach(id=>$(id)?.addEventListener('input',fn));ids.forEach(id=>$(id)?.addEventListener('change',fn));fn();};
 bind(['bpp','bpp-lambda'],()=>{
   const el=$('bpp-out');if(!el)return;const bpp=num('bpp'),lam=num('bpp-lambda');
   el.textContent=(bpp>0&&lam>0)?`M² ≈ ${fmt(Math.PI*bpp/lam)} · limite di diffrazione BPP₀ ≈ ${fmt(lam/Math.PI,'mm·mrad')}`:'Specificare valori positivi di BPP e λ.';
 });
 bind(['m2-in','m2-lambda'],()=>{
   const el=$('m2-out');if(!el)return;const m2=num('m2-in'),lam=num('m2-lambda');
   el.textContent=(m2>0&&lam>0)?`BPP ≈ ${fmt(m2*lam/Math.PI,'mm·mrad')}`:'Specificare valori positivi di M² e λ.';
 });
 bind(['spot-lambda','spot-m2','spot-f','spot-D'],()=>{
   const el=$('spot-out');if(!el)return;
   const lam=num('spot-lambda')*1e-6,m2=num('spot-m2'),f=num('spot-f')/1000,D=num('spot-D')/1000;
   if(![lam,m2,f,D].every(v=>v>0)){el.textContent='Specificare valori positivi.';return;}
   const d=4*lam*m2*f/(Math.PI*D),w=d/2,z=Math.PI*w*w/(m2*lam);
   el.textContent=`Diametro focale 1/e² ≈ ${fmt(d*1e6,'µm')} · zR ≈ ${fmt(z*1000,'mm')} · profondità di fuoco ≈ ${fmt(2*z*1000,'mm')} · NA ≈ ${fmt(D/(2*f))}`;
 });
 bind(['sb-method','sb-bpp','sb-f','sb-D','sb-core','sb-fcoll','sb-ffoc','sb-na','sb-lambda','sb-m2'],()=>{
   const el=$('sb-out');if(!el)return;const method=$('sb-method').value;
   document.querySelectorAll('[data-sb]').forEach(d=>{d.hidden=d.dataset.sb!==method;});
   const lam=num('sb-lambda');let dUm=NaN,m2=NaN,extra='';
   if(method==='bpp'){const bpp=num('sb-bpp'),f=num('sb-f'),D=num('sb-D');
     if(bpp>0&&f>0&&D>0){dUm=4*bpp*f/D*1000;if(lam>0)m2=Math.PI*bpp/lam;extra=`M² ricavato ≈ ${fmt(m2)} · `;}
   }else if(method==='fibra'){const core=num('sb-core'),fc=num('sb-fcoll'),ff=num('sb-ffoc');
     if(core>0&&fc>0&&ff>0){dUm=core*ff/fc;extra=`Ingrandimento ≈ ${fmt(ff/fc)}× · NA in uscita ≈ NA fibra / ingrandimento · `;}
   }else{const na=num('sb-na');m2=num('sb-m2');
     if(na>0&&lam>0&&m2>0)dUm=2*lam*m2/(Math.PI*na)*1000;
   }
   if(!(dUm>0)){el.textContent='Specificare valori positivi per il metodo selezionato.';return;}
   let txt=`${extra}Diametro spot ≈ ${fmt(dUm,'µm')}`;
   if(lam>0&&m2>0){const w=dUm/2*1e-6,z=Math.PI*w*w/(m2*lam*1e-6);
     txt+=` · zR ≈ ${fmt(z*1000,'mm')} · profondità di fuoco ≈ ${fmt(2*z*1000,'mm')}`;}
   el.textContent=txt;
 });
 bind(['pulse-p','pulse-f','pulse-tau','pulse-d'],()=>{
   const el=$('pulse-out');if(!el)return;
   const p=num('pulse-p'),f=num('pulse-f')*1000,tau=num('pulse-tau'),d=num('pulse-d');
   if(![p,f,tau,d].every(v=>v>0)){el.textContent='Specificare valori positivi.';return;}
   const E=p/f,peak=E/(tau*1e-9),area=Math.PI*Math.pow(d*1e-4,2)/4,flu=E/area;
   el.textContent=`Energia impulso ≈ ${fmt(E*1000,'mJ')} · potenza di picco ≈ ${fmt(peak/1000,'kW')} · fluenza media ≈ ${fmt(flu,'J/cm²')} · fluenza di picco gaussiana ≈ ${fmt(2*flu,'J/cm²')}`;
 });
 bind(['irr-p','irr-d','irr-profile'],()=>{
   const el=$('irr-out');if(!el)return;const p=num('irr-p'),d=num('irr-d'),prof=$('irr-profile')?.value;
   if(!(p>0&&d>0)){el.textContent='Specificare valori positivi di potenza e diametro dello spot.';return;}
   const areaCm2=Math.PI*Math.pow(d*1e-4,2)/4,avg=p/areaCm2,peak=prof==='gauss'?2*avg:avg;
   el.textContent=`Area spot ≈ ${fmt(areaCm2,'cm²')} · irradianza media ≈ ${fmt(avg,'W/cm²')} (${fmt(avg/1e6,'MW/cm²')}) · irradianza di picco ${prof==='gauss'?'gaussiana':'top-hat'} ≈ ${fmt(peak,'W/cm²')} (${fmt(peak/1e6,'MW/cm²')} · ${fmt(peak*1e4,'W/m²')})`;
 });
 const duIds=['du-ambito','du-regime','du-lambda','du-power','du-m2','du-mode','du-bw','du-argon','du-industrial','du-bpp','du-mass','du-energy','du-peak','du-tau','du-tau-unit','du-prf','du-wpe'];
 bind(duIds,()=>{
   const el=$('du-out');if(!el)return;
   const pulsed=$('du-regime').value==='pulsed';
   document.querySelectorAll('[data-du-pulsed]').forEach(d=>{d.hidden=!pulsed;});
   const unit={ps:1e-12,ns:1e-9,us:1e-6,ms:1e-3,s:1}[$('du-tau-unit').value]||1e-9;
   const r=evaluateDualUse({
     ambito:$('du-ambito').value,regime:$('du-regime').value,lambda:num('du-lambda'),power:num('du-power'),
     m2:num('du-m2'),mode:$('du-mode').value||null,bandwidth:num('du-bw'),argon:$('du-argon').value==='yes',
     industrial:$('du-industrial').value,bpp:num('du-bpp'),mass:num('du-mass'),
     energy:num('du-energy'),peak:num('du-peak'),tau:num('du-tau')*unit,prf:num('du-prf'),wpe:num('du-wpe')
   });
   const titles={controlled:'Potenzialmente controllato '+(r.code||'6A005'),
     not:'Non risulta controllato da questa voce con i dati inseriti',
     insufficient:'Dati insufficienti / fuori ambito'};
   el.className='result du-'+r.status;
   el.innerHTML='<strong>'+titles[r.status]+'.</strong> '+r.reason+' <span class="small">Verifica orientativa: controllare testo vigente e autorità competente.</span>';
 });
}

/* Tavola periodica: dettaglio elemento */
if(typeof document!=='undefined'){
 const detail=document.getElementById('element-detail');
 if(detail){
  document.querySelectorAll('.el[data-sym]').forEach(btn=>{
   const show=()=>{detail.innerHTML='<h2>Dettaglio elemento</h2><p><strong>'+btn.dataset.sym+' — '+btn.dataset.name+' ('+btn.dataset.z+')</strong> · Massa atomica ~'+btn.dataset.mass+' · '+btn.dataset.cat+'. '+btn.dataset.note+'</p><p class="small">La selezione di un altro elemento nella tavola aggiorna questo riquadro.</p>';};
   btn.addEventListener('click',show); btn.addEventListener('focus',show);
  });
 }
}
