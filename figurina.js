/* Plancia · la figurina del giorno: un omino disegnato in SVG che ogni giorno dell'anno fa una cosa diversa.
   Attività (24) × tavolozze (16): ogni giorno dell'anno ha una combinazione propria, sempre la stessa per quella data. */
(function(){
  const R=Math.PI/180;
  const P=(x,y)=>({x,y});
  const go=(p,a,l)=>P(p.x+Math.sin(a*R)*l, p.y+Math.cos(a*R)*l); // 0 = giù, 90 = destra, 180 = su, -90 = sinistra
  // tavolozze: sfondo, maglia, pantaloni, accento
  const PAL=[
    ['#e8eefb','#3b6fd8','#2b3445','#f2b33d'],['#fdeee6','#e0663f','#3a3340','#4a9d7a'],['#e9f5ee','#2f9a5c','#2e3a36','#e45b6c'],
    ['#f3edfb','#7b5bd1','#2f2c3d','#f2b33d'],['#fff4dc','#d99a1e','#3b3428','#3b6fd8'],['#e6f4f6','#1f8fa3','#263238','#e0663f'],
    ['#fbe9ef','#c4566a','#352d33','#2f9a5c'],['#eef1f4','#4b5866','#1f2329','#e0663f'],['#eaf3e3','#6a9a2a','#33362b','#7b5bd1'],
    ['#fdf0e1','#c9772e','#3d3128','#1f8fa3'],['#e9ecfb','#4a56c9','#272a3d','#e45b6c'],['#f6ecf6','#a24ea0','#30283a','#f2b33d'],
    ['#e5f2fb','#2a7fc4','#22303d','#d99a1e'],['#f9efe4','#a8693c','#2f2925','#2f9a5c'],['#eef6f1','#3d8a6e','#25312c','#c4566a'],
    ['#f7f1e3','#8a7a2e','#2f2c22','#4a56c9']];
  const SKIN=['#f1c7a6','#e0ab84','#c98d63','#a86d47','#7d4f33'];
  const HAIR=['#2b2522','#5a3a26','#8a5a2b','#c9a15a','#3b3b3b'];

  // le attività: posa (angoli in gradi) + oggetti in mano o intorno
  // t: inclinazione del busto; ab/af: braccio dietro/davanti [spalla, gomito]; lb/lf: gamba dietro/davanti [anca, ginocchio]; hy: altezza del bacino; sit: seduto
  const A=[
    {k:'legge',     cap:'Oggi si legge',            t:4,  ab:[20,150], af:[-25,-150], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<g transform="translate(${j.hf.x-2} ${j.hf.y-10}) rotate(-12)"><rect x="-11" y="-2" width="22" height="15" rx="2" fill="#fff" stroke="${c[3]}" stroke-width="2"/><path d="M0 -2v15" stroke="${c[3]}" stroke-width="1.5"/><path d="M-8 3h5M-8 7h5M3 3h5M3 7h5" stroke="#c9ced6" stroke-width="1.2"/></g>`},
    {k:'scrive',    cap:'Oggi si scrive',           t:10, sit:1, ab:[110,40], af:[80,40], lb:[80,-80], lf:[92,-92],
      prop:(j,c)=>`<rect x="66" y="74" width="40" height="4" rx="2" fill="${c[2]}"/><path d="M98 78v26M72 78v26" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/><rect x="76" y="58" width="24" height="16" rx="2" fill="${c[3]}"/><rect x="79" y="61" width="18" height="10" rx="1" fill="#fff" opacity=".9"/><path d="M48 80h22M51 80v24M67 80v24M50 80l-4 -20" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/>`},
    {k:'corre',     cap:'Oggi si corre',            t:18, ab:[-60,70], af:[70,100], lb:[-45,60], lf:[50,-40],
      prop:(j,c)=>`<path d="M18 60h12M14 70h14M20 80h10" stroke="${c[3]}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`},
    {k:'bici',      cap:'Oggi in bicicletta',       t:28, sit:1, hy:-6, ab:[110,50], af:[115,40], lb:[100,-40], lf:[60,-10],
      prop:(j,c)=>`<g stroke="${c[2]}" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="38" cy="92" r="13"/><circle cx="86" cy="92" r="13"/><path d="M38 92l16-20h24l8 20M54 72l10 20h22M62 64h-8M78 72l-2-10h8"/></g><circle cx="38" cy="92" r="2" fill="${c[2]}"/><circle cx="86" cy="92" r="2" fill="${c[2]}"/>`},
    {k:'annaffia',  cap:'Oggi si annaffia',         t:6,  ab:[15,0], af:[100,30], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<g transform="translate(${j.hf.x+4} ${j.hf.y})"><path d="M-6 -6h14v12h-14z" fill="${c[3]}"/><path d="M8 -4l10 -6" stroke="${c[3]}" stroke-width="3" stroke-linecap="round"/><path d="M19 -6q2 6 0 12M22 -4q2 6 0 12" stroke="#7fb6e8" stroke-width="1.5" fill="none"/></g><path d="M96 104v-14" stroke="#3d8a3d" stroke-width="2.5"/><path d="M96 94q-8 -4 -8 -10q8 2 8 10q0 -10 8 -12q0 8 -8 12" fill="#4aa055"/><path d="M88 104h16l-2 -8h-12z" fill="#c9772e"/>`},
    {k:'cucina',    cap:'Oggi si cucina',           t:4,  ab:[60,60], af:[85,50], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<rect x="76" y="76" width="34" height="28" rx="2" fill="#d7dbe0"/><rect x="80" y="70" width="22" height="7" rx="2" fill="${c[2]}"/><path d="M102 73h8" stroke="${c[2]}" stroke-width="2.5" stroke-linecap="round"/><path d="M86 66q-3 -5 0 -10M92 66q-3 -5 0 -10M98 66q-3 -5 0 -10" stroke="#aab2bd" stroke-width="1.5" fill="none"/>`},
    {k:'caffe',     cap:'Oggi una pausa caffè',     t:0,  ab:[10,0], af:[40,150], lb:[-4,0], lf:[6,0],
      prop:(j,c)=>`<g transform="translate(${j.hf.x+1} ${j.hf.y-4})"><path d="M-5 -5h10l-1 10h-8z" fill="#fff" stroke="${c[3]}" stroke-width="1.8"/><path d="M5 -2q4 0 3 4l-3 1" stroke="${c[3]}" stroke-width="1.5" fill="none"/><path d="M-2 -8q-2 -3 0 -6M2 -8q-2 -3 0 -6" stroke="#aab2bd" stroke-width="1.2" fill="none"/></g>`},
    {k:'yoga',      cap:'Oggi un po’ di yoga',      t:0,  ab:[-160,-10], af:[160,10], lb:[-4,0], lf:[60,-140],
      prop:(j,c)=>`<rect x="30" y="103" width="60" height="3" rx="1.5" fill="${c[3]}" opacity=".7"/>`},
    {k:'chitarra',  cap:'Oggi si suona',            t:0,  sit:1, ab:[60,90], af:[40,100], lb:[80,-80], lf:[92,-92],
      prop:(j,c)=>`<g transform="translate(64 74) rotate(-28)"><ellipse cx="0" cy="6" rx="9" ry="8" fill="${c[3]}"/><ellipse cx="0" cy="-4" rx="7" ry="6" fill="${c[3]}"/><circle cx="0" cy="2" r="2.5" fill="${c[2]}"/><rect x="-1.5" y="-30" width="3" height="26" fill="${c[2]}"/></g><path d="M48 80h22M51 80v24M67 80v24" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/>`},
    {k:'dipinge',   cap:'Oggi si dipinge',          t:2,  ab:[20,10], af:[120,40], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<path d="M86 104l8 -44M106 104l-8 -44" stroke="${c[2]}" stroke-width="2.5" stroke-linecap="round"/><rect x="82" y="52" width="28" height="26" rx="1" fill="#fff" stroke="${c[2]}" stroke-width="2"/><circle cx="92" cy="62" r="5" fill="${c[3]}"/><path d="M86 74q8 -8 20 -4" stroke="${c[1]}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${j.hf.x} ${j.hf.y}l8 -6" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>`},
    {k:'spesa',     cap:'Oggi si fa la spesa',      t:4,  ab:[-20,10], af:[12,0], lb:[-14,10], lf:[16,-10],
      prop:(j,c)=>`<g transform="translate(${j.hf.x} ${j.hf.y})"><path d="M-6 0h12l-1 14h-10z" fill="${c[3]}"/><path d="M-3 0q3 -5 6 0" stroke="${c[2]}" stroke-width="1.5" fill="none"/><circle cx="-2" cy="-1" r="3" fill="#e45b6c"/><path d="M3 0v-5" stroke="#4aa055" stroke-width="2"/></g>`},
    {k:'cane',      cap:'Oggi a spasso col cane',   t:6,  ab:[-15,0], af:[50,10], lb:[-14,10], lf:[16,-10],
      prop:(j,c)=>`<path d="M${j.hf.x} ${j.hf.y}q10 14 22 18" stroke="${c[3]}" stroke-width="1.5" fill="none"/><g transform="translate(94 92)"><ellipse cx="0" cy="0" rx="10" ry="6" fill="#8a5a2b"/><circle cx="10" cy="-5" r="5" fill="#8a5a2b"/><path d="M12 -9l3 -3" stroke="#5a3a26" stroke-width="3" stroke-linecap="round"/><path d="M-7 4v8M-2 4v8M4 4v8M8 4v8" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><path d="M-10 -2l-5 -4" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/></g>`},
    {k:'medita',    cap:'Oggi si medita',           t:0,  sit:2, ab:[40,-60], af:[-40,60], lb:[80,-150], lf:[-80,150],
      prop:(j,c)=>`<ellipse cx="60" cy="104" rx="26" ry="3" fill="${c[3]}" opacity=".4"/>`},
    {k:'festeggia', cap:'Oggi si festeggia',        t:0,  hy:-6, ab:[-150,-10], af:[150,10], lb:[-20,30], lf:[20,-30],
      prop:(j,c)=>`<g fill="${c[3]}"><rect x="24" y="30" width="4" height="4" transform="rotate(20 26 32)"/><rect x="92" y="24" width="4" height="4" transform="rotate(-20 94 26)"/><circle cx="34" cy="18" r="2"/><circle cx="86" cy="40" r="2"/></g><g fill="${c[1]}"><rect x="98" y="50" width="3" height="5"/><rect x="18" y="48" width="3" height="5"/></g>`},
    {k:'pesi',      cap:'Oggi palestra',            t:0,  ab:[-120,-130], af:[120,130], lb:[-12,0], lf:[12,0],
      prop:(j,c)=>`<path d="M${j.hb.x-4} ${j.hb.y}H${j.hf.x+4}" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/><rect x="${j.hb.x-12}" y="${j.hb.y-8}" width="6" height="16" rx="2" fill="${c[2]}"/><rect x="${j.hf.x+6}" y="${j.hf.y-8}" width="6" height="16" rx="2" fill="${c[2]}"/>`},
    {k:'studia',    cap:'Oggi si studia',           t:14, sit:1, ab:[100,60], af:[130,100], lb:[80,-80], lf:[92,-92],
      prop:(j,c)=>`<rect x="66" y="76" width="40" height="4" rx="2" fill="${c[2]}"/><path d="M100 80v24M72 80v24" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/><rect x="84" y="70" width="18" height="6" rx="1" fill="${c[3]}"/><rect x="86" y="64" width="16" height="6" rx="1" fill="${c[1]}"/><rect x="85" y="58" width="15" height="6" rx="1" fill="#e45b6c"/><path d="M48 80h22M51 80v24M67 80v24M50 80l-4 -20" stroke="${c[2]}" stroke-width="3" stroke-linecap="round"/>`},
    {k:'telefona',  cap:'Oggi una bella telefonata', t:0, ab:[10,0], af:[30,175], lb:[-4,0], lf:[30,-30],
      prop:(j,c)=>`<rect x="${j.hf.x-2}" y="${j.hf.y-8}" width="5" height="10" rx="1.5" fill="${c[2]}"/><path d="M78 30q4 4 0 8M82 27q7 7 0 14" stroke="${c[3]}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`},
    {k:'cura',      cap:'Oggi ci si prende cura',   t:12, ab:[60,40], af:[80,60], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<rect x="78" y="80" width="34" height="8" rx="3" fill="#d7dbe0"/><path d="M82 88v16M108 88v16" stroke="#aab2bd" stroke-width="2.5"/><circle cx="104" cy="74" r="6" fill="${c[3]}" opacity=".85"/><path d="M101 74h6M104 71v6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M${j.hf.x} ${j.hf.y}q6 8 0 14" stroke="${c[2]}" stroke-width="1.6" fill="none"/>`},
    {k:'lavagna',   cap:'Oggi si spiega',           t:-4, ab:[10,0], af:[-150,-20], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<rect x="14" y="30" width="34" height="26" rx="2" fill="#2e3a36"/><path d="M20 40h14M20 46h20" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><path d="M28 56v48" stroke="${c[2]}" stroke-width="2.5"/>`},
    {k:'pianta',    cap:'Oggi si pianta un albero', t:30, ab:[70,40], af:[60,30], lb:[-20,40], lf:[20,-10],
      prop:(j,c)=>`<path d="M92 104v-18" stroke="#8a5a2b" stroke-width="3"/><circle cx="92" cy="80" r="9" fill="#4aa055"/><ellipse cx="92" cy="104" rx="12" ry="3" fill="#8a5a2b" opacity=".6"/>`},
    {k:'foto',      cap:'Oggi si fotografa',        t:0,  ab:[120,40], af:[130,30], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<rect x="${j.hf.x-2}" y="${j.hf.y-8}" width="16" height="11" rx="2" fill="${c[2]}"/><circle cx="${j.hf.x+6}" cy="${j.hf.y-2.5}" r="3.5" fill="#fff"/><circle cx="${j.hf.x+6}" cy="${j.hf.y-2.5}" r="1.8" fill="${c[3]}"/>`},
    {k:'balla',     cap:'Oggi si balla',            t:-8, ab:[-130,-40], af:[100,80], lb:[-10,20], lf:[40,-50],
      prop:(j,c)=>`<path d="M90 30v-12l8 -2v12" stroke="${c[3]}" stroke-width="2" fill="none"/><circle cx="88" cy="30" r="2.5" fill="${c[3]}"/><circle cx="96" cy="28" r="2.5" fill="${c[3]}"/><path d="M24 44v-8l6 -1v8" stroke="${c[1]}" stroke-width="1.8" fill="none"/><circle cx="23" cy="44" r="2" fill="${c[1]}"/>`},
    {k:'escursione',cap:'Oggi in cammino',          t:10, ab:[-20,0], af:[40,20], lb:[-20,20], lf:[25,-15],
      prop:(j,c)=>`<rect x="${j.nk.x-15}" y="${j.nk.y+2}" width="11" height="18" rx="4" fill="${c[3]}"/><path d="M${j.hf.x} ${j.hf.y-6}l8 30" stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"/><path d="M84 104l12 -22l12 22z" fill="#c7d3c9"/>`},
    {k:'telescopio',cap:'Oggi si guardano le stelle', t:10, ab:[100,40], af:[110,50], lb:[-6,0], lf:[8,0],
      prop:(j,c)=>`<g transform="translate(78 54) rotate(-30)"><rect x="0" y="-4" width="24" height="8" rx="2" fill="${c[2]}"/><rect x="22" y="-5" width="5" height="10" rx="1" fill="${c[3]}"/></g><path d="M82 60l-6 44M82 60l6 44M82 60v44" stroke="${c[2]}" stroke-width="2"/><g fill="${c[3]}"><circle cx="104" cy="20" r="1.6"/><circle cx="96" cy="12" r="1.2"/><circle cx="110" cy="32" r="1.2"/></g>`}
  ];

  const shade=(hex,k)=>{ const n=parseInt(hex.slice(1),16); const f=v=>Math.max(0,Math.min(255,Math.round(v*(1-k)))); return '#'+[n>>16,(n>>8)&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join(''); };
  // capelli: corti, lunghi, raccolti, ricci, cappellino
  function hairOf(st, h, col, acc){
    const x=h.x, y=h.y;
    if(st===1) return `<path d="M${x-8.5} ${y+7}Q${x-10} ${y-9} ${x} ${y-9}Q${x+10} ${y-9} ${x+8.5} ${y+7}Q${x+6} ${y+1} ${x+6} ${y-3}Q${x} ${y-6} ${x-6} ${y-3}Q${x-6} ${y+1} ${x-8.5} ${y+7}z" fill="${col}"/>`;
    if(st===2) return `<path d="M${x-8} ${y-1}a8 8 0 0 1 16 0q-8 -4.5 -16 0z" fill="${col}"/><circle cx="${x-3}" cy="${y-9.5}" r="3.6" fill="${col}"/>`;
    if(st===3) return `<g fill="${col}"><circle cx="${x-6}" cy="${y-4}" r="3.6"/><circle cx="${x-2}" cy="${y-7.5}" r="3.8"/><circle cx="${x+3}" cy="${y-7.5}" r="3.8"/><circle cx="${x+6.5}" cy="${y-3.5}" r="3.4"/></g>`;
    if(st===4) return `<path d="M${x-8.5} ${y-1}a8.5 8.5 0 0 1 17 0z" fill="${acc}"/><path d="M${x+6} ${y-1.5}h7" stroke="${acc}" stroke-width="2.6" stroke-linecap="round"/>`;
    return `<path d="M${x-8} ${y-1}a8 8 0 0 1 16 0q-8 -4.5 -16 0z" fill="${col}"/>`;
  }
  function doy(d){ const s=new Date(d.getFullYear(),0,1); return Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-s)/864e5); }
  function season(m){ return m<2||m===11?'inverno':m<5?'primavera':m<8?'estate':'autunno'; }

  function draw(i, opts){
    opts=opts||{};
    const act=A[i%A.length], pal=PAL[Math.floor(i/A.length)%PAL.length];
    const skin=SKIN[(i*7)%SKIN.length], hair=HAIR[(i*3)%HAIR.length];
    const month=opts.month!=null?opts.month:new Date().getMonth(), sea=season(month);
    const sit=act.sit||0, hy=(act.hy||0);
    const hip=P(60, (sit===1?76:sit===2?92:68)+hy);
    const nk=go(hip, 180+act.t, 26);
    const head=go(nk, 180+act.t*0.6, 11);
    const sh=go(nk, act.t, 2);
    const arm=(a)=>{ const e=go(sh,a[0],14); return [e, go(e,a[0]+a[1],13)]; };
    const leg=(a)=>{ const k=go(hip,a[0],18); return [k, go(k,a[0]+a[1],18)]; };
    const [eb,hb]=arm(act.ab), [ef,hf]=arm(act.af), [kb,fb]=leg(act.lb), [kf,ff]=leg(act.lf);
    const j={hip,nk,head,sh,eb,hb,ef,hf,kb,fb,kf,ff};
    const L=(a,b,w,col)=>`<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const L3=(a,b,c2,w,col)=>`<path d="M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}L${c2.x.toFixed(1)} ${c2.y.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    // scarpa: un ovale scuro orientato come il piede, che punta in avanti
    const shoe=(f,k)=>{ const dir = (f.x>=k.x-1)?1:-1; return `<ellipse cx="${(f.x+dir*2.5).toFixed(1)}" cy="${(f.y+1).toFixed(1)}" rx="5.2" ry="3" fill="#24272c"/>`; };
    // accessorio di stagione
    let acc='';
    if(sea==='inverno') acc=`<path d="M${(nk.x-6).toFixed(1)} ${(nk.y+1).toFixed(1)}h12" stroke="#e45b6c" stroke-width="4" stroke-linecap="round"/><path d="M${(nk.x+3).toFixed(1)} ${(nk.y+1).toFixed(1)}l2 8" stroke="#e45b6c" stroke-width="3" stroke-linecap="round"/>`;
    if(sea==='estate') acc=`<path d="M${(head.x-10).toFixed(1)} ${(head.y-4).toFixed(1)}h20" stroke="${pal[3]}" stroke-width="2.5" stroke-linecap="round"/><path d="M${(head.x-6).toFixed(1)} ${(head.y-4).toFixed(1)}q6 -9 12 0" fill="${pal[3]}"/>`;
    const sky = sea==='inverno' ? `<g fill="#9fb8d8" opacity=".9"><circle cx="20" cy="22" r="2"/><circle cx="34" cy="14" r="1.5"/><circle cx="104" cy="16" r="2"/><circle cx="12" cy="40" r="1.4"/></g>`
      : sea==='estate' ? `<circle cx="102" cy="20" r="8" fill="#f2c94c" opacity=".9"/>`
      : sea==='primavera' ? `<g transform="translate(18 20)"><circle r="3" fill="#f4a6b8"/><circle cx="4" cy="3" r="3" fill="#f4a6b8"/><circle cx="-1" cy="5" r="3" fill="#f4a6b8"/><circle cx="1.5" cy="2.5" r="1.6" fill="#f2c94c"/></g>`
      : `<path d="M100 14q6 2 6 9q-7 -1 -9 -6z" fill="#d98a3d"/><path d="M18 26q5 3 4 9q-6 -3 -7 -7z" fill="#c4563a"/>`;
    const svg=`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${act.cap}">
      <circle cx="60" cy="62" r="54" fill="${pal[0]}"/>${sky}
      <ellipse cx="60" cy="105" rx="30" ry="3.5" fill="#000" opacity=".07"/><g transform="translate(60 104) scale(1.12) translate(-60 -104)">
      ${act.prop && act.k!=='legge' && act.k!=='caffe' && act.k!=='telefona' && act.k!=='foto' && act.k!=='spesa' && act.k!=='pesi' ? act.prop(j,pal) : ''}
      <g class="fg">
      ${L3(sh,eb,hb,6.5,shade(pal[1],.22))}<circle cx="${hb.x.toFixed(1)}" cy="${hb.y.toFixed(1)}" r="3.3" fill="${shade(skin,.12)}"/>
      ${L3(hip,kb,fb,8.5,shade(pal[2],.25))}${shoe(fb,kb)}
      ${L(hip,nk,14,pal[1])}
      ${L3(hip,kf,ff,8.5,pal[2])}${shoe(ff,kf)}
      ${acc}
      <circle cx="${head.x.toFixed(1)}" cy="${head.y.toFixed(1)}" r="8" fill="${skin}"/>
      ${hairOf((i*5+Math.floor(i/A.length))%5, P(+head.x.toFixed(1),+head.y.toFixed(1)), hair, pal[3])}
      ${L3(sh,ef,hf,6.5,pal[1])}<circle cx="${hf.x.toFixed(1)}" cy="${hf.y.toFixed(1)}" r="3.3" fill="${skin}"/>
      ${act.prop && (act.k==='legge'||act.k==='caffe'||act.k==='telefona'||act.k==='foto'||act.k==='spesa'||act.k==='pesi') ? act.prop(j,pal) : ''}
    </g></g></svg>`;
    return {svg, cap:act.cap, k:act.k};
  }
  function today(d){ d=d||new Date(); const i=doy(d)%365; return Object.assign(draw(i,{month:d.getMonth()}),{i}); }
  window.Figurina={draw, today, doy, count:A.length*PAL.length, acts:A.length};
})();
