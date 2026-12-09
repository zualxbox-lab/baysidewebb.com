/* HOBI – shared shop engine (products, filters, cart, checkout, SQ/SR). Pages provide layout + CSS. */
(function(){
const SVG=`<svg width="0" height="0" style="position:absolute"><defs>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/></symbol>
<symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></symbol>
<symbol id="i-cash" viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></symbol>
<symbol id="i-return" viewBox="0 0 24 24"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="m8 5-4 4 4 4"/></symbol>
<symbol id="i-store" viewBox="0 0 24 24"><path d="M3 9 4.5 4h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V9ZM5 13v7h14v-7M10 20v-4h4v4"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/></symbol>
<symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></symbol>
<symbol id="i-fb" viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z"/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 18.5V5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H8l-4 2.5Z"/><path d="M8 9h8M8 12.5h5"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
<symbol id="i-left" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></symbol>
<symbol id="i-right" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>
<symbol id="i-scissors" viewBox="0 0 24 24"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5 20 18M8 15.5 20 6"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
</defs></svg>`;
document.body.insertAdjacentHTML('afterbegin',SVG);
document.body.insertAdjacentHTML('beforeend',`<div class="ov" id="ov"></div><aside class="drawer" id="cart"><div class="dh"><h3 data-t="cart"></h3><button class="x" data-close>${'<svg class="i"><use href="#i-close"/></svg>'}</button></div><div class="items" id="items"></div><div class="df" id="df"></div></aside><div class="modal" id="pmod"></div><div class="modal modal-s" id="cmod"></div><div class="toast" id="toast"></div>`);

const T={
sq:{demo:"Demo dizajn për Butikun HOBI · Bayside Web Co.",
ann:["<b>Black Friday</b> — zbritje deri -55%","Dërgesë falas për porosi mbi 5.000 din","Pagesë në dorëzim në gjithë Serbinë"],
search:"Kërko kostume, jakne, triko…",account:"Llogaria",wishlist:"Të preferuarat",cart:"Shporta",filters:"Filtrat",
c_all:"Të gjitha",men:"Meshkuj",women:"Femra",c_suits:"Kostume",c_jackets:"Jakne",c_knit:"Triko",c_hoodies:"Duksa",c_pants:"Pantallona",new:"Të reja",bf:"Black Friday",onsale:"Në zbritje",
h1k:"Koleksioni i kostumeve 2026",h1t:"Elegancë për çdo rast",h1p:"Kostume klasike dhe slim fit për dasma, festa dhe punë. Rregullimin e masës e bëjmë falas.",h1b:"Shiko kostumet",visit:"Vizito butikun",
h2k:"Black Friday · Deri -55%",h2t:"Jakne dimri në zbritje",h2p:"Jakne për meshkuj dhe femra me çmime Black Friday — deri sa të mbarojnë.",h2b:"Shiko zbritjet",
u1:"Dërgesë falas",u1s:"mbi 5.000 din · 1–3 ditë",u2:"Pagesë në dorëzim",u2s:"paguan kur e merr",u3:"Kthim 14 ditë",u3s:"ndërrim i lehtë i masës",u4:"Provo në butik",u4s:"Bujanoc, qendër",
catk:"Koleksionet",cath:"Bli sipas kategorisë",ct1s:"Klasik & Slim fit",ct2s:"Dimri 2026",ct3s:"Rollka & triko",ct4s:"Jakne & gëzofa",
bestk:"Zgjedhjet e klientëve",besth:"Më të shiturat",quick:"Shiko shpejt",instock:"Në stok",shopnow:"Bli tani",seeall:"Shiko të gjitha",
bfk:"Vetëm deri sa të mbarojnë",bfh:"Black Friday",bfp:"Çmimet më të ulëta të vitit në jakne dhe triko.",ends:"Mbaron për",d:"ditë",h:"orë",m:"min",
pk:"Shërbimi HOBI",ph:"Kostumi yt, i rregulluar falas",pp:"Bli kostumin online ose në butik. Shkurtimin e pantallonave dhe të mëngëve e bëjmë falas, që të të rrijë si i qepur për ty.",
ps1:"Zgjidh kostumin dhe masën",ps2:"Provoje në butik ose në shtëpi",ps3:"Rregullimin e bëjmë falas",pb:"Zgjidh kostumin",
shopk:"Dyqani online",all_products:"Të gjitha produktet",f_gender:"Gjinia",f_cat:"Kategoria",f_size:"Masa",f_price:"Çmimi deri:",f_offer:"Oferta",f_reset:"Pastro filtrat",
s_pop:"Më të shiturat",s_new:"Më të rejat",s_asc:"Çmimi: nga më i ulëti",s_desc:"Çmimi: nga më i larti",products:"produkte",empty:"Asnjë produkt nuk përputhet me filtrat.",
igh:"Na ndiqni në Instagram",igb:"Ndiq @butique_hobi_bujanoc",
stk:"Butiku ynë",sth:"Eja na vizito në Bujanoc",stp:"Provoje para se ta blesh. Stafi ynë të ndihmon të gjesh masën dhe stilin e duhur.",
st1:"Bujanoc, Serbi",st2:"E hënë – E shtunë · 09:00 – 20:00",st3:"Telefoni i butikut",stb:"Hap në Google Maps",
nh:"Mëso i pari për zbritjet",np:"Ofertat dhe koleksionet e reja direkt në email.",email:"Email-i yt",nb:"Abonohu",
fabout:"Kostume, jakne, triko dhe duksa për meshkuj dhe femra. Butiku në Bujanoc dhe porosi online në gjithë Serbinë.",
fshop:"Bli",fhelp:"Ndihmë",fh1:"Dërgesa dhe pagesa",fh2:"Kthimi dhe ndërrimi",fh3:"Tabela e masave",fh4:"Pyetje të shpeshta",fcontact:"Kontakti",cod:"Pagesë në dorëzim",credit:"Dizajn: Bayside Web Co.",
vib:"Porosit në Viber",color:"Ngjyra",size:"Zgjidh masën",guide:"Tabela e masave",choose:"Ju lutem zgjidhni masën.",add:"Shto në shportë",
pk1:"Dërgesë falas mbi 5.000 din · 1–3 ditë pune",pk2:"Pagesë në dorëzim ose me kartë",pk3:"Kthim dhe ndërrim brenda 14 ditëve",pk4:"Rregullim falas i kostumeve",
added:"U shtua në shportë",wl_add:"U shtua te të preferuarat",wl_rm:"U hoq nga të preferuarat",wl_n:"Të preferuara:",empty_cart:"Shporta është bosh.",start:"Fillo blerjen",size_l:"Masa",remove:"Hiq",
free_left:"Edhe <b>{x}</b> për dërgesë FALAS",free_ok:"Dërgesa është FALAS",subtotal:"Nëntotali",shipping:"Dërgesa",free:"Falas",total:"Totali",checkout:"Vazhdo te porosia",
co_t:"Përfundo porosinë",co_items:"artikuj",co_name:"Emri dhe mbiemri",co_phone:"Telefoni",co_addr:"Adresa",co_city:"Qyteti",co_mail:"Email (opsional)",co_pay:"Mënyra e pagesës",co_card:"Kartë (Visa / Mastercard)",co_note:"Shënim për porosinë",co_btn:"Porosit tani",co_demo:"Kjo është DEMO — asnjë porosi nuk dërgohet.",
ok_t:"Faleminderit për porosinë!",ok_p:"Porosia #{n} u pranua. Do t'ju telefonojmë sot për konfirmim.",cont:"Vazhdo blerjen",news_ok:"Faleminderit! Do t'ju njoftojmë për zbritjet.",vib_t:"Butiku do të vendosë këtu numrin e Viber-it.",
lookk:"Lookbook",lookh:"Stili HOBI",lookp:"Kostume për dasma, festa dhe ditë pune — të zgjedhura me kujdes në Bujanoc."},
sr:{demo:"Demo dizajn za Butik HOBI · Bayside Web Co.",
ann:["<b>Black Friday</b> — popusti do -55%","Besplatna dostava preko 5.000 din","Plaćanje pouzećem u celoj Srbiji"],
search:"Traži odela, jakne, džempere…",account:"Nalog",wishlist:"Omiljeno",cart:"Korpa",filters:"Filteri",
c_all:"Sve",men:"Muškarci",women:"Žene",c_suits:"Odela",c_jackets:"Jakne",c_knit:"Džemperi",c_hoodies:"Duksevi",c_pants:"Pantalone",new:"Novo",bf:"Black Friday",onsale:"Na sniženju",
h1k:"Kolekcija odela 2026",h1t:"Elegancija za svaku priliku",h1p:"Klasična i slim fit odela za venčanja, proslave i posao. Prepravke po meri radimo besplatno.",h1b:"Pogledaj odela",visit:"Posetite butik",
h2k:"Black Friday · Do -55%",h2t:"Zimske jakne na sniženju",h2p:"Muške i ženske jakne po Black Friday cenama — do isteka zaliha.",h2b:"Pogledaj sniženja",
u1:"Besplatna dostava",u1s:"preko 5.000 din · 1–3 dana",u2:"Plaćanje pouzećem",u2s:"plaćate kad preuzmete",u3:"Povraćaj 14 dana",u3s:"laka zamena veličine",u4:"Probajte u butiku",u4s:"Bujanovac, centar",
catk:"Kolekcije",cath:"Kupujte po kategoriji",ct1s:"Klasik & Slim fit",ct2s:"Zima 2026",ct3s:"Rolke & džemperi",ct4s:"Jakne & bunde",
bestk:"Izbor kupaca",besth:"Najprodavanije",quick:"Brzi pregled",instock:"Na stanju",shopnow:"Kupi sada",seeall:"Pogledaj sve",
bfk:"Samo do isteka zaliha",bfh:"Black Friday",bfp:"Najniže cene godine na jaknama i džemperima.",ends:"Ističe za",d:"dana",h:"sati",m:"min",
pk:"HOBI usluga",ph:"Vaše odelo, besplatno prepravljeno",pp:"Kupite odelo online ili u butiku. Skraćivanje pantalona i rukava radimo besplatno — da vam stoji kao šiveno po meri.",
ps1:"Izaberite odelo i veličinu",ps2:"Probajte u butiku ili kod kuće",ps3:"Prepravku radimo besplatno",pb:"Izaberite odelo",
shopk:"Online prodavnica",all_products:"Svi proizvodi",f_gender:"Pol",f_cat:"Kategorija",f_size:"Veličina",f_price:"Cena do:",f_offer:"Ponuda",f_reset:"Obriši filtere",
s_pop:"Najprodavanije",s_new:"Najnovije",s_asc:"Cena: od najniže",s_desc:"Cena: od najviše",products:"proizvoda",empty:"Nijedan proizvod ne odgovara filterima.",
igh:"Pratite nas na Instagramu",igb:"Prati @butique_hobi_bujanoc",
stk:"Naš butik",sth:"Posetite nas u Bujanovcu",stp:"Probajte pre kupovine. Naše osoblje će vam pomoći da pronađete pravu veličinu i stil.",
st1:"Bujanovac, Srbija",st2:"Ponedeljak – Subota · 09:00 – 20:00",st3:"Telefon butika",stb:"Otvori u Google Maps",
nh:"Saznajte prvi za popuste",np:"Ponude i nove kolekcije direktno na email.",email:"Vaš email",nb:"Prijavi se",
fabout:"Odela, jakne, džemperi i duksevi za muškarce i žene. Butik u Bujanovcu i online porudžbine u celoj Srbiji.",
fshop:"Kupovina",fhelp:"Pomoć",fh1:"Dostava i plaćanje",fh2:"Povraćaj i zamena",fh3:"Tabela veličina",fh4:"Česta pitanja",fcontact:"Kontakt",cod:"Plaćanje pouzećem",credit:"Dizajn: Bayside Web Co.",
vib:"Poruči preko Vibera",color:"Boja",size:"Izaberite veličinu",guide:"Tabela veličina",choose:"Molimo izaberite veličinu.",add:"Dodaj u korpu",
pk1:"Besplatna dostava preko 5.000 din · 1–3 radna dana",pk2:"Plaćanje pouzećem ili karticom",pk3:"Povraćaj i zamena u roku od 14 dana",pk4:"Besplatne prepravke odela",
added:"Dodato u korpu",wl_add:"Dodato u omiljeno",wl_rm:"Uklonjeno iz omiljenog",wl_n:"Omiljeno:",empty_cart:"Korpa je prazna.",start:"Započni kupovinu",size_l:"Veličina",remove:"Ukloni",
free_left:"Još <b>{x}</b> do BESPLATNE dostave",free_ok:"Dostava je BESPLATNA",subtotal:"Međuzbir",shipping:"Dostava",free:"Besplatno",total:"Ukupno",checkout:"Nastavi na porudžbinu",
co_t:"Završite porudžbinu",co_items:"artikala",co_name:"Ime i prezime",co_phone:"Telefon",co_addr:"Adresa",co_city:"Grad",co_mail:"Email (opciono)",co_pay:"Način plaćanja",co_card:"Kartica (Visa / Mastercard)",co_note:"Napomena",co_btn:"Poruči sada",co_demo:"Ovo je DEMO — porudžbina se ne šalje.",
ok_t:"Hvala na porudžbini!",ok_p:"Porudžbina #{n} je primljena. Pozvaćemo vas danas radi potvrde.",cont:"Nastavi kupovinu",news_ok:"Hvala! Obavestićemo vas o popustima.",vib_t:"Butik će ovde postaviti svoj Viber broj.",
lookk:"Lookbook",lookh:"HOBI stil",lookp:"Odela za venčanja, proslave i posao — pažljivo birana u Bujanovcu."}};
if(window.HB_EXTRA)for(const l in window.HB_EXTRA)Object.assign(T[l],window.HB_EXTRA[l]);
const CAT={suits:"c_suits",jackets:"c_jackets",knit:"c_knit",hoodies:"c_hoodies",pants:"c_pants"};
/* clean = product photo without promo text; bf = Black Friday promo photo */
const P=[
{id:1,n:["Kostum klasik bezh me jelek","Klasično bež odelo sa prslukom"],c:"suits",g:"M",p:12990,o:null,img:"ig00",col:["#d8cbb4"],nw:1,pop:99,clean:1,s:["46","48","50","52","54","56"]},
{id:2,n:["Kostum Navy Slim Fit","Teget odelo Slim Fit"],c:"suits",g:"M",p:11990,o:null,img:"ig01",col:["#1d2440"],nw:1,pop:97,clean:1,s:["46","48","50","52","54","56"]},
{id:3,n:["Kostum kafe me kuadrate","Braon karirano odelo"],c:"suits",g:"M",p:11990,o:null,img:"ig02",col:["#6b5442"],nw:1,pop:93,clean:1,s:["46","48","50","52","54","56"]},
{id:13,n:["Triko blu e thurur","Plavi pleteni džemper"],c:"knit",g:"M",p:1990,o:null,img:"ig24",col:["#4b6f8f"],nw:1,pop:76,clean:1},
{id:14,n:["Triko blu Classic","Plavi džemper Classic"],c:"knit",g:"M",p:1990,o:null,img:"ig25",col:["#3f5d9a"],nw:1,pop:74,clean:1},
{id:18,n:["Set i zi Casual","Crni Casual komplet"],c:"pants",g:"M",p:2990,o:null,img:"ig27",col:["#151515"],nw:1,pop:70,clean:1},
{id:15,n:["Jakne femrash Puffer kafe","Ženska braon Puffer jakna"],c:"jackets",g:"F",p:3999,o:5999,img:"ig15",col:["#7a5638"],pop:95,bf:1,s:["XS","S","M","L","XL"]},
{id:16,n:["Jakne gëzofi bezh","Bež bunda od krzna"],c:"jackets",g:"F",p:2499,o:3499,img:"ig16",col:["#d9c7b0"],pop:92,bf:1,s:["XS","S","M","L","XL"]},
{id:17,n:["Jakne gëzofi kafe","Braon bunda od krzna"],c:"jackets",g:"F",p:2499,o:3499,img:"ig17",col:["#5b4130"],pop:89,bf:1,s:["XS","S","M","L","XL"]},
{id:4,n:["Jakne e zezë me kuadrate","Crna prošivena jakna"],c:"jackets",g:"M",p:2399,o:5300,img:"ig09",col:["#111"],pop:96,bf:1},
{id:5,n:["Jakne dimri Urban","Zimska jakna Urban"],c:"jackets",g:"M",p:4200,o:6500,img:"ig10",col:["#111"],pop:90,bf:1},
{id:6,n:["Jakne me xhepa Cargo","Jakna sa džepovima Cargo"],c:"jackets",g:"M",p:4200,o:6500,img:"ig11",col:["#1a1a1a"],pop:88,bf:1},
{id:7,n:["Triko krem me zinxhir","Krem džemper sa rajsferšlusom"],c:"knit",g:"M",p:1200,o:1990,img:"ig03",col:["#f1ead6"],pop:85,bf:1},
{id:8,n:["Duks i zi me kapuç","Crni duks sa kapuljačom"],c:"hoodies",g:"M",p:1499,o:2490,img:"ig04",col:["#111"],pop:84,bf:1},
{id:9,n:["Duks blu me kapuç","Plavi duks sa kapuljačom"],c:"hoodies",g:"M",p:1499,o:2490,img:"ig05",col:["#1f4fbf"],pop:80,bf:1},
{id:10,n:["Duks i kuq me kapuç","Crveni duks sa kapuljačom"],c:"hoodies",g:"M",p:600,o:1490,img:"ig06",col:["#c4122f"],pop:86,bf:1},
{id:11,n:["Rollkë e verdhë","Žuta rolka"],c:"knit",g:"M",p:600,o:1490,img:"ig07",col:["#d6a21c"],pop:82,bf:1},
{id:12,n:["Rollkë bordo","Bordo rolka"],c:"knit",g:"M",p:600,o:1490,img:"ig08",col:["#7b1626"],pop:81,bf:1}
];
P.forEach(p=>{if(!p.s)p.s=["S","M","L","XL","XXL","3XL"]});
let L=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q==='sr'||q==='sq')return q;try{return localStorage.getItem('hb_lang')||'sq'}catch(e){return 'sq'}})();
const t=k=>T[L][k]??k,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const din=v=>Math.round(v).toLocaleString('de-DE')+' din',img=p=>`ig/${p.img}.jpg`,nm=p=>p.n[L==='sq'?0:1],ico=n=>`<svg class="i"><use href="#i-${n}"/></svg>`;
const on=(s,ev,fn)=>{const e=$(s);if(e)e[ev]=fn};
let cart=[],wl=new Set();try{cart=JSON.parse(localStorage.getItem('hb_cart')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('hb_cart',JSON.stringify(cart))}catch(e){}};
const F={g:new Set(),c:new Set(),s:new Set(),max:13000,sale:false,nw:false,q:''};
function card(p){const sale=p.o?Math.round((1-p.p/p.o)*100):0;return `<div class="card${p.bf?' is-bf':''}" data-id="${p.id}"><div class="ph"><img src="${img(p)}" alt="${nm(p)}"><div class="lab">${sale?`<i class="s">-${sale}%</i>`:''}${p.nw?`<i class="n">${t('new')}</i>`:''}</div><button class="heart ${wl.has(p.id)?'on':''}" data-w="${p.id}" aria-label="${t('wishlist')}">${ico('heart')}</button><div class="qa">${t('quick')}</div></div><div class="meta"><div class="br">HOBI · ${t(CAT[p.c])}</div><h3>${nm(p)}</h3><div class="price ${p.o?'sale':''}"><b>${din(p.p)}</b>${p.o?`<s>${din(p.o)}</s>`:''}</div></div></div>`}
function render(){
 $$('[data-list]').forEach(el=>{const k=el.dataset.list,n=+(el.dataset.n||8);let R=P.slice();
  if(k==='clean')R=R.filter(p=>p.clean);if(k==='bf')R=R.filter(p=>p.bf);if(k==='suits')R=R.filter(p=>p.c==='suits');if(k==='women')R=R.filter(p=>p.g==='F');if(k==='new')R=R.filter(p=>p.nw);
  if(el.dataset.tab&&el.dataset.tab!=='all'){const tb=el.dataset.tab;R=R.filter(p=>tb==='sale'?p.o:p.g===tb)}
  el.innerHTML=R.sort((a,b)=>b.pop-a.pop).slice(0,n).map(card).join('')});
 renderShop()}
