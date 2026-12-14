/* Bram Peulers — site logic: routing, NL/EN, animations */
{
const MAIL='info@demerkenstudio.nl';
const LI='https://www.linkedin.com/in/brampeulers/', DR='https://www.dribbble.com/brampeulers';
const ICO={ph:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',li:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V16.5M8 7.6v.01M11.5 16.5v-6M11.5 13c0-1.6 1.1-2.6 2.5-2.6s2.3 1 2.3 2.6v3.5"/></svg>',dr:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M8.2 3.9c3.4 4.3 5.9 9.6 7.3 15.7M3.3 10.2c5.2.3 10.2-.9 14.5-3.9M5.6 18.4c3.3-4.6 8.6-6.4 15.2-5.1"/></svg>',ml:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 7.5 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'};


const DIMS=window.DIMS||{};
const CLINK={'Essent':'essent','Achmea':'achmea','Centraal Beheer':'achmea','Eneco':'eneco','Oxxio':'eneco','Interpolis':'interpolis','de Volksbank':'sns','Univé':'unive','VGZ':'salut'};
const marq=()=>[...CLIENTS,...CLIENTS].map((c,i)=>CLINK[c]?`<a class="mq" href="#case-${CLINK[c]}" data-c="link"${i>=CLIENTS.length?' tabindex="-1" aria-hidden="true"':''}>${c}</a>`:`<span${i>=CLIENTS.length?' aria-hidden="true"':''}>${c}</span>`).join('');
const CLIENTS=['Essent','Achmea','Eneco','Interpolis','Centraal Beheer','Rabobank','ABN AMRO','de Volksbank','Univé','VGZ','Aegon','PGGM','KNVB','UMC Utrecht','Energiedirect','Oxxio','Heijmans','Kempen'];
const ext=u=>u?` href="${u}" target="_blank" rel="noopener"`:'';
const media=(img,ratio,par=true,alt='')=>`<div class="media ${ratio}">${par?'<div class="par">':''}<img src="/media/${img}.webp" alt="${alt}" loading="lazy" decoding="async">${par?'</div>':''}</div>`;
const L=(lines)=>lines.map(l=>`<span class="ln"><span>${l}</span></span>`).join('');
const BUNDLE={
nl:()=>{
const CD=window.CASEDATA||[];
const FEAT=[['essent','Energie-inzicht en betaalprocessen helder gemaakt in de Essent-omgeving: live meterdata, zonnepanelen en uitbetalingen.',['UX design','Prototyping','User research']],
 ['achmea','Eén generieke schademeldflow voor Centraal Beheer, Interpolis en FBTO — op web én in de native apps.',['Multi-brand','Design system','App & web']],
 ['eneco','App, websites en nieuwe proposities voor Eneco en Oxxio, van multimerk salesflows tot dynamic pricing en de "app van de toekomst".',['App design','Multi-brand','UX-lab']],
 ['ockto-ds','Eén centrale Figma-bibliotheek voor alle Ockto-ontwerpen: white-label, iOS, Android en dark mode.',['Design system','Figma','iOS & Android']]];
const CASES=FEAT.map(([slug,short,tags])=>{const c=CD.find(x=>x.slug===slug)||{};return {slug,client:c.client,title:c.title,year:c.period,img:c.thumb,short,tags}}).filter(c=>c.client);
const HOMECASES=CD.slice(0,5).map(c=>CASES.find(x=>x.slug===c.slug)||({slug:c.slug,client:c.client,title:c.title,year:c.period,img:c.thumb,short:clip(c.intro),tags:[]}));
const HERO=[['2310-tussenstand-dashboard-3','eneco','Eneco — App & web'],['2603-achmea-mockup','achmea','Achmea — Multimerk oplossingen'],['2310-oxxio','eneco','Oxxio — Dynamic pricing app'],['2611-essent-case','essent','Essent — Digitale klantreizen'],['2307-sns-large','sns','SNS — Redesign']];
const PF=[...CD.map(c=>[c.thumb,c.client,c.title,c.cat,'case:'+c.slug]),
 ['2402-knab','Knab','App concept','apps',''],
 ['2402-rabobank-intermediair-portal-1','Rabobank','Intermediair portal','portal','']];
const CAT={all:'Alle',apps:'Apps',web:'Websites',portal:'Portalen & dashboards',ds:'Design systems',brand:'Branding'};

const SVC=[['Product design','End-to-end UX en UI voor apps, websites en portalen: van user flows en wireframes tot schermen die klaar zijn voor development, gebouwd op een schaalbaar design system en getest met echte gebruikers.'],
 ['Van idee naar prototype','In een paar weken van een idee naar een klikbaar prototype dat met echte gebruikers is getest. Met AI maak ik meerdere richtingen razendsnel tastbaar, zodat je beslist op basis van feedback in plaats van aannames.'],
 ['UX design','Gebruikersonderzoek, klantbehoeften en interactieontwerp. Ik maak complexe processen begrijpelijk en toegankelijk, zodat gebruikers zonder nadenken hun doel bereiken. Elke keuze onderbouw ik met inzichten uit interviews, data en usability-tests.'],
 ['Service design','Ik kijk verder dan het scherm: de hele klantreis over kanalen heen, inclusief de processen en systemen erachter. Zo sluiten app, website, klantenservice en backoffice naadloos op elkaar aan en ervaart de klant één geheel.'],
 ['Workshops & facilitatie','Ik leid teams en beslissers door workshops, van eerste brainstorm tot gedragen besluit. Met heldere werkvormen en direct tastbare schetsen komen product, tech en business samen tot keuzes waar iedereen achter staat.'],
 ['Prototyping met AI','Met AI zet ik een Figma-ontwerp in korte tijd om naar een werkend prototype in echte code, met realistische data, interactie en varianten. Zo test je met klanten iets dat aanvoelt als het echte product.']];

const QUOTES=[['Bram is sterk in het vertalen van onze requirements naar mobile designs en heeft een goed oog voor ons product en visie.','Ockto','Opdrachtgever'],
 ['Bram denkt erg goed mee en komt met ideeën. Ook de nazorg is erg goed te noemen. Met andere woorden een aanrader!','Huygens & Groenevelt','Financieel advies'],
 ['Bram luistert goed naar je wensen en komt met een duidelijk plan. Wij zijn zeer tevreden met het resultaat.','E3DV','Opdrachtgever']];


const ARTS=window.ARTICLES.nl;


const closer=(cs)=>`<section class="closer"><p class="label rv">Laten we samenwerken</p><a class="big" href="#contact" data-c="link">Plan een kennismaking <em>→</em></a></section>
<footer class="ftr"><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`;

const card=(c,i)=>`<a class="card rv ${i%2?'d2':''}" href="#case-${c.slug}" data-c="view">${media(c.img,'r45',true,c.client+' — '+c.title)}<div class="meta"><b>${c.client} — ${c.title}</b><span class="mute">${c.year}</span></div><p>${c.short}</p><div class="tags">${c.tags.map(t=>`<span>${t}</span>`).join('')}</div></a>`;

const V={
home:()=>`
<section class="hero">
  <h1 class="h1 split-in">${L(['Senior UX Designer.','Strategie, ontwerp','en <span class="grad">AI-prototypes</span>.'])}</h1>
  <div class="facts">
    <p class="avail rv"><i aria-hidden="true"></i>Beschikbaar: 1 april 2027</p>
    <div class="rv d1"><span class="label">Rol</span>Product designer</div>
    <div class="rv d2"><span class="label">Aanpak</span>Onderzoek, ontwerp en testen met echte gebruikers</div>
    <div class="rv d3"><span class="label">Sectoren</span>Energie, finance, verzekeringen, zorg, e-commerce & retail</div>
    <div class="rv d4"><span class="label">Ervaring</span>15 jaar product design</div>
    <a class="go rv d4" href="#portfolio" data-c="link"><i>↘</i>Bekijk mijn werk</a>
  </div>
  <div class="pic rv d2">${media('2612-bram-portret-home-bw5','r45 pf',true,'Portret van Bram Peulers').replace('loading="lazy"','loading="eager" fetchpriority="high"')}</div>
</section>
<section class="marq" aria-label="Opdrachtgevers"><div class="tr">${marq()}</div></section>
<section class="grow"><div class="media ok gcar" id="grow" aria-roledescription="carrousel" aria-label="Uitgelicht werk"><div class="gstack">${HERO.map((h,i)=>`<a class="gs${i?'':' on'}" href="#case-${h[1]}" tabindex="${i?-1:0}" data-c="view"><img src="/media/${h[0]}.webp" alt="${h[2]}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async"></a>`).join('')}</div>
<div class="gbar"><span class="gcap" id="gcap">${HERO[0][2]}</span></div></div><div class="snav gnav"><span class="label"><b class="sn" id="gn">1</b> / ${HERO.length}</span><button class="sp" id="gp" aria-label="Vorig project">←</button><button class="sx" id="gx" aria-label="Volgend project">→</button></div></section>
<section class="sec">
  <div class="head"><h2 class="h2">${L(['Uitgelichte cases'])}</h2><a class="ulink rv" href="#portfolio">Alle cases →</a></div>
  <div class="slider wsl rv"><div class="strack" tabindex="0" aria-label="Uitgelichte cases">${HOMECASES.map((c,i)=>card(c,i).replace('class="card rv','class="card wcard')).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${HOMECASES.length}</span><button class="sp" aria-label="Vorige case">←</button><button class="sx" aria-label="Volgende case">→</button></div></div>
</section>
<section class="sec">
  <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Wat ik doe'])}</h2>
  <div class="svc">${SVC.map((s,i)=>`<div class="rv d${i%3+1}"><span class="label">0${i+1}</span><h3 class="h3">${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
  <div class="cta rv"><p class="h3" style="margin:0">Een idee dat je snel getest wilt hebben? <span class="grad">Laten we praten.</span></p><a class="btn" href="#contact" data-c="link">Neem contact op</a></div>
</section>
<section class="sec">
  <h2 class="h2" style="margin-bottom:56px">${L(['Wat klanten zeggen'])}</h2>
  <div class="quote rv"><p class="qt serif" id="qt"></p><div><div class="qa" id="qa"></div><div class="qnav"><button id="qp" aria-label="Vorige">←</button><button id="qn" aria-label="Volgende">→</button></div><div class="qdots" id="qd">${QUOTES.map(()=>'<i></i>').join('')}</div></div></div>
</section>
${closer()}`,

portfolio:()=>{const cnt=k=>k==='all'?PF.length:PF.filter(p=>p[3].split(' ').includes(k)).length;return `
<section class="ph"><h1 class="h1">${L(['Bekijk','mijn <span class="grad">werk</span>.'])}</h1>
<p class="lead rv d2">Apps, websites, portalen en design systems voor onder meer Essent, Achmea, Eneco, SNS, ASN Bank, Triodos en VGZ. Klik op een project voor de volledige case.</p></section>
<section class="sec" style="padding-top:0">
 <div class="filters rv" role="tablist">${Object.keys(CAT).map(k=>`<button data-f="${k}" class="${k==='all'?'on':''}">${CAT[k]}<sup>${cnt(k)}</sup></button>`).join('')}</div>
 <div class="pgrid">${PF.map((p,i)=>{const inner=`${media(p[0],'r11',false,p[1]+' — '+p[2])}<span class="meta"><b>${p[1]}</b><span>${p[2]}</span></span>`;return p[4]?`<a class="pitem rv d${i%3+1}" href="#case-${p[4].slice(5)}" data-cat="${p[3]}" data-c="view">${inner}</a>`:`<button class="pitem rv d${i%3+1}" data-i="${i}" data-cat="${p[3]}" data-c="view">${inner}</button>`}).join('')}</div>
</section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Project">
 <button class="btn ghost x" id="lbx">Sluiten ✕</button>
 <div class="media r11 ok" id="lbm"><img alt=""></div>
 <div class="txt"><span class="label" id="lbc"></span><h2 class="h2" id="lbt" style="margin:12px 0 20px"></h2><p id="lbd"></p><a class="btn" id="lbl" data-c="link">Bekijk project</a><div class="nx"><button class="btn ghost" id="lbp">← Vorige</button><button class="btn ghost" id="lbn">Volgende →</button></div></div>
</div>${closer()}`},

art:(a)=>{const rel=ARTS.filter(x=>x!==a).map((x,k)=>[x,(x.cat===a.cat?10:/design/i.test(x.cat)&&/design/i.test(a.cat)?6:0)-k]).sort((p,q)=>q[1]-p[1]).slice(0,3).map(r=>r[0]);
 return `
<section class="ph aph"><a class="ulink rv" href="#artikelen">← Alle artikelen</a>
 <span class="label rv d1" style="display:block;margin-top:28px">Artikel · ${a.cat}</span>
 <h1 class="h1 ah1" style="margin-top:14px">${L([a.title])}</h1></section>
<section class="cmedia acover"><figure class="cimg full rv" style="--r:${(()=>{const d=DIMS[a.img]||[16,9];return (d[0]/d[1]).toFixed(4)})()}"><div class="media ok"><img src="/media/${a.img}.webp" alt="${a.title}" decoding="async" fetchpriority="high" data-z></div></figure></section>
<section class="ctext w1 atext"><div class="prose cx rv">${a.body}</div></section>
<section class="wrap relart"><div class="head"><h2 class="h2">${L(['Meer <span class="grad">artikelen</span>'])}</h2><a class="ulink rv" href="#artikelen">Alle artikelen →</a></div>
<div class="relgrid">${rel.map(x=>`<a class="relcard rv" href="#art-${x.slug}" data-c="view">${media(x.img,'r43',false,x.title)}<span class="label">${x.cat}</span><h3>${x.title}</h3><p>${x.summary}</p></a>`).join('')}</div></section>${closer()}`},

artikelen:()=>`
<section class="ph"><h1 class="h1">${L(['Artikelen over UX,','AI en <span class="grad">prototyping</span>.'])}</h1>
<p class="lead rv d2">Wat ik in de praktijk leer over UX-design, prototypen met AI, testen met echte gebruikers en design systems. Uitgeschreven voor designers, productteams en iedereen die er zelf mee aan de slag wil.</p></section>
<section class="sec" style="padding-top:0">
<div class="bgrid">${[0,1,2].map(c=>`<div class="bcol" data-sp="${[0,.09,.035][c]}">${ARTS.map((a,i)=>[a,i]).filter(([a,i])=>i%3===c).map(([a,i])=>`<a class="bcard rv" style="order:${i}" href="#art-${a.slug}" data-c="view">${media(a.img,['r45','r43','r11','r43','r45','r32','r11','r45','r43','r32','r45','r11','r43','r45','r32'][i%15],false,a.title)}<span class="label">${a.cat}</span><h3>${a.title}</h3><p>${a.summary}</p><span class="bmore">${LANG==='en'?'Read article':'Lees artikel'} <em>→</em></span></a>`).join('')}</div>`).join('')}</div></section>${closer()}`,

about:()=>`
<section class="ph aboutph"><h1 class="h1">${L(['Designer én prototyper.','Ik ontwerp zelf en maak','ideeën <span class="grad">razendsnel</span> tastbaar.'])}</h1>
 <div class="prose aprose rv"><p>Ik ben Bram Peulers, freelance senior product designer uit Amersfoort en eigenaar van De Merkenstudio. Ik werk voor opdrachtgevers in heel Nederland, op locatie en remote. Al 15 jaar ontwerp ik zelf apps, websites en digitale omgevingen: van flows en wireframes tot pixel-perfect UI en een schaalbaar design system. Tegelijk neem ik steeds vaker de regie, zodat teams sneller tot de juiste keuzes komen.</p>
 <div class="cvdl"><a class="btn" href="/media/cv-bram-peulers-nl.pdf?v=2612g" download="CV Bram Peulers (NL).pdf" data-c="link">↓ Download cv (Nederlands)</a><a class="btn ghost" href="/media/cv-bram-peulers-en.pdf?v=2612g" download="CV Bram Peulers (EN).pdf" data-c="link">↓ Download cv (Engels)</a></div>
 <p>Mijn kracht zit in de combinatie. Ik ontwerp het zelf, tot in detail, én ik leid teams en beslissers door het proces, van eerste brainstorm tot besluit. Met AI maak ik razendsnel tastbaar wat er op tafel ligt. Geen weken wachten op een ontwerp, maar binnen dezelfde week een prototype om op te reageren. Die combinatie van maker en regisseur is nog vrij zeldzaam.</p>
 <p>Ik ben gewend om agile te werken en vind het juist leuk om met meerdere teams tegelijk op te trekken. Ik schakel snel tussen teams en onderwerpen, zonder het overzicht te verliezen. Ik sta makkelijk voor een groep en ben veel in gesprek met stakeholders. En als het ontwerp klaar is, houd ik niet op: ik begeleid development teams graag bij de realisatie, van ontwerp tot een goed gebouwd product.</p>
 <p>Door de jaren heen heb ik gewerkt in sectoren waar veel op het spel staat en processen complex zijn: energie, finance, verzekeringen, zorg, e-commerce, retail en overheid. Ik weet hoe gereguleerde organisaties werken, hoe je ontwerpt rond bestaande systemen en wat er nodig is om business, IT en klant op één lijn te krijgen. Die domeinkennis maakt dat ik snel ingewerkt ben en de juiste vragen stel, in elke nieuwe organisatie.</p>
 <p>Daarnaast verdiep ik me in het ontwerpen van AI-producten zelf. Hoe ontwerp je vertrouwen, fouten en controle in AI-functies? Daar is nog weinig expertise, en juist daar wil ik het verschil maken.</p>
 <div class="skills sk1 rv"><div><h2 class="h3">Sectoren & domeinen</h2><ul class="dchips">${['Energie','Finance','Verzekeringen','Zorg','E-commerce','Retail'].map(s=>`<li>${s}</li>`).join('')}</ul></div></div></div>
 <div class="apic rv d2">${media('2612-bram-portret-profiel-bw','r45 pf',true,'Portret van Bram Peulers')}</div></section>
<section class="sec"><div class="media r169 rv">${'<div class="par"><img src="/media/2303-dgrop-bw.webp" alt="Bram Peulers tijdens een ontwerpsessie" loading="lazy"></div>'}</div></section>
<section class="sec long"><div class="split">
 <div><h2 class="h2">${L(['Ook voor','<span class="grad">lange</span> trajecten.'])}</h2></div>
 <div class="prose rv d1"><p>Naast korte sprints kun je me ook voor een langere periode vastleggen, bijvoorbeeld voor een jaar. Ik draai dan mee in één of meerdere teams, als vast onderdeel van de organisatie, en voeg vanaf de eerste week waarde toe.</p>
 <p>Ik ben een aanpakker en een harde werker. Ik leer een organisatie snel kennen, zie waar het knelt en zet dat om in concrete verbeteringen. Ik ben slim, ambitieus en neem geen genoegen met "goed genoeg": ik wil altijd het hoogst haalbare qua design.</p>
 <ul class="lfacts">
  <li><span class="label">Duur</span>Van een paar weken tot een jaar of langer</li>
  <li><span class="label">Inzet</span>In één of meerdere teams tegelijk</li>
  <li><span class="label">Waarde</span>Snel ingewerkt, direct impact</li>
 </ul>
 <a class="go" href="#contact" data-c="link"><i>↘</i>Bespreek een langer traject</a></div>
</div></section>
<section class="sec" style="padding-top:0"><h2 class="h2" style="margin-bottom:20px">${L(['Van idee naar getest prototype'])}</h2><p class="mute rv" style="margin:0 0 40px">Een indicatief traject van een paar weken. Elke opdracht is anders; het ritme blijft.</p>
 <ol class="steps">${['Week 1 · Samen scherp krijgen — workshop met team en beslissers: wat is het probleem, voor wie, en wanneer is het een succes?','Week 1–2 · Snel tastbaar maken — met AI meerdere richtingen bouwen als klikbaar prototype','Week 2–3 · Testen en kiezen — valideren met echte gebruikers en samen met beslissers een richting kiezen','Week 3–4 · Vastleggen en overdragen — het gekozen concept uitwerken, klaar voor development'].map(s=>`<li class="rv">${s}</li>`).join('')}</ol></section>
<section class="sec" style="padding-top:0"><div class="skills">
 <div class="rv"><h2 class="h3">Vaardigheden</h2><ul class="sbars">${[['Workshops & facilitatie',90],['Begeleiden van besluitvorming',85],['AI-prototyping',92],['Ontwerpen van AI-producten',85],['User research & validatie',88],['UX & UI design',96],['Design systems',92],['Customer journeys',88],['Webtoegankelijkheid',80]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
 <div class="rv d2"><h2 class="h3">Tools</h2><ul class="sbars">${[['Figma / FigJam',94],['Claude',94],['Sketch',94],['InDesign',94],['Photoshop',78],['PowerPoint',78],['InVision',82],['Illustrator',82],['WordPress',82],['HTML, CSS',55]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
</div></section>
<section class="marq" aria-label="Opdrachtgevers"><div class="tr">${marq()}</div></section>${closer()}`,

contact:()=>`
<section class="kgrid kg2">
 <div class="kintro"><h1 class="h1">${L(['Laten we iets','bouwen dat','<span class="grad">werkt</span>.'])}</h1>
 <p class="lead rv d2" style="color:var(--ink2);font-size:16px;max-width:30em;margin-top:28px">Een idee, een team dat vastzit of een concept dat nog ontworpen moet worden? Plan een vrijblijvend gesprek. Binnen een paar weken heb je iets tastbaars om te testen.</p></div>
 <div class="clinks rv d3"><div class="cme"><img src="/media/2612-bram-portret-home-bw5.webp" alt="Portret van Bram Peulers" width="88" height="88" decoding="async"><div><b>Bram Peulers</b><span>Freelance senior UX designer</span></div></div><span class="label">Direct contact</span>
  <span class="cloc">Amersfoort · heel Nederland &amp; remote</span>
  <a class="ulink icl" style="align-self:flex-start" href="mailto:info@demerkenstudio.nl">${ICO.ml}E-mail — info@demerkenstudio.nl</a>
  <a class="ulink icl" style="align-self:flex-start" href="tel:+31630731062">${ICO.ph}Telefoon — 06 30 73 10 62</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(LI)}>${ICO.li}LinkedIn — linkedin.com/in/brampeulers ↗</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(DR)}>${ICO.dr}Dribbble — dribbble.com/brampeulers ↗</a>
 </div>
 <h2 class="h2 kft">${L(['Stuur me een <span class="grad">bericht</span>'])}</h2>
 <form class="form rv d2" id="form" novalidate>
  <input type="text" name="_honey" id="f-h" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
  <label><span class="label">Naam</span><input name="n" id="f-n" required placeholder="Je naam" autocomplete="name"></label>
  <label><span class="label">E-mail</span><input name="e" id="f-e" type="email" required placeholder="jij@bedrijf.nl" autocomplete="email"></label>
  <label class="full"><span class="label">Onderwerp</span><select id="f-s"><option>Van idee naar getest prototype</option><option>Workshop of facilitatie</option><option>Een concept laten ontwerpen</option><option>Product design (UX & UI)</option><option>Iets anders</option></select></label>
  <label class="full"><span class="label">Bericht</span><textarea id="f-m" required placeholder="Vertel kort over het project, de planning of je vraag."></textarea></label>
  <div class="full"><button class="btn" type="submit" data-c="link">Verstuur bericht</button></div>
  <p class="note" id="note" role="status"></p>
 </form>
</section>
<footer class="ftr"><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`,

case:(c)=>{const i=CD.indexOf(c),n=CD[(i+1)%CD.length];
 const R=k=>{const d=DIMS[k]||[4,3];return (d[0]/d[1]).toFixed(4)};
 const im=(k,cls='')=>`<figure class="cimg ${cls}${(R(k)>=.85&&R(k)<=1.45)?' sq':''} rv" style="--r:${R(k)}"><div class="media ok"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div></figure>`;
 const B=c.blocks.map((b,bi)=>{
  if(b[0]==='t') return `<section class="ctext w${b[2]}"><div class="prose cx rv">${b[1]}</div></section>`;
  if(b[0]==='q') return `<section class="ctext w1"><blockquote class="cq rv"><p>${b[1]}</p><cite>${b[2]}</cite></blockquote></section>`;
  if(b[0]==='v') return `<section class="cmedia"><figure class="cvid rv"><video src="/media/${b[1]}.mp4" autoplay muted loop playsinline preload="metadata"></video>${b[2]?`<figcaption>${b[2]}</figcaption>`:''}</figure></section>`;
  if(b[0]==='c') return `<section class="cmedia"><div class="ccards">${b[1].map((x,k)=>`<div class="ccard rv d${k+1}">${im(x[0])}<h3 class="h3">${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></section>`;
  if(b[0]==='s') return `<section class="cmedia"><div class="slider rv"><div class="strack" tabindex="0" aria-label="Beelden ${c.client}">${b[1].map(k=>`<div class="slide" style="--r:${R(k)}"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div>`).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${b[1].length}</span><button class="sp" aria-label="Vorige">←</button><button class="sx" aria-label="Volgende">→</button></div></div></section>`;
  if(b[0]==='i'){ if(b[2]===1&&b[1].length===1) return `<section class="cmedia">${im(b[1][0],'full')}</section>`;
   return `<section class="cmedia"><div class="cgrid c${b[2]}">${b[1].map(k=>im(k)).join('')}</div></section>`; }
  return '';}).join('');
 return `
<section class="ph"><a class="ulink rv" href="#portfolio">← Alle projecten</a>
 <h1 class="h1" style="margin-top:28px">${L([c.client+' —',`<span class="grad">${c.title}</span>`])}</h1>
 <div class="cmeta"><div class="rv"><span class="label">Klant</span>${c.client}</div><div class="rv d1"><span class="label">Rol</span>${c.role}</div><div class="rv d2"><span class="label">Periode</span>${c.period}</div><div class="rv d3"><span class="label">Type</span>${c.cat.split(' ').map(x=>CAT[x]).join(', ')}</div></div>
 <p class="cintro serif rv d2">${c.intro}</p></section>
<div class="case">${B}</div>
<a class="next" href="#case-${n.slug}" data-c="view"><span class="label">Volgende case</span><span class="big nbig">${n.client} — ${n.title} <em>→</em></span></a>${closer(true)}`}
};

return {CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V};
},
en:()=>{
const CD=window.CASEDATA_EN||window.CASEDATA||[];
const FEAT=[['essent','Energy insight and payment processes made clear in the Essent environment: live meter data, solar panels and payouts.',['UX design','Prototyping','User research']],
 ['achmea','One generic claims flow for Centraal Beheer, Interpolis and FBTO — on the web and in the native apps.',['Multi-brand','Design system','App & web']],
 ['eneco','App, websites and new propositions for Eneco and Oxxio, from multi-brand sales flows to dynamic pricing and the "app of the future".',['App design','Multi-brand','UX lab']],
 ['ockto-ds','One central Figma library for all Ockto designs: white-label, iOS, Android and dark mode.',['Design system','Figma','iOS & Android']]];
const CASES=FEAT.map(([slug,short,tags])=>{const c=CD.find(x=>x.slug===slug)||{};return {slug,client:c.client,title:c.title,year:c.period,img:c.thumb,short,tags}}).filter(c=>c.client);
const HOMECASES=CD.slice(0,5).map(c=>CASES.find(x=>x.slug===c.slug)||({slug:c.slug,client:c.client,title:c.title,year:c.period,img:c.thumb,short:clip(c.intro),tags:[]}));
const HERO=[['2310-tussenstand-dashboard-3','eneco','Eneco — App & web'],['2603-achmea-mockup','achmea','Achmea — Multi-brand solutions'],['2310-oxxio','eneco','Oxxio — Dynamic pricing app'],['2611-essent-case','essent','Essent — Digital customer journeys'],['2307-sns-large','sns','SNS — Redesign']];
const PF=[...CD.map(c=>[c.thumb,c.client,c.title,c.cat,'case:'+c.slug]),
 ['2402-knab','Knab','App concept','apps',''],
 ['2402-rabobank-intermediair-portal-1','Rabobank','Intermediary portal','portal','']];
const CAT={all:'All',apps:'Apps',web:'Websites',portal:'Portals & dashboards',ds:'Design systems',brand:'Branding'};

const SVC=[['Product design','End-to-end UX and UI for apps, websites and portals: from user flows and wireframes to development-ready screens, built on a scalable design system and tested with real users.'],
 ['From idea to prototype','From an idea to a clickable prototype tested with real users, in a matter of weeks. With AI I make several directions tangible at high speed, so you decide based on feedback instead of assumptions.'],
 ['UX design','User research, customer needs and interaction design. I make complex processes understandable and accessible, so users reach their goal without having to think. Every choice is backed by insights from interviews, data and usability tests.'],
 ['Service design','I look beyond the screen: the entire customer journey across channels, including the processes and systems behind it. So app, website, customer service and back office fit together seamlessly and the customer experiences one whole.'],
 ['Workshops & facilitation','I guide teams and decision-makers through workshops, from first brainstorm to a shared decision. With clear formats and instantly tangible sketches, product, tech and business arrive at choices everyone supports.'],
 ['Prototyping with AI','With AI I turn a Figma design into a working prototype in real code in a short time, with realistic data, interaction and variants. So you test with customers something that feels like the real product.']];

const QUOTES=[['Bram is strong at translating our requirements into mobile designs and has a good eye for our product and vision.','Ockto','Client'],
 ['Bram thinks along really well and comes up with ideas. The aftercare is excellent too. In other words: highly recommended!','Huygens & Groenevelt','Financial advice'],
 ['Bram listens carefully to your wishes and comes up with a clear plan. We are very happy with the result.','E3DV','Client']];


const ARTS=window.ARTICLES.en;


const closer=(cs)=>`<section class="closer"><p class="label rv">Let’s work together</p><a class="big" href="#contact" data-c="link">Schedule an intro call <em>→</em></a></section>
<footer class="ftr"><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`;

const card=(c,i)=>`<a class="card rv ${i%2?'d2':''}" href="#case-${c.slug}" data-c="view">${media(c.img,'r45',true,c.client+' — '+c.title)}<div class="meta"><b>${c.client} — ${c.title}</b><span class="mute">${c.year}</span></div><p>${c.short}</p><div class="tags">${c.tags.map(t=>`<span>${t}</span>`).join('')}</div></a>`;

const V={
home:()=>`
<section class="hero">
  <h1 class="h1 split-in">${L(['Senior UX Designer.','Strategy, design','and <span class="grad">AI prototypes</span>.'])}</h1>
  <div class="facts">
    <p class="avail rv"><i aria-hidden="true"></i>Available: 1 April 2027</p>
    <div class="rv d1"><span class="label">Role</span>Product designer</div>
    <div class="rv d2"><span class="label">Approach</span>Research, design and testing with real users</div>
    <div class="rv d3"><span class="label">Sectors</span>Energy, finance, insurance, healthcare, e-commerce & retail</div>
    <div class="rv d4"><span class="label">Experience</span>15 years of product design</div>
    <a class="go rv d4" href="#portfolio" data-c="link"><i>↘</i>See my work</a>
  </div>
  <div class="pic rv d2">${media('2612-bram-portret-home-bw5','r45 pf',true,'Portrait of Bram Peulers').replace('loading="lazy"','loading="eager" fetchpriority="high"')}</div>
</section>
<section class="marq" aria-label="Clients"><div class="tr">${marq()}</div></section>
<section class="grow"><div class="media ok gcar" id="grow" aria-roledescription="carousel" aria-label="Featured work"><div class="gstack">${HERO.map((h,i)=>`<a class="gs${i?'':' on'}" href="#case-${h[1]}" tabindex="${i?-1:0}" data-c="view"><img src="/media/${h[0]}.webp" alt="${h[2]}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async"></a>`).join('')}</div>
<div class="gbar"><span class="gcap" id="gcap">${HERO[0][2]}</span></div></div><div class="snav gnav"><span class="label"><b class="sn" id="gn">1</b> / ${HERO.length}</span><button class="sp" id="gp" aria-label="Previous project">←</button><button class="sx" id="gx" aria-label="Next project">→</button></div></section>
<section class="sec">
  <div class="head"><h2 class="h2">${L(['Featured cases'])}</h2><a class="ulink rv" href="#portfolio">All cases →</a></div>
  <div class="slider wsl rv"><div class="strack" tabindex="0" aria-label="Selected cases">${HOMECASES.map((c,i)=>card(c,i).replace('class="card rv','class="card wcard')).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${HOMECASES.length}</span><button class="sp" aria-label="Previous case">←</button><button class="sx" aria-label="Next case">→</button></div></div>
</section>
<section class="sec">
  <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['What I do'])}</h2>
  <div class="svc">${SVC.map((s,i)=>`<div class="rv d${i%3+1}"><span class="label">0${i+1}</span><h3 class="h3">${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
  <div class="cta rv"><p class="h3" style="margin:0">An idea you want tested fast? <span class="grad">Let’s talk.</span></p><a class="btn" href="#contact" data-c="link">Get in touch</a></div>
</section>
<section class="sec">
  <h2 class="h2" style="margin-bottom:56px">${L(['Kind words'])}</h2>
  <div class="quote rv"><p class="qt serif" id="qt"></p><div><div class="qa" id="qa"></div><div class="qnav"><button id="qp" aria-label="Previous">←</button><button id="qn" aria-label="Next">→</button></div><div class="qdots" id="qd">${QUOTES.map(()=>'<i></i>').join('')}</div></div></div>
</section>
${closer()}`,

portfolio:()=>{const cnt=k=>k==='all'?PF.length:PF.filter(p=>p[3].split(' ').includes(k)).length;return `
<section class="ph"><h1 class="h1">${L(['Explore','my <span class="grad">work</span>.'])}</h1>
<p class="lead rv d2">Apps, websites, portals and design systems for clients including Essent, Achmea, Eneco, SNS, ASN Bank, Triodos and VGZ. Click a project to read the full case.</p></section>
<section class="sec" style="padding-top:0">
 <div class="filters rv" role="tablist">${Object.keys(CAT).map(k=>`<button data-f="${k}" class="${k==='all'?'on':''}">${CAT[k]}<sup>${cnt(k)}</sup></button>`).join('')}</div>
 <div class="pgrid">${PF.map((p,i)=>{const inner=`${media(p[0],'r11',false,p[1]+' — '+p[2])}<span class="meta"><b>${p[1]}</b><span>${p[2]}</span></span>`;return p[4]?`<a class="pitem rv d${i%3+1}" href="#case-${p[4].slice(5)}" data-cat="${p[3]}" data-c="view">${inner}</a>`:`<button class="pitem rv d${i%3+1}" data-i="${i}" data-cat="${p[3]}" data-c="view">${inner}</button>`}).join('')}</div>
</section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Project">
 <button class="btn ghost x" id="lbx">Close ✕</button>
 <div class="media r11 ok" id="lbm"><img alt=""></div>
 <div class="txt"><span class="label" id="lbc"></span><h2 class="h2" id="lbt" style="margin:12px 0 20px"></h2><p id="lbd"></p><a class="btn" id="lbl" data-c="link">View project</a><div class="nx"><button class="btn ghost" id="lbp">← Previous</button><button class="btn ghost" id="lbn">Next →</button></div></div>
</div>${closer()}`},

art:(a)=>{const rel=ARTS.filter(x=>x!==a).map((x,k)=>[x,(x.cat===a.cat?10:/design/i.test(x.cat)&&/design/i.test(a.cat)?6:0)-k]).sort((p,q)=>q[1]-p[1]).slice(0,3).map(r=>r[0]);
 return `
<section class="ph aph"><a class="ulink rv" href="#artikelen">← All articles</a>
 <span class="label rv d1" style="display:block;margin-top:28px">Article · ${a.cat}</span>
 <h1 class="h1 ah1" style="margin-top:14px">${L([a.title])}</h1></section>
<section class="cmedia acover"><figure class="cimg full rv" style="--r:${(()=>{const d=DIMS[a.img]||[16,9];return (d[0]/d[1]).toFixed(4)})()}"><div class="media ok"><img src="/media/${a.img}.webp" alt="${a.title}" decoding="async" fetchpriority="high" data-z></div></figure></section>
<section class="ctext w1 atext"><div class="prose cx rv">${a.body}</div></section>
<section class="wrap relart"><div class="head"><h2 class="h2">${L(['More <span class="grad">articles</span>'])}</h2><a class="ulink rv" href="#artikelen">All articles →</a></div>
<div class="relgrid">${rel.map(x=>`<a class="relcard rv" href="#art-${x.slug}" data-c="view">${media(x.img,'r43',false,x.title)}<span class="label">${x.cat}</span><h3>${x.title}</h3><p>${x.summary}</p></a>`).join('')}</div></section>${closer()}`},

artikelen:()=>`
<section class="ph"><h1 class="h1">${L(['Articles on UX,','AI and <span class="grad">prototyping</span>.'])}</h1>
<p class="lead rv d2">What I learn in practice about UX design, prototyping with AI, testing with real users and design systems. Written for designers, product teams and anyone who wants to put it to work.</p></section>
<section class="sec" style="padding-top:0">
<div class="bgrid">${[0,1,2].map(c=>`<div class="bcol" data-sp="${[0,.09,.035][c]}">${ARTS.map((a,i)=>[a,i]).filter(([a,i])=>i%3===c).map(([a,i])=>`<a class="bcard rv" style="order:${i}" href="#art-${a.slug}" data-c="view">${media(a.img,['r45','r43','r11','r43','r45','r32','r11','r45','r43','r32','r45','r11','r43','r45','r32'][i%15],false,a.title)}<span class="label">${a.cat}</span><h3>${a.title}</h3><p>${a.summary}</p><span class="bmore">${LANG==='en'?'Read article':'Lees artikel'} <em>→</em></span></a>`).join('')}</div>`).join('')}</div></section>${closer()}`,

about:()=>`
<section class="ph aboutph"><h1 class="h1">${L(['Designer and prototyper.','I design hands-on and make','ideas tangible <span class="grad">at speed</span>.'])}</h1>
 <div class="prose aprose rv"><p>I’m Bram Peulers, a freelance senior product designer based in Amersfoort, the Netherlands, and owner of De Merkenstudio. I work for clients across the Netherlands, on site and remotely. I’ve been designing apps, websites and digital environments for 15 years, hands-on: from flows and wireframes to pixel-perfect UI and a scalable design system. At the same time, I increasingly take the lead so teams reach the right decisions faster.</p>
 <div class="cvdl"><a class="btn" href="/media/cv-bram-peulers-en.pdf?v=2612g" download="CV Bram Peulers (EN).pdf" data-c="link">↓ Download CV (English)</a><a class="btn ghost" href="/media/cv-bram-peulers-nl.pdf?v=2612g" download="CV Bram Peulers (NL).pdf" data-c="link">↓ Download CV (Dutch)</a></div>
 <p>My strength lies in the combination. I design it myself, down to the detail, and I guide teams and decision-makers through the process, from the first brainstorm to the final decision. With AI I make whatever is on the table tangible at speed. No waiting weeks for a design, but a prototype to react to within the same week. That combination of maker and director is still fairly rare.</p>
 <p>I’m used to working agile and actually enjoy working with several teams at once. I switch quickly between teams and topics without losing the overview. I’m comfortable in front of a group and talk a lot with stakeholders. And when the design is done, I don’t stop there: I like to guide development teams through the build, from design to a well-built product.</p>
 <p>Over the years I have worked in sectors where a lot is at stake and processes are complex: energy, finance, insurance, healthcare, e-commerce, retail and government. I know how regulated organisations work, how to design around existing systems and what it takes to get business, IT and customer aligned. That domain knowledge means I get up to speed quickly and ask the right questions, in every new organisation.</p>
 <p>I’m also going deeper into designing AI products themselves. How do you design trust, errors and control into AI features? There is still little expertise there, and that is exactly where I want to make a difference.</p>
 <div class="skills sk1 rv"><div><h2 class="h3">Sectors & domains</h2><ul class="dchips">${['Energy','Finance','Insurance','Healthcare','E-commerce','Retail'].map(s=>`<li>${s}</li>`).join('')}</ul></div></div></div>
 <div class="apic rv d2">${media('2612-bram-portret-profiel-bw','r45 pf',true,'Portrait of Bram Peulers')}</div></section>
<section class="sec"><div class="media r169 rv">${'<div class="par"><img src="/media/2303-dgrop-bw.webp" alt="Bram Peulers during a design session" loading="lazy"></div>'}</div></section>
<section class="sec long"><div class="split">
 <div><h2 class="h2">${L(['Also for','<span class="grad">long-term</span> engagements.'])}</h2></div>
 <div class="prose rv d1"><p>Besides short sprints, you can also book me for a longer period, for example a year. I then work within one or more teams, as a fixed part of the organisation, and add value from the very first week.</p>
 <p>I’m a doer and a hard worker. I get to know an organisation quickly, see where things get stuck and turn that into concrete improvements. I’m smart, ambitious and never settle for "good enough": I always aim for the highest possible design quality.</p>
 <ul class="lfacts">
  <li><span class="label">Duration</span>From a few weeks to a year or longer</li>
  <li><span class="label">Setup</span>In one or several teams at once</li>
  <li><span class="label">Value</span>Up to speed fast, immediate impact</li>
 </ul>
 <a class="go" href="#contact" data-c="link"><i>↘</i>Discuss a longer engagement</a></div>
</div></section>
<section class="sec" style="padding-top:0"><h2 class="h2" style="margin-bottom:20px">${L(['From idea to tested prototype'])}</h2><p class="mute rv" style="margin:0 0 40px">An indicative track of a few weeks. Every assignment is different; the rhythm stays the same.</p>
 <ol class="steps">${['Week 1 · Getting sharp together — workshop with team and decision-makers: what is the problem, for whom, and when is it a success?','Week 1–2 · Making it tangible fast — using AI to build several directions as a clickable prototype','Week 2–3 · Testing and choosing — validating with real users and choosing a direction together with decision-makers','Week 3–4 · Capturing and handing over — working out the chosen concept, ready for development'].map(s=>`<li class="rv">${s}</li>`).join('')}</ol></section>
<section class="sec" style="padding-top:0"><div class="skills">
 <div class="rv"><h2 class="h3">Skills</h2><ul class="sbars">${[['Workshops & facilitation',90],['Guiding decision-making',85],['AI prototyping',92],['Designing AI products',85],['User research & validation',88],['UX & UI design',96],['Design systems',92],['Customer journeys',88],['Web accessibility',80]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
 <div class="rv d2"><h2 class="h3">Tools</h2><ul class="sbars">${[['Figma / FigJam',94],['Claude',94],['Sketch',94],['InDesign',94],['Photoshop',78],['PowerPoint',78],['InVision',82],['Illustrator',82],['WordPress',82],['HTML, CSS',55]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
</div></section>
<section class="marq" aria-label="Clients"><div class="tr">${marq()}</div></section>${closer()}`,

contact:()=>`
<section class="kgrid kg2">
 <div class="kintro"><h1 class="h1">${L(['Let’s build','something that','<span class="grad">works</span>.'])}</h1>
 <p class="lead rv d2" style="color:var(--ink2);font-size:16px;max-width:30em;margin-top:28px">An idea, a team that’s stuck or a concept that still needs to be designed? Schedule a no-obligation call. Within a few weeks you’ll have something tangible to test.</p></div>
 <div class="clinks rv d3"><div class="cme"><img src="/media/2612-bram-portret-home-bw5.webp" alt="Portrait of Bram Peulers" width="88" height="88" decoding="async"><div><b>Bram Peulers</b><span>Freelance senior UX designer</span></div></div><span class="label">Direct contact</span>
  <span class="cloc">Amersfoort · across the Netherlands &amp; remote</span>
  <a class="ulink icl" style="align-self:flex-start" href="mailto:info@demerkenstudio.nl">${ICO.ml}E-mail — info@demerkenstudio.nl</a>
  <a class="ulink icl" style="align-self:flex-start" href="tel:+31630731062">${ICO.ph}Phone — 06 30 73 10 62</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(LI)}>${ICO.li}LinkedIn — linkedin.com/in/brampeulers ↗</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(DR)}>${ICO.dr}Dribbble — dribbble.com/brampeulers ↗</a>
 </div>
 <h2 class="h2 kft">${L(['Send me a <span class="grad">message</span>'])}</h2>
 <form class="form rv d2" id="form" novalidate>
  <input type="text" name="_honey" id="f-h" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
  <label><span class="label">Name</span><input name="n" id="f-n" required placeholder="Your name" autocomplete="name"></label>
  <label><span class="label">E-mail</span><input name="e" id="f-e" type="email" required placeholder="you@company.com" autocomplete="email"></label>
  <label class="full"><span class="label">Subject</span><select id="f-s"><option>From idea to tested prototype</option><option>Workshop or facilitation</option><option>Designing a concept</option><option>Product design (UX & UI)</option><option>Something else</option></select></label>
  <label class="full"><span class="label">Message</span><textarea id="f-m" required placeholder="Tell me briefly about the project, the timeline or your question."></textarea></label>
  <div class="full"><button class="btn" type="submit" data-c="link">Send message</button></div>
  <p class="note" id="note" role="status"></p>
 </form>
</section>
<footer class="ftr"><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`,

case:(c)=>{const i=CD.indexOf(c),n=CD[(i+1)%CD.length];
 const R=k=>{const d=DIMS[k]||[4,3];return (d[0]/d[1]).toFixed(4)};
 const im=(k,cls='')=>`<figure class="cimg ${cls}${(R(k)>=.85&&R(k)<=1.45)?' sq':''} rv" style="--r:${R(k)}"><div class="media ok"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div></figure>`;
 const B=c.blocks.map((b,bi)=>{
  if(b[0]==='t') return `<section class="ctext w${b[2]}"><div class="prose cx rv">${b[1]}</div></section>`;
  if(b[0]==='q') return `<section class="ctext w1"><blockquote class="cq rv"><p>${b[1]}</p><cite>${b[2]}</cite></blockquote></section>`;
  if(b[0]==='v') return `<section class="cmedia"><figure class="cvid rv"><video src="/media/${b[1]}.mp4" autoplay muted loop playsinline preload="metadata"></video>${b[2]?`<figcaption>${b[2]}</figcaption>`:''}</figure></section>`;
  if(b[0]==='c') return `<section class="cmedia"><div class="ccards">${b[1].map((x,k)=>`<div class="ccard rv d${k+1}">${im(x[0])}<h3 class="h3">${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></section>`;
  if(b[0]==='s') return `<section class="cmedia"><div class="slider rv"><div class="strack" tabindex="0" aria-label="Images ${c.client}">${b[1].map(k=>`<div class="slide" style="--r:${R(k)}"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div>`).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${b[1].length}</span><button class="sp" aria-label="Vorige">←</button><button class="sx" aria-label="Volgende">→</button></div></div></section>`;
  if(b[0]==='i'){ if(b[2]===1&&b[1].length===1) return `<section class="cmedia">${im(b[1][0],'full')}</section>`;
   return `<section class="cmedia"><div class="cgrid c${b[2]}">${b[1].map(k=>im(k)).join('')}</div></section>`; }
  return '';}).join('');
 return `
<section class="ph"><a class="ulink rv" href="#portfolio">← All projects</a>
 <h1 class="h1" style="margin-top:28px">${L([c.client+' —',`<span class="grad">${c.title}</span>`])}</h1>
 <div class="cmeta"><div class="rv"><span class="label">Client</span>${c.client}</div><div class="rv d1"><span class="label">Role</span>${c.role}</div><div class="rv d2"><span class="label">Period</span>${c.period}</div><div class="rv d3"><span class="label">Type</span>${c.cat.split(' ').map(x=>CAT[x]).join(', ')}</div></div>
 <p class="cintro serif rv d2">${c.intro}</p></section>
<div class="case">${B}</div>
<a class="next" href="#case-${n.slug}" data-c="view"><span class="label">Next case</span><span class="big nbig">${n.client} — ${n.title} <em>→</em></span></a>${closer(true)}`}
};

return {CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V};
}
};
let CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V,LANG=null;

/* ---------- language ---------- */
const STR={
 nl:{nav_portfolio:'Werk',nav_art:'Artikelen',nav_about:'Over mij',sub:'Freelance Senior Product Designer (UX/UI)',mtag:'Product design · AI-prototyping',close:'Sluiten ✕',
  view:'Bekijk',zoom:'Vergroot',lbCase:'Dit project is uitgewerkt als volledige case, met uitdaging, aanpak en resultaat.',lbArch:n=>'Een ontwerp voor '+n+' uit mijn archief.',lbRead:'Lees de case',
  fErr:'Vul je naam, een geldig e-mailadres en je bericht in.',fBusy:'Bezig met versturen…',fOk:n=>'Bedankt, '+n+'! Je bericht is verstuurd. Ik neem zo snel mogelijk contact met je op.',fFail:'Versturen lukte niet. Mail je bericht direct naar <a class="ulink" href="mailto:'+MAIL+'">'+MAIL+'</a>.',fSubj:'Nieuw bericht via brampeulers.com',
  menu:'Menu openen',titles:{home:'Freelance Senior Product Designer (UX/UI)',portfolio:'Werk',artikelen:'Artikelen',about:'Over mij',contact:'Contact'}},
 en:{nav_portfolio:'Work',nav_art:'Articles',nav_about:'About',sub:'Freelance Senior Product Designer (UX/UI)',mtag:'Product design · AI prototyping',close:'Close ✕',
  view:'View',zoom:'Zoom',lbCase:'This project is written up as a full case, with challenge, approach and result.',lbArch:n=>'A design for '+n+' from my archive.',lbRead:'Read the case',
  fErr:'Please enter your name, a valid email address and your message.',fBusy:'Sending…',fOk:n=>'Thanks, '+n+'! Your message has been sent. I’ll get back to you as soon as possible.',fFail:'Sending failed. Please email your message directly to <a class="ulink" href="mailto:'+MAIL+'">'+MAIL+'</a>.',fSubj:'New message via brampeulers.com (EN)',
  menu:'Open menu',titles:{home:'Freelance Senior Product Designer (UX/UI)',portfolio:'Work',artikelen:'Articles',about:'About',contact:'Contact'}}
};
let S=STR.nl;
const SITE='https://www.brampeulers.com';
const SEG={nl:{home:'',portfolio:'werk',artikelen:'artikelen',about:'over-mij',contact:'contact'},en:{home:'',portfolio:'work',artikelen:'articles',about:'about',contact:'contact'}};
const pathOf=(l,h)=>{ const p=h.startsWith('case-')?'cases/'+h.slice(5):h.startsWith('art-')?SEG[l].artikelen+'/'+h.slice(4):(SEG[l][h]??''); return '/'+(l==='en'?'en/':'')+(p?p+'/':''); };
const hl=r=>pathOf(LANG,r);
const fixLinks=root=>{ root.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href'); if(h.length>1) a.setAttribute('href',hl(h.slice(1)))}); };
const META={
 nl:{home:'Freelance senior product designer (UX/UI) uit Amersfoort. Strategie, ontwerp en AI-prototypes, getest met echte gebruikers. 15 jaar ervaring, beschikbaar vanaf april 2027.',
  portfolio:'Bekijk UX/UI-cases van Bram Peulers voor Essent, Achmea, Eneco, Interpolis, SNS en meer: apps, websites, klantomgevingen en design systems.',
  artikelen:'Praktische artikelen over UX-design, prototypen met AI, usability-testen met echte klanten en design systems. Door freelance product designer Bram Peulers.',
  about:'Bram Peulers is freelance senior product designer uit Amersfoort met 15 jaar ervaring in energie, finance, verzekeringen en zorg. Voor sprints en lange trajecten.',
  contact:'Op zoek naar een freelance product designer of UX designer? Neem contact op met Bram Peulers uit Amersfoort. Werkzaam in heel Nederland, op locatie en remote.'},
 en:{home:'Freelance senior product designer (UX/UI) based in Amersfoort, the Netherlands. Strategy, design and AI prototypes, tested with real users. 15 years of experience.',
  portfolio:'See UX/UI case studies by Bram Peulers for Essent, Achmea, Eneco, Interpolis, SNS and more: apps, websites, customer portals and design systems.',
  artikelen:'Practical articles on UX design, prototyping with AI, usability testing with real customers and design systems. By freelance product designer Bram Peulers.',
  about:'Bram Peulers is a freelance senior product designer based in Amersfoort with 15 years of experience in energy, finance, insurance and healthcare.',
  contact:'Looking for a freelance product designer or UX designer? Get in touch with Bram Peulers, based in Amersfoort and working across the Netherlands and remotely.'}
};
const FULL={nl:{home:'Bram Peulers — Freelance Senior Product Designer (UX/UI)',portfolio:'Werk & UX-cases — Bram Peulers, freelance product designer',artikelen:'Artikelen over UX, AI en prototyping — Bram Peulers',about:'Over mij — Bram Peulers, product designer uit Amersfoort',contact:'Contact — Freelance product designer inhuren | Bram Peulers'},
 en:{home:'Bram Peulers — Freelance Senior Product Designer (UX/UI)',portfolio:'Work & UX case studies — Bram Peulers, freelance product designer',artikelen:'Articles on UX, AI and prototyping — Bram Peulers',about:'About — Bram Peulers, product designer based in Amersfoort',contact:'Contact — Hire a freelance product designer | Bram Peulers'}};
const clip=t=>{ t=t.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim(); return t.length>158?t.slice(0,155).replace(/\s+\S*$/,'')+'…':t; };
const setTag=(sel,make)=>{ let el=document.head.querySelector(sel); if(!el){ el=make(); document.head.appendChild(el); } return el; };
const meta=(attr,key,val)=>setTag(`meta[${attr}="${key}"]`,()=>{const m=document.createElement('meta');m.setAttribute(attr,key);return m}).setAttribute('content',val);
const link=(rel,hreflang,href)=>setTag(`link[rel="${rel}"]`+(hreflang?`[hreflang="${hreflang}"]`:''),()=>{const m=document.createElement('link');m.rel=rel;if(hreflang)m.hreflang=hreflang;return m}).href=href;
function setHead(r,h){
  const url=SITE+pathOf(LANG,h), img=SITE+'/og-image-2612.jpg';
  document.title=r.full; meta('name','description',r.desc);
  link('canonical',null,url); link('alternate','nl',SITE+pathOf('nl',h)); link('alternate','en',SITE+pathOf('en',h)); link('alternate','x-default',SITE+pathOf('nl',h));
  meta('property','og:title',r.full); meta('property','og:description',r.desc); meta('property','og:url',url); meta('property','og:type',(r.c||r.a)?'article':'website');
  meta('property','og:image',r.c?SITE+'/media/'+r.c.thumb+'.webp':r.a?SITE+'/media/'+r.a.img+'.webp':img); meta('property','og:locale',LANG==='en'?'en_GB':'nl_NL'); meta('property','og:site_name','Bram Peulers');
  meta('name','twitter:card','summary_large_image');
  const ld=setTag('script#ld-page',()=>{const sc=document.createElement('script');sc.type='application/ld+json';sc.id='ld-page';return sc});
  const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:SITE+pathOf(LANG,'home')}];
  if(h!=='home') crumbs.push({'@type':'ListItem',position:2,name:r.c?S.titles.portfolio:r.a?S.titles.artikelen:r.title,item:SITE+pathOf(LANG,r.c?'portfolio':r.a?'artikelen':h)});
  if(r.a) crumbs.push({'@type':'ListItem',position:3,name:r.a.title,item:url});
  if(r.c) crumbs.push({'@type':'ListItem',position:3,name:r.c.client+' — '+r.c.title,item:url});
  const g=[{'@type':'WebPage','@id':url,url,name:r.full,description:r.desc,inLanguage:LANG,isPartOf:{'@id':SITE+'/#website'},about:{'@id':SITE+'/#person'}},{'@type':'BreadcrumbList',itemListElement:crumbs}];
  if(r.c) g.push({'@type':'CreativeWork',name:r.c.client+' — '+r.c.title,description:r.desc,url,image:SITE+'/media/'+r.c.thumb+'.webp',creator:{'@id':SITE+'/#person'},inLanguage:LANG,temporalCoverage:r.c.period,keywords:[r.c.role,r.c.cat.split(' ').map(x=>CAT[x]).join(', '),r.c.client].join(', ')});
  if(r.a) g.push({'@type':'Article',headline:r.a.title,description:r.desc,url,mainEntityOfPage:url,image:SITE+'/media/'+r.a.img+'.webp',author:{'@id':SITE+'/#person'},publisher:{'@id':SITE+'/#person'},inLanguage:LANG,articleSection:r.a.cat});
  ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});
}
function setLang(l){
  if(l===LANG) return; LANG=l; S=STR[l];
  ({CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V}=BUNDLE[l]());
  document.documentElement.lang=l;
  document.querySelectorAll('[data-t]').forEach(e=>{ e.textContent=S[e.dataset.t]; });
  document.querySelectorAll('[data-h]').forEach(a=>a.setAttribute('href',hl(a.dataset.h)));
  document.querySelectorAll('[data-l]').forEach(a=>a.classList.toggle('on',a.dataset.l===l));
  document.getElementById('burger').setAttribute('aria-label',S.menu);
  document.getElementById('zoom').setAttribute('aria-label',l==='en'?'Enlarged image':'Vergrote afbeelding');
  if(typeof applyTheme==='function') applyTheme(document.documentElement.dataset.theme);
}
const route=()=>{
  let parts=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean), l='nl';
  if(parts[0]==='en'){ l='en'; parts.shift(); }
  let h='home';
  if(parts[0]==='cases'&&parts[1]) h='case-'+parts[1];
  else if((parts[0]==='artikelen'||parts[0]==='articles')&&parts[1]) h='art-'+parts[1];
  else if(parts[0]){ const k=Object.keys(SEG[l]).find(x=>SEG[l][x]===parts[0])||Object.keys(SEG.nl).find(x=>SEG.nl[x]===parts[0])||Object.keys(SEG.en).find(x=>SEG.en[x]===parts[0]); h=k||({work:'portfolio',personal:'artikelen'}[parts[0]])||'home'; }
  return {l,h};
};
(()=>{ const hs=location.hash.slice(1); if(!hs||hs.length<2) return; let l='nl',h=hs; if(h==='en'||h.startsWith('en-')){l='en';h=h.slice(3)||'home'} if(!/^(home|portfolio|artikelen|about|contact|work|personal|case-[\w-]+|art-[\w-]+)$/.test(h)) return; h={work:'portfolio',personal:'artikelen'}[h]||h; history.replaceState(null,'',pathOf(l,h)); })();
const nav=(url)=>{ if(url!==location.pathname){ history.pushState(null,'',url); go(); } else { document.documentElement.classList.remove('menu-open'); } };
document.querySelectorAll('[data-l]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); nav(pathOf(a.dataset.l,route().h)); }));
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="/"]'); if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return; const u=a.getAttribute('href'); if(u.startsWith('/media/')) return; e.preventDefault(); nav(u); });
addEventListener('popstate',go);


/* ---------- theme ---------- */
let STAR='65,40,255',DARK=false;
function applyTheme(t){ const r=document.documentElement; r.dataset.theme=t; DARK=t==='dark'; STAR=getComputedStyle(r).getPropertyValue('--star').trim()||STAR;
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=DARK?'#0f1114':'#fafafa';
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>{ b.setAttribute('aria-pressed',DARK); b.setAttribute('aria-label',(LANG==='en'?(DARK?'Switch to light mode':'Switch to dark mode'):(DARK?'Lichte modus':'Donkere modus'))); }); }
applyTheme(window.__pick?__pick():(document.documentElement.dataset.theme||'light'));
document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{ const t=DARK?'light':'dark'; try{localStorage.setItem('theme2',JSON.stringify({t,exp:window.__sun?__sun().next:Date.now()+864e5}))}catch(e){} applyTheme(t); }));
setInterval(()=>{ if(window.__pick){ const t=__pick(); if((t==='dark')!==DARK) applyTheme(t); } },60000);

