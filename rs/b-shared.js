/* Bayside Web: zajednički sadržaj za uzorke "Dvorana ogledala" (Dizajn B) */
const BW_PANELS = [
  {img:'img/karambolgroup.jpg', tag:'Sajt', title:'Karambol Group', href:'https://karambolgroup.com/sr/', glow:'rgba(229,57,53,.55)'},
  {post:true, k:'Objava · Karambol', t:'Motor ne bacate. Motor obnavljamo.', bg:'radial-gradient(circle at 80% 10%,rgba(229,57,53,.65),transparent 60%),#1a0d16', cp:'Od 1966. Više od 1.500 motora.', glow:'rgba(229,57,53,.45)'},
  {img:'img/lolapos-kasa.jpg', tag:'Softver · Android APK', title:'LOLA POS', href:'https://lolapos.com/#android', glow:'rgba(66,133,244,.6)'},
  {lime:true, b:'ESIR', s:'Odobren od Poreske uprave Srbije'},
  {img:'img/intaxexpert.jpg', tag:'Sajt', title:'Intax Expert', href:'https://intaxexpert.com', glow:'rgba(255,122,82,.55)'},
  {post:true, k:'Objava · Intax', t:'Fiskalna kasa za 20.000 din.', bg:'radial-gradient(circle at 20% 15%,rgba(255,122,82,.65),transparent 60%),#1a120f', cp:'LPFR, SmartCard, WiFi i 4G.', glow:'rgba(255,122,82,.45)'},
  {img:'img/roaesim.jpg', tag:'Sajt i prodavnica', title:'ROAESIM', href:'https://roaesim.com', glow:'rgba(212,255,58,.5)'},
  {post:true, k:'Objava · ROAESIM', t:'Sletite i budite online.', bg:'radial-gradient(circle at 80% 15%,rgba(212,255,58,.55),transparent 60%),#141414', cp:'eSIM za 200+ destinacija, od 2,99 €.', glow:'rgba(212,255,58,.4)'},
  {img:'img/lolapos.jpg', tag:'Sajt', title:'LOLA soft', href:'https://lolapos.com', glow:'rgba(139,123,255,.6)'},
  {post:true, k:'Objava · LOLA', t:'Naplati. Fiskalizuj. Proknjiži.', bg:'radial-gradient(circle at 80% 20%,rgba(139,123,255,.7),transparent 60%),#12123a', cp:'Od 9 € mesečno.', glow:'rgba(139,123,255,.5)'}
];

function bwPanel(p){
  const el = document.createElement(p.img ? 'a' : 'div');
  el.className = 'panel' + (p.post ? ' post' : '') + (p.lime ? ' lime' : '');
  if (p.glow) el.style.setProperty('--glow', p.glow);
  if (p.img){
    el.href = p.href; el.target = '_blank'; el.rel = 'noopener';
    el.style.backgroundImage = `url(${p.img})`;
    el.innerHTML = `<div class="label"><span>${p.tag}</span><b>${p.title}</b></div>`;
  } else if (p.lime){
    el.innerHTML = `<b>${p.b}</b><span>${p.s}</span>`;
  } else {
    el.innerHTML = `<div class="pt"><i></i>${p.k}</div><div class="art" style="background:${p.bg}">${p.t}</div><div class="cp">${p.cp}</div>`;
  }
  return el;
}