function renderShop(){const g=$('#shopGrid');if(!g)return;let R=P.filter(p=>(!F.g.size||F.g.has(p.g))&&(!F.c.size||F.c.has(p.c))&&(!F.s.size||p.s.some(x=>F.s.has(x)))&&p.p<=F.max&&(!F.sale||p.o)&&(!F.nw||p.nw)&&(!F.q||(p.n.join(' ')+' '+T.sq[CAT[p.c]]+' '+T.sr[CAT[p.c]]).toLowerCase().includes(F.q)));
 const so=($('#sort')||{}).value||'pop';R.sort((a,b)=>so==='asc'?a.p-b.p:so==='desc'?b.p-a.p:so==='new'?(b.nw||0)-(a.nw||0):(b.clean||0)-(a.clean||0)||b.pop-a.pop);
 g.innerHTML=R.length?R.map(card).join(''):`<div class="empty">${t('empty')}</div>`;if($('#cnt'))$('#cnt').textContent=R.length+' '+t('products')}
function syncUI(){$$('.fg').forEach(i=>i.checked=F.g.has(i.value));$$('.fc').forEach(i=>i.checked=F.c.has(i.value));$$('#fsize button').forEach(b=>b.classList.toggle('on',F.s.has(b.dataset.s)));
 if($('#fprice'))$('#fprice').value=F.max;if($('#pv'))$('#pv').textContent=din(F.max);if($('#fsale'))$('#fsale').checked=F.sale;if($('#fnew'))$('#fnew').checked=F.nw;
 if($('#shopTitle'))$('#shopTitle').innerHTML=F.sale?t('bf'):F.nw?t('new'):F.c.size===1?t(CAT[[...F.c][0]]):F.g.size===1?([...F.g][0]==='F'?t('women'):t('men')):t('all_products');renderShop()}