/* ---------- state & helpers ---------- */
const app=document.getElementById('app'),hdr=document.getElementById('hdr'),cur=document.getElementById('cur'),curtain=document.getElementById('curtain');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
try{ if(window.Lenis&&!RM){ lenis=new Lenis({lerp:.1,smoothWheel:true}); } }catch(e){lenis=null}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toTop=()=>{ if(lenis) lenis.scrollTo(0,{immediate:true,force:true}); window.scrollTo(0,0); };

/* back to top */
(()=>{ const b=document.getElementById('btt'); if(!b) return;
  const upd=()=>{ const y=window.scrollY||document.documentElement.scrollTop; b.classList.toggle('on', y>window.innerHeight*.8); };
  window.addEventListener('scroll',upd,{passive:true}); if(lenis) lenis.on('scroll',upd); upd();
  b.addEventListener('click',()=>{ if(lenis) lenis.scrollTo(0,{duration:1.4}); else window.scrollTo({top:0,behavior:RM?'auto':'smooth'}); });
  const lbl=()=>b.setAttribute('aria-label',LANG==='en'?'Back to top':'Terug naar boven'); lbl(); window.addEventListener('popstate',lbl);
})();

let io=null, pars=[], growEl=null, qTimer=null;

/* blog grid: kolommen verschuiven licht bij scrollen */
function bgridPar(){ const cols=[...document.querySelectorAll('.bcol[data-sp]')]; if(!cols.length||RM||innerWidth<=720){cols.forEach(c=>c.style.transform='');return;}
  const g=document.querySelector('.bgrid').getBoundingClientRect(); const y=Math.max(-200,Math.min(g.height,innerHeight-g.top));
  cols.forEach(c=>{ c.style.transform=`translate3d(0,${(-y*parseFloat(c.dataset.sp)).toFixed(1)}px,0)`; }); }