/* prevlačenje: vraća funkciju koja daje pomeraj */
function bwDrag(stage, onMove){
  let down=false, lastX=0, moved=0;
  stage.addEventListener('pointerdown', e=>{down=true; lastX=e.clientX; moved=0; stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove', e=>{ if(!down) return; const dx=e.clientX-lastX; lastX=e.clientX; moved+=Math.abs(dx); onMove(dx); });
  stage.addEventListener('pointerup', ()=>{down=false; onMove(0,true);});
  stage.addEventListener('click', e=>{ if(moved>6) e.preventDefault(); }, true);
  return ()=>down;
}

/* ostatak strane: radovi, cene, kontakt */
document.addEventListener('DOMContentLoaded', ()=>{
  const rest = document.getElementById('rest'); if(!rest) return;
  rest.innerHTML = `
<div class="ticker"><div>Izrada sajtova<span>/</span>Program za fiskalne kase<span>/</span>Android APK<span>/</span>Facebook · Instagram · TikTok<span>/</span>Tekstovi koji prodaju<span>/</span>Izrada sajtova<span>/</span>Program za fiskalne kase<span>/</span>Android APK<span>/</span>Facebook · Instagram · TikTok<span>/</span>Tekstovi koji prodaju<span>/</span></div></div>
<section id="radovi"><div class="wrap">
  <h2>Naši <span class="hl">radovi</span></h2>
  <div class="bento">
    <a class="tile t1" href="https://karambolgroup.com/sr/" target="_blank" rel="noopener" style="background-image:url(img/karambolgroup.jpg)"><div class="cap"><b>Karambol Group</b><span>Sajt i prodavnica · remont motora od 1966.</span></div></a>
    <div class="tile t2 stat"><b>ESIR</b><span>Odobren od Poreske uprave Srbije</span></div>
    <a class="tile t3" href="https://intaxexpert.com" target="_blank" rel="noopener" style="background-image:url(img/intaxexpert.jpg)"><div class="cap"><b>Intax Expert</b><span>Sajt · 3 jezika</span></div></a>
    <a class="tile t4" href="https://lolapos.com/#android" target="_blank" rel="noopener" style="background-image:url(img/lolapos-kasa.jpg)"><div class="cap"><b>LOLA POS</b><span>Program za fiskalne kase · Android APK · Windows</span></div></a>
    <a class="tile t6" href="https://roaesim.com" target="_blank" rel="noopener" style="background-image:url(img/roaesim.jpg)"><div class="cap"><b>ROAESIM</b><span>Sajt i online prodaja eSIM paketa · 200+ destinacija</span></div></a>
    <a class="tile t5" href="https://lolapos.com" target="_blank" rel="noopener" style="background-image:url(img/lolapos.jpg)"><div class="cap"><b>LOLA soft</b><span>Sajt · kasa i knjigovodstvo</span></div></a>
  </div>
</div></section>
<section id="cene"><div class="wrap">
  <h2>Izrada <span class="hl">sajtova</span></h2>
  <p style="color:var(--muted)">Moderan sajt koji radi na telefonu, na jeziku vaših kupaca. Cena jednom, bez mesečne pretplate.</p>
  <div class="prices">
    <div class="p"><h3>Vizitka</h3><div class="amt">29.900 <small>din</small></div><ul><li>Jedna moderna stranica</li><li>Usluge, galerija, kontakt</li><li>Viber i WhatsApp dugmad</li><li>Gotovo za 3 do 5 dana</li></ul><a class="btn btn-out" href="#kontakt">Izaberi</a></div>
    <div class="p hot"><h3>Biznis</h3><div class="amt">59.900 <small>din</small></div><ul><li>Do 6 stranica</li><li>2 jezika po izboru</li><li>Tekstovi uključeni</li><li>Osnovni SEO za Google</li></ul><a class="btn btn-lime" href="#kontakt">Izaberi</a></div>
    <div class="p"><h3>Prodavnica</h3><div class="amt">od 99.900 <small>din</small></div><ul><li>Katalog proizvoda</li><li>Porudžbine i plaćanje</li><li>Više jezika</li><li>Opisi proizvoda uključeni</li></ul><a class="btn btn-out" href="#kontakt">Zatraži ponudu</a></div>
  </div>
  <div style="height:90px"></div>
  <h2>Objave <span class="hl">mesečno</span></h2>
  <p style="color:var(--muted)">Facebook, Instagram i TikTok. Dizajn i tekst uključeni.</p>
  <div class="prices">
    <div class="p"><h3>Start</h3><div class="amt">7.900 <small>din/mes</small></div><ul><li>4 objave mesečno</li><li>Dizajn i tekst</li><li>Sve tri mreže</li></ul><a class="btn btn-out" href="#kontakt">Izaberi</a></div>
    <div class="p hot"><h3>Rast</h3><div class="amt">16.900 <small>din/mes</small></div><ul><li>10 objava mesečno</li><li>Objavljujemo umesto vas</li><li>Mesečni izveštaj</li></ul><a class="btn btn-lime" href="#kontakt">Izaberi</a></div>
    <div class="p"><h3>Pro</h3><div class="amt">39.900 <small>din/mes</small></div><ul><li>30 objava mesečno</li><li>Kampanje i akcije</li><li>Mesečni izveštaj</li></ul><a class="btn btn-out" href="#kontakt">Izaberi</a></div>
  </div>
  <p style="color:var(--muted);font-size:13px;margin-top:20px">Cene su bez PDV-a. Program za fiskalne kase (LOLA POS) ima posebne pakete na lolapos.com.</p>
</div></section>
<section id="kontakt" class="cta"><div class="wrap"><h2>Hajde da<br><span class="hl">počnemo.</span></h2><p style="color:var(--muted);margin:20px 0 30px">Predlog za jedan radni dan. Bez obaveze.</p><a class="btn btn-lime" href="mailto:baysidewebco@gmail.com">Pošalji upit</a></div></section>
<footer><div class="wrap">Bayside Web · Powered by <a href="https://intaxexpert.com" target="_blank" rel="noopener">Intax Expert</a> · PIB 112906757</div></footer>`;
});

/* Mlečni put: zvezdano nebo na platnu iza naslova */
function bwGalaxy(host){
  const c=document.createElement('canvas'); c.className='galaxy-canvas'; host.prepend(c);
  const ctx=c.getContext('2d'); const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W,H,stars=[],band=[],neb=[];
  const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
  function build(){
    const dpr=Math.min(devicePixelRatio||1,2); W=host.clientWidth; H=host.clientHeight;
    c.width=W*dpr; c.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    stars=Array.from({length:Math.round(W*H/2600)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,a:Math.random()*.8+.2,t:Math.random()*6.28,s:Math.random()*.02+.005}));
    // traka Mlečnog puta: dijagonala od dole levo ka gore desno
    const L=Math.hypot(W,H); band=[];
    for(let i=0;i<Math.round(W*H/300);i++){const u=Math.random(), off=gauss()*H*.09;
      band.push({u,off,r:Math.random()*.9+.15,a:Math.random()*.6+.15});}
    neb=Array.from({length:26},(_,i)=>({u:i/25+Math.random()*.03,off:gauss()*H*.05,r:H*(.12+Math.random()*.16),
      col:['124,108,255','95,140,255','212,120,255','255,170,120','212,255,58'][Math.floor(Math.random()*5)],a:.09+Math.random()*.1}));
    host._L=L;
  }
  function pt(u,off){ // tačka na traci
    const x0=-W*.1,y0=H*1.05,x1=W*1.1,y1=-H*.15, dx=x1-x0, dy=y1-y0, L=Math.hypot(dx,dy);
    return [x0+dx*u - dy/L*off, y0+dy*u + dx/L*off];
  }
  let t0=0;
  function draw(t){
    ctx.clearRect(0,0,W,H);
    const g=ctx.createRadialGradient(W*.5,H*.55,0,W*.5,H*.55,Math.max(W,H)*.8);
    g.addColorStop(0,'#0d0a26'); g.addColorStop(1,'#04030b'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation='lighter';
    neb.forEach(n=>{const [x,y]=pt(n.u,n.off); const rg=ctx.createRadialGradient(x,y,0,x,y,n.r);
      rg.addColorStop(0,`rgba(${n.col},${n.a})`); rg.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=rg; ctx.fillRect(x-n.r,y-n.r,n.r*2,n.r*2);});
    // tamna prašina kroz sredinu trake
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<14;i++){const [x,y]=pt(i/13,Math.sin(i*1.7)*H*.012); const r=H*.06;
      const dg=ctx.createRadialGradient(x,y,0,x,y,r); dg.addColorStop(0,'rgba(4,3,12,.35)'); dg.addColorStop(1,'rgba(4,3,12,0)'); ctx.fillStyle=dg; ctx.fillRect(x-r,y-r,r*2,r*2);}
    ctx.globalCompositeOperation='lighter';
    band.forEach(s=>{const [x,y]=pt(s.u,s.off); ctx.fillStyle=`rgba(225,225,255,${s.a})`; ctx.fillRect(x,y,s.r,s.r);});
    stars.forEach(s=>{ if(!still) s.t+=s.s; const a=s.a*(.6+.4*Math.sin(s.t));
      ctx.fillStyle=`rgba(255,255,255,${a})`; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,6.283); ctx.fill();
      if(s.r>1.25){ctx.fillStyle=`rgba(212,255,58,${a*.25})`; ctx.beginPath(); ctx.arc(s.x,s.y,s.r*3,0,6.283); ctx.fill();}});
    ctx.globalCompositeOperation='source-over';
    if(!still) requestAnimationFrame(draw);
  }
  build(); addEventListener('resize',()=>{build(); if(still) draw();}); requestAnimationFrame(draw);
}
document.addEventListener('DOMContentLoaded',()=>{ document.querySelectorAll('.galaxy-bg').forEach(bwGalaxy); });