function applyLang(){document.documentElement.lang=L==='sq'?'sq':'sr';
 $$('[data-t]').forEach(e=>e.innerHTML=t(e.dataset.t));$$('[data-tp]').forEach(e=>e.placeholder=t(e.dataset.tp));$$('[data-ta]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.ta)));
 $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===L));
 if($('#fcat'))$('#fcat').innerHTML=Object.keys(CAT).map(c=>`<label><input type="checkbox" class="fc" value="${c}" ${F.c.has(c)?'checked':''}> ${t(CAT[c])}</label>`).join('');
 annI=0;if($('#annMsg'))$('#annMsg').innerHTML=t('ann')[0];render();syncUI();renderCart()}
$$('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.lang;try{localStorage.setItem('hb_lang',L)}catch(e){};applyLang()});
let annI=0;setInterval(()=>{const m=$('#annMsg');if(!m)return;m.style.opacity=0;setTimeout(()=>{annI=(annI+1)%t('ann').length;m.innerHTML=t('ann')[annI];m.style.opacity=1},400)},4200);
/* tabs */
$$('[data-tabs]').forEach(tb=>tb.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#'+tb.id+' button').forEach(x=>x.classList.toggle('on',x===b));const tgt=$('#'+tb.dataset.tabs);tgt.dataset.tab=b.dataset.tb;render()});
/* filters */
if($('#fsize'))$('#fsize').innerHTML=["S","M","L","XL","XXL","3XL","48","50"].map(s=>`<button data-s="${s}">${s}</button>`).join('');
if($('#filters'))$('#filters').addEventListener('change',e=>{const x=e.target;if(x.classList.contains('fg'))x.checked?F.g.add(x.value):F.g.delete(x.value);if(x.classList.contains('fc'))x.checked?F.c.add(x.value):F.c.delete(x.value);if(x.id==='fsale')F.sale=x.checked;if(x.id==='fnew')F.nw=x.checked;syncUI()});
on('#fprice','oninput',e=>{F.max=+e.target.value;syncUI()});
on('#fsize','onclick',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.s;F.s.has(s)?F.s.delete(s):F.s.add(s);syncUI()});
on('#fReset','onclick',()=>{F.g.clear();F.c.clear();F.s.clear();F.max=13000;F.sale=F.nw=false;F.q='';if($('#q'))$('#q').value='';syncUI()});
on('#sort','onchange',renderShop);
on('#q','oninput',e=>{F.q=e.target.value.trim().toLowerCase();renderShop();if(F.q&&$('#shop'))$('#shop').scrollIntoView({behavior:'smooth'})});
document.addEventListener('click',e=>{const a=e.target.closest('[data-g],[data-c],[data-sale],[data-new],[data-nav]');if(!a||a.closest('[data-tabs]'))return;
 F.g.clear();F.c.clear();F.s.clear();F.sale=F.nw=false;if(a.dataset.g)F.g.add(a.dataset.g);if(a.dataset.c)F.c.add(a.dataset.c);if(a.dataset.sale)F.sale=true;if(a.dataset.new)F.nw=true;syncUI()});
$$('.mf').forEach(b=>b.onclick=()=>$('#filters').classList.add('on'));on('#fClose','onclick',()=>$('#filters').classList.remove('on'));
/* hero */
const sl=$$('.slide');let si=0;function go(i){si=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===si));if($('#hc'))$('#hc').textContent=`0${si+1} / 0${sl.length}`;$$('.hdots button').forEach((d,k)=>d.classList.toggle('on',k===si))}
if(sl.length>1){on('#hp','onclick',()=>go(si-1));on('#hn','onclick',()=>go(si+1));$$('.hdots button').forEach((d,k)=>d.onclick=()=>go(k));setInterval(()=>go(si+1),7000)}
/* countdown */
const cd=$('#countdown');if(cd){const end=new Date();end.setDate(end.getDate()+3);end.setHours(23,59,0,0);const tick=()=>{const d=Math.max(0,end-new Date()),D=Math.floor(d/864e5),H=Math.floor(d/36e5)%24,M=Math.floor(d/6e4)%60;cd.innerHTML=`<div><b>${String(D).padStart(2,'0')}</b><span>${t('d')}</span></div><div><b>${String(H).padStart(2,'0')}</b><span>${t('h')}</span></div><div><b>${String(M).padStart(2,'0')}</b><span>${t('m')}</span></div>`};tick();setInterval(tick,30000)}
/* instagram */
if($('#igGrid'))$('#igGrid').innerHTML=["ig01","ig16","ig24","ig00","ig15","ig02"].map(i=>`<a href="https://www.instagram.com/butique_hobi_bujanoc/" target="_blank" rel="noopener"><img loading="lazy" src="ig/${i}.jpg" alt=""></a>`).join('');
/* overlays */
const ov=$('#ov');function openX(el){ov.classList.add('on');el.classList.add('on');document.body.style.overflow='hidden'}function closeAll(){ov.classList.remove('on');$$('.drawer,.modal').forEach(x=>x.classList.remove('on'));document.body.style.overflow=''}
ov.onclick=closeAll;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
function toast(x){const el=$('#toast');el.innerHTML=ico('check')+'<span>'+x+'</span>';el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2300)}
let selSize=null;
function openP(id){const p=P.find(x=>x.id===id);selSize=null;const sale=p.o?Math.round((1-p.p/p.o)*100):0;
 $('#pmod').innerHTML=`<div class="pm"><div class="im"><img src="${img(p)}" alt="${nm(p)}"></div><div class="tx"><button class="x" data-close>${ico('close')}</button><div class="br">HOBI · ${t(CAT[p.c])}</div><h2>${nm(p)}</h2>
 <div class="price ${p.o?'sale':''}"><b>${din(p.p)}</b>${p.o?`<s>${din(p.o)}</s><i class="pct">-${sale}%</i>`:''}</div><div class="stock">${t('instock')}</div>
 <div class="opt">${t('color')}</div><div class="cols">${p.col.map(c=>`<i style="background:${c}"></i>`).join('')}</div>
 <div class="opt">${t('size')}<a href="#">${t('guide')}</a></div><div class="sizes psz" id="psz">${p.s.map(s=>`<button data-s="${s}">${s}</button>`).join('')}</div><div class="err" id="perr"></div>
 <button class="btn primary" id="addB">${t('add')} — ${din(p.p)}</button>
 <div class="perks"><div>${ico('truck')}${t('pk1')}</div><div>${ico('cash')}${t('pk2')}</div><div>${ico('return')}${t('pk3')}</div>${p.c==='suits'?`<div>${ico('scissors')}${t('pk4')}</div>`:''}</div></div></div>`;
 on('#psz','onclick',e=>{const b=e.target.closest('button');if(!b)return;selSize=b.dataset.s;$$('#psz button').forEach(x=>x.classList.toggle('on',x===b));$('#perr').textContent=''});
 on('#addB','onclick',()=>{if(!selSize){$('#perr').textContent=t('choose');return}add(p.id,selSize);closeAll();openCart()});openX($('#pmod'))}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')){closeAll();return}
 const h=e.target.closest('[data-w]');if(h){e.stopPropagation();const id=+h.dataset.w;wl.has(id)?wl.delete(id):wl.add(id);if($('#wlN')){$('#wlN').textContent=wl.size;$('#wlN').style.display=wl.size?'grid':'none'}render();toast(wl.has(id)?t('wl_add'):t('wl_rm'));return}
 const c=e.target.closest('.card');if(c)openP(+c.dataset.id)});