window.addEventListener('scroll',bgridPar,{passive:true}); window.addEventListener('resize',bgridPar);
function initPage(){ setTimeout(bgridPar,0);
  if(io) io.disconnect();
  app.querySelectorAll('.media img').forEach(im=>{ const m=im.closest('.media'); if(im.complete&&im.naturalWidth) m.classList.add('ok'); else { im.addEventListener('load',()=>m.classList.add('ok'),{once:true}); im.addEventListener('error',()=>m.classList.add('ok'),{once:true}); } });
  pars=[...app.querySelectorAll('.par')];
  growEl=document.getElementById('grow');
  quotes(); filters(); form(); clock(); sliders(); hero();
}
function startReveal(){
  if(io) io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  app.querySelectorAll('.rv,.h1,.h2').forEach(el=>io.observe(el));
}
function quotes(){
  clearInterval(qTimer);
  const qt=document.getElementById('qt'); if(!qt) return;
  const qa=document.getElementById('qa'),dots=[...document.querySelectorAll('#qd i')];let i=0;
  const set=(k,anim)=>{ i=(k+QUOTES.length)%QUOTES.length; const go=()=>{qt.textContent='“'+QUOTES[i][0]+'”';qa.innerHTML=`<b>${QUOTES[i][1]}</b>${QUOTES[i][2]}`;dots.forEach((d,j)=>d.classList.toggle('on',j===i));qt.classList.remove('swap')}; if(anim){qt.classList.add('swap');setTimeout(go,350)}else go(); };
  set(0,false);
  document.getElementById('qp').onclick=()=>{set(i-1,true);restart()};
  document.getElementById('qn').onclick=()=>{set(i+1,true);restart()};
  const restart=()=>{clearInterval(qTimer);qTimer=setInterval(()=>set(i+1,true),7000)}; restart();
}
let lbI=0;
function filters(){
  const f=app.querySelector('.filters'); if(!f) return;
  f.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; f.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); const k=b.dataset.f;
    app.querySelectorAll('.pitem').forEach(p=>{ const show=k==='all'||p.dataset.cat.split(' ').includes(k); p.classList.toggle('out',!show); if(show){p.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('in')))} });
    if(lenis) lenis.resize(); });
  const lb=document.getElementById('lb');
  const vis=()=>[...app.querySelectorAll('button.pitem:not(.out)')].map(p=>+p.dataset.i);
  const open=i=>{ lbI=i; const p=PF[i]; const im=document.querySelector('#lbm img'); im.src='/media/'+p[0]+'.webp'; im.alt=p[1]+' — '+p[2];
    document.getElementById('lbc').textContent=p[3].split(' ').map(x=>CAT[x]).join(', '); document.getElementById('lbt').textContent=p[1]+' — '+p[2];
    const isCase=p[4].startsWith('case:'); const l=document.getElementById('lbl');
    document.getElementById('lbd').textContent=isCase?S.lbCase:S.lbArch(p[1]);
    if(isCase){l.href=hl('case-'+p[4].slice(5));l.removeAttribute('target');l.textContent=S.lbRead;l.style.display=''}
    else l.style.display='none';
    lb.classList.add('open'); if(lenis) lenis.stop(); };
  const close=()=>{ lb.classList.remove('open'); if(lenis) lenis.start(); };
  app.querySelectorAll('button.pitem').forEach(p=>p.addEventListener('click',()=>open(+p.dataset.i)));
  const step=d=>{ const v=vis(); const k=v.indexOf(lbI); open(v[(k+d+v.length)%v.length]); };
  document.getElementById('lbx').onclick=close; document.getElementById('lbp').onclick=()=>step(-1); document.getElementById('lbn').onclick=()=>step(1);
  document.getElementById('lbl').addEventListener('click',close);
  lb.addEventListener('click',e=>{ if(e.target===lb) close(); });
  document.onkeydown=e=>{ if(!lb.classList.contains('open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowRight') step(1); if(e.key==='ArrowLeft') step(-1); };
}
let gTimer=null;
function hero(){
  clearTimeout(gTimer); const g=document.getElementById('grow'); if(!g||!g.classList.contains('gcar')) return;
  const sl=[...g.querySelectorAll('.gs')],cap=g.querySelector('#gcap'),gn=document.getElementById('gn'); let i=0;
  const set=k=>{ i=(k+sl.length)%sl.length; sl.forEach((s,j)=>{s.classList.toggle('on',j===i);s.tabIndex=j===i?0:-1}); cap.textContent=HERO[i][2]; gn.textContent=i+1; const nx=sl[(i+1)%sl.length].querySelector('img'); if(nx.loading==='lazy') nx.loading='eager'; };
  const tick=()=>{ clearTimeout(gTimer); if(RM) return; gTimer=setTimeout(()=>{ if(!g.isConnected) return; if(!g.classList.contains('paused')) set(i+1); tick(); },5000); };
  document.getElementById('gp').onclick=()=>{set(i-1);tick()}; document.getElementById('gx').onclick=()=>{set(i+1);tick()};
  g.addEventListener('mouseenter',()=>g.classList.add('paused')); g.addEventListener('mouseleave',()=>{g.classList.remove('paused');tick()});
  let sx=null; g.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true}); g.addEventListener('touchend',e=>{ if(sx===null) return; const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>40){set(i+(dx<0?1:-1));tick()} sx=null; });
  tick();
}
function sliders(){
  app.querySelectorAll('.slider').forEach(sl=>{ const tr=sl.querySelector('.strack'),sn=sl.querySelector('.sn'),slides=[...tr.children];
    const cur=()=>{let b=0,bd=1e9;slides.forEach((s,k)=>{const d=Math.abs(s.offsetLeft-tr.offsetLeft-tr.scrollLeft);if(d<bd){bd=d;b=k}});return b};
    const to=k=>{k=Math.max(0,Math.min(slides.length-1,k));tr.scrollTo({left:slides[k].offsetLeft-tr.offsetLeft,behavior:RM?'auto':'smooth'})};
    sl.querySelector('.sp').onclick=()=>to(cur()-1); sl.querySelector('.sx').onclick=()=>to(cur()+1);
    tr.addEventListener('scroll',()=>{sn.textContent=cur()+1},{passive:true});
    tr.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){e.preventDefault();to(cur()+1)} if(e.key==='ArrowLeft'){e.preventDefault();to(cur()-1)} });
  });
}
const zoom=document.getElementById('zoom');
document.addEventListener('click',e=>{ const im=e.target.closest('img[data-z]'); if(!im) return; zoom.querySelector('img').src=im.src; zoom.querySelector('img').alt=im.alt; zoom.classList.add('open'); zoom.scrollTop=0; if(lenis) lenis.stop(); });
const zclose=()=>{ zoom.classList.remove('open'); if(lenis) lenis.start(); };
zoom.addEventListener('click',zclose); addEventListener('keydown',e=>{ if(e.key==='Escape'&&zoom.classList.contains('open')) zclose(); });
function form(){
  const f=document.getElementById('form'); if(!f) return;
  f.addEventListener('submit',e=>{ e.preventDefault(); const note=document.getElementById('note');
    const n=document.getElementById('f-n').value.trim(),em=document.getElementById('f-e').value.trim(),m=document.getElementById('f-m').value.trim();
    if(!n||!/^\S+@\S+\.\S+$/.test(em)||!m){ note.textContent=S.fErr; return; }
    if(document.getElementById('f-h').value){ note.innerHTML=S.fOk(n.replace(/</g,'&lt;')); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; note.textContent=S.fBusy;
    const subj=document.getElementById('f-s').value;
    fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({naam:n,email:em,onderwerp:subj,bericht:m,taal:LANG,pagina:location.href,_replyto:em,_subject:S.fSubj+' — '+subj,_template:'table',_captcha:'false'})})
     .then(r=>r.ok?r.json():Promise.reject(r.status)).then(d=>{ if(d&&String(d.success)!=='false'){ note.innerHTML=S.fOk(n.replace(/</g,'&lt;')); f.reset(); } else throw 0; })
     .catch(()=>{ note.innerHTML=S.fFail; }).finally(()=>{ btn.disabled=false; }); });
}
function clock(){ const c=document.getElementById('clock'); if(!c) return; const t=()=>{ try{c.textContent=new Intl.DateTimeFormat('nl-NL',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Amsterdam'}).format(new Date())}catch(e){} }; t(); }
setInterval(clock,20000);

/* ---------- router + transitions ---------- */
function resolve(){
  const rt=route(); setLang(rt.l); const h=rt.h;
  if(h.startsWith('case-')){ const AL={'eneco-app':'eneco','eneco-np':'eneco','eneco-retail':'eneco',ockto:'ockto-ds'}; const sl=AL[h.slice(5)]||h.slice(5); const c=CD.find(x=>x.slug===sl); if(c) return {key:'portfolio',h:'case-'+c.slug,c,html:V.case(c),title:c.client+' — '+c.title,full:c.client+': '+c.title+(LANG==='en'?' — UX case study':' — UX-case')+' | Bram Peulers',desc:clip((LANG==='en'?c.client+' case study by freelance product designer Bram Peulers. ':c.client+'-case van freelance product designer Bram Peulers. ')+c.intro)}; }
  if(h.startsWith('art-')){ const a=ARTS.find(x=>x.slug===h.slice(4)); if(a) return {key:'artikelen',h,a,html:V.art(a),title:a.title,full:a.title+' | Bram Peulers',desc:clip(a.summary+' '+a.body)}; }
  const k=V[h]&&h!=='case'&&h!=='art'?h:'home';
  return {key:k,h:k,html:V[k](),title:S.titles[k],full:FULL[LANG][k]||S.titles[k]+' — Bram Peulers',desc:META[LANG][k]};
}
function render(){
  const r=resolve(); app.innerHTML=r.html; fixLinks(app); setHead(r,r.h); window.__route=r.h; document.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('href',pathOf(x.dataset.l,r.h)));
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r.key));
  toTop(); initPage(); if(lenis) lenis.resize();
}
let busy=false;
async function go(){
  document.documentElement.classList.remove('menu-open');
  if(busy) return; busy=true;
  if(!RM){ curtain.classList.add('down'); curtain.classList.remove('up'); curtain.offsetHeight; curtain.classList.remove('down'); await sleep(950); }
  render();
  if(!RM){ await sleep(80); curtain.classList.add('up'); await sleep(350); }
  startReveal(); busy=false;
}
document.getElementById('burger').onclick=()=>document.documentElement.classList.toggle('menu-open');

/* ---------- start ---------- */
render();
requestAnimationFrame(()=>{ curtain.classList.add('up'); setTimeout(startReveal,120); });

/* ---------- cursor ---------- */
let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
document.addEventListener('mouseover',e=>{ const t=e.target.closest('[data-c],a,button,input,textarea,select,img[data-z]'); if(t&&t.matches('img[data-z]')){cur.classList.remove('link');cur.classList.add('view');cur.querySelector('span').textContent=S.zoom;return} cur.querySelector('span').textContent=S.view; cur.classList.remove('link','view'); if(!t) return; cur.classList.add(t.dataset.c==='view'?'view':'link'); });

/* ---------- stars ---------- */
const cv=document.getElementById('stars'),cx2=cv.getContext('2d');let stars=[],W=0,H=0,DPR=Math.min(2,devicePixelRatio||1);
function sizeStars(){ W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx2.setTransform(DPR,0,0,DPR,0,0); stars=Array.from({length:Math.round(W*H/26000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*4+3,a:Math.random()*.5+.5,s:Math.random()*.02+.004,p:Math.random()*6.3,z:Math.random()*.6+.2})); }
sizeStars(); addEventListener('resize',sizeStars);

/* ---------- main loop ---------- */
let lastY=0;
function loop(t){
  if(lenis) lenis.raf(t);
  const y=lenis?lenis.scroll:scrollY;
  hdr.classList.toggle('solid',y>20);
  if(!document.documentElement.classList.contains('menu-open')) hdr.classList.toggle('hide',y>lastY+2&&y>200 ? true : (y<lastY-2?false:hdr.classList.contains('hide')));
  lastY=y;
  cx+=(mx-cx)*.18; cy+=(my-cy)*.18; cur.style.transform=`translate(${cx}px,${cy}px)`;
  if(!RM){
    const vh=innerHeight;
    for(const p of pars){ const r=p.parentElement.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) continue; const k=(r.top+r.height/2-vh/2)/vh; p.style.transform=`translate3d(0,${Math.max(-9,Math.min(9,-k*12)).toFixed(2)}%,0)`; }
    if(growEl){ const r=growEl.getBoundingClientRect(); const k=Math.max(0,Math.min(1,1-(r.top-vh*.15)/(vh*.75))); const gsc=.86+.14*k; growEl.style.transform=`scale(${gsc.toFixed(4)})`; growEl.style.borderRadius=`${(28/gsc).toFixed(1)}px`; const gi=growEl.querySelector('.gstack'); if(gi){ const c=(r.top+r.height/2-vh/2)/vh; gi.style.transform=`translate3d(0,${Math.max(-11,Math.min(11,-c*16)).toFixed(2)}%,0)`; } }
  }
  cx2.clearRect(0,0,W,H); const ox=(mx/W-.5)*10, oy=(my/H-.5)*10;
  for(const s of stars){ s.p+=s.s; if(!RM){ s.y-=s.z*.05; if(s.y<-2) s.y=H+2; } const a=s.a*(.55+.45*Math.sin(s.p)); cx2.fillStyle=`rgba(${STAR},${(a*(DARK?.16:.13)).toFixed(3)})`; const px=s.x+ox*s.z,py=(s.y-y*.03*s.z%H+H)%H+oy*s.z,R=s.r,k=R*.14; cx2.beginPath(); cx2.moveTo(px,py-R); cx2.quadraticCurveTo(px+k,py-k,px+R,py); cx2.quadraticCurveTo(px+k,py+k,px,py+R); cx2.quadraticCurveTo(px-k,py+k,px-R,py); cx2.quadraticCurveTo(px-k,py-k,px,py-R); cx2.fill(); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