function add(id,s){const f=cart.find(x=>x.id===id&&x.s===s);f?f.q++:cart.push({id,s,q:1});save();renderCart();toast(t('added'))}
function totals(){const sub=cart.reduce((a,x)=>a+P.find(p=>p.id===x.id).p*x.q,0),n=cart.reduce((a,x)=>a+x.q,0),ship=sub>=5000||!n?0:400;return{sub,ship,tot:sub+ship,n}}
function renderCart(){const R=totals();if($('#cartN')){$('#cartN').textContent=R.n;$('#cartN').style.display=R.n?'grid':'none'}
 $('#items').innerHTML=cart.length?cart.map((x,i)=>{const p=P.find(q=>q.id===x.id);return `<div class="it"><div class="im"><img src="${img(p)}" alt=""></div><div><h4>${nm(p)}</h4><small>${t('size_l')}: ${x.s}</small><br><div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${x.q}</span><button data-q="${i}" data-d="1">+</button></div></div><div style="text-align:right"><b>${din(p.p*x.q)}</b><br><button class="rm" data-rm="${i}">${t('remove')}</button></div></div>`}).join(''):`<div class="empty" style="padding:56px 0">${t('empty_cart')}<br><br><a href="#shop" class="btn primary" data-close>${t('start')}</a></div>`;
 const left=Math.max(0,5000-R.sub);
 $('#df').innerHTML=cart.length?`<div class="free">${left>0?t('free_left').replace('{x}',din(left)):t('free_ok')}<div class="b"><i style="width:${Math.min(100,R.sub/50)}%"></i></div></div><div class="row"><span>${t('subtotal')}</span><span>${din(R.sub)}</span></div><div class="row"><span>${t('shipping')}</span><span>${R.ship?din(R.ship):t('free')}</span></div><div class="row tot"><span>${t('total')}</span><span>${din(R.tot)}</span></div><button class="btn primary" id="coB">${t('checkout')}</button>`:'';
 on('#coB','onclick',openCheckout)}
on('#items','onclick',e=>{const q=e.target.closest('[data-q]'),r=e.target.closest('[data-rm]');if(q){const x=cart[+q.dataset.q];x.q+=+q.dataset.d;if(x.q<1)cart.splice(+q.dataset.q,1)}if(r)cart.splice(+r.dataset.rm,1);save();renderCart()});
function openCart(){renderCart();openX($('#cart'))}on('#cartBtn','onclick',openCart);on('#wlBtn','onclick',()=>toast(t('wl_n')+' '+wl.size));on('#vibBtn','onclick',e=>{e.preventDefault();toast(t('vib_t'))});
function openCheckout(){const R=totals();$$('.drawer').forEach(x=>x.classList.remove('on'));
 $('#cmod').innerHTML=`<div class="co"><button class="x" data-close>${ico('close')}</button><h2>${t('co_t')}</h2><p class="mut">${R.n} ${t('co_items')} · ${t('total')} <b>${din(R.tot)}</b></p>
 <form id="cof"><div class="g"><label>${t('co_name')}<input required autocomplete="off"></label><label>${t('co_phone')}<input required type="tel" autocomplete="off"></label><label class="full">${t('co_addr')}<input required autocomplete="off"></label><label>${t('co_city')}<input required autocomplete="off"></label><label>${t('co_mail')}<input type="email" autocomplete="off"></label>
 <div class="full"><b class="lbl">${t('co_pay')}</b><div class="payopt"><label><input type="radio" name="pm" checked> ${ico('cash')} ${t('cod')}</label><label><input type="radio" name="pm"> ${ico('bag')} ${t('co_card')}</label></div></div>
 <label class="full">${t('co_note')}<textarea rows="2"></textarea></label></div><button class="btn primary" style="width:100%;margin-top:22px">${t('co_btn')} — ${din(R.tot)}</button><p class="mut" style="font-size:12px;margin-top:10px;text-align:center">${t('co_demo')}</p></form></div>`;
 on('#cof','onsubmit',e=>{e.preventDefault();cart=[];save();renderCart();$('#cmod').innerHTML=`<div class="done"><div class="ok">${ico('check')}</div><h2>${t('ok_t')}</h2><p class="mut" style="margin:14px 0 26px">${t('ok_p').replace('{n}','HB-'+Math.floor(10000+Math.random()*89999))}</p><button class="btn primary" data-close>${t('cont')}</button></div>`});openX($('#cmod'))}
on('#nf','onsubmit',e=>{e.preventDefault();e.target.reset();toast(t('news_ok'))});
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.documentElement.classList.add('js');$$('.rv').forEach(el=>io.observe(el));setTimeout(()=>$$('.rv').forEach(el=>el.classList.add('in')),2500);
applyLang();
})();
