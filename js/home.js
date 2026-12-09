const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);
const contentSets = [
  { moon:'Upadajoča luna', moonText:'Čas za umiritev, čiščenje in zaključevanje.', tips:['Zaključi projekte.','Očisti dom in misli.','Spusti, kar ne rabiš več.'], holiday:'Barbara', holidayLead:'Dan luči in varstva pred strelo.', holidayText:'Barbara varuje dom, prinaša svetlobo v zimo in spominja na moč narave.', nature:'Rastline v zimi', natureText:'Rastline se umirjajo, drevesa odvržejo zadnje liste. V zemlji se nabira moč za novo pomlad.' },
  { moon:'Lunin počitek', moonText:'Čas za počasnejši ritem in opazovanje.', tips:['Vzemi si čas zase.','Uredi misli in prostor.','Opazuj spremembe v naravi.'], holiday:'Zimski spomin', holidayLead:'Dan tišine in domačega ognja.', holidayText:'Zimski dnevi vabijo k pripovedovanju zgodb, druženju in ohranjanju spomina.', nature:'Zimski gozd', natureText:'Narava varčuje z močmi. Živali iščejo zavetje, semena in korenine počivajo.' },
  { moon:'Čas notranje rasti', moonText:'Obdobje načrtovanja in nežne priprave.', tips:['Zapiši nove zamisli.','Pripravi prostor za spremembe.','Ohrani miren ritem.'], holiday:'Drobni običaji', holidayLead:'Svetloba v najdaljših nočeh.', holidayText:'Majhni domači običaji povezujejo ljudi z letnim časom in skupnostjo.', nature:'Sledi zime', natureText:'Slana, led in kratki dnevi oblikujejo pokrajino. Življenje se nadaljuje tudi v mirovanju.' }
];
const imageFiles = ['images/berries.jpg','images/cabin.jpg','images/lantern.jpg','images/leaves.jpg'];
let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;

function keyOf(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function offsetForKey(key) { const [y,m,d] = key.split('-').map(Number); return Math.round((new Date(y,m-1,d)-calendarStart)/86400000); }
function dateAtOffset(offset) { const date = new Date(calendarStart); date.setDate(calendarStart.getDate()+offset); return date; }
function formatChip(date) { return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`; }

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);
  const set = contentSets[((offset % contentSets.length) + contentSets.length) % contentSets.length];
  const section = document.createElement('section');
  section.className = 'day-section'; section.id = `day-${key}`; section.dataset.date = key; section.dataset.offset = offset;
  section.innerHTML = `
    <article class="day-hero"><img src="${imageFiles[0]}" alt="Zimske jagode, prekrite s slano"><div class="hero-copy"><p class="hero-kicker">${weekdayNames[date.getDay()]}</p><h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1><div class="hero-underline"></div></div></article>
    <article class="content-card"><img class="card-image" src="${imageFiles[1]}" alt="Zimska koča v zasneženem gozdu"><div class="card-copy"><div class="card-heading"><span class="symbol">☾</span><h2>${set.moon}</h2></div><p>${set.moonText}</p><ul class="tips">${set.tips.map(item => `<li>${item}</li>`).join('')}</ul><div class="card-actions"><button class="action" aria-label="Všeč mi je">♡</button><button class="action" aria-label="Komentiraj">⌕</button><button class="action" aria-label="Shrani">♧</button><button class="action" aria-label="Deli">↗</button></div></div></article>
    <article class="content-card image-right"><img class="card-image" src="${imageFiles[2]}" alt="Prižgana sveča v zimski laterni"><div class="card-copy"><div class="card-heading"><span class="symbol">▣</span><div><p class="eyebrow">Praznik</p><h2>${set.holiday}</h2></div></div><p class="lead">${set.holidayLead}</p><p>${set.holidayText}</p><button class="read-more">Preberi več&nbsp; →</button></div></article>
    <article class="content-card"><img class="card-image" src="${imageFiles[3]}" alt="Z listjem in slano prekrita veja"><div class="card-copy"><div class="card-heading"><span class="symbol">❧</span><div><p class="eyebrow">V naravi</p><h2>${set.nature}</h2></div></div><p>${set.natureText}</p><div class="card-actions"><button class="action" aria-label="Všeč mi je">♡</button><button class="action" aria-label="Komentiraj">⌕</button><button class="action" aria-label="Deli">➤</button><button class="action" aria-label="Shrani">♧</button></div></div></article>`;
  loadedDays.set(key, section);
  return section;
}
function appendDays(start, count) {
  for (let i=start; i<start+count; i++) { const key=keyOf(dateAtOffset(i)); if (!loadedDays.has(key)) stream.appendChild(makeDay(i)); }
}
function updateChipSelection(key) {
  const changed = selectedChipKey !== key; selectedChipKey = key;
  dateNav.querySelectorAll('.date-chip').forEach(chip => {
    const active = chip.dataset.date === key;
    chip.classList.toggle('active', active); chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  if (changed) {
    const chip = dateNav.querySelector(`.date-chip[data-date="${key}"]`);
    if (chip) { const navRect=dateNav.getBoundingClientRect(), chipRect=chip.getBoundingClientRect(); const target=dateNav.scrollLeft+(chipRect.left-navRect.left)-(dateNav.clientWidth-chipRect.width)/2; dateNav.scrollTo({left:Math.max(0,target),behavior:'smooth'}); }
  }
}
function goToDate(key) {
  const offset = offsetForKey(key); if (!Number.isFinite(offset) || offset<0) return;
  let maxLoaded=-1; for (const section of loadedDays.values()) maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if (offset>maxLoaded) { appendDays(maxLoaded+1,offset-maxLoaded); observeSections(); }
  const section=loadedDays.get(key); if (!section) return;
  updateChipSelection(key);
  if (!document.getElementById('homePage').classList.contains('active')) showPageRef('home');
  const header=document.querySelector('.topbar'), headerHeight=header ? header.getBoundingClientRect().height : 0;
  window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-headerHeight-12),behavior:'smooth'});
}
function createDateChip(date) {
  const key=keyOf(date), parts=formatChip(date).split('|'), button=document.createElement('button');
  button.type='button'; button.className='date-chip'+(key===selectedChipKey?' active':''); button.dataset.date=key;
  button.setAttribute('aria-pressed',key===selectedChipKey?'true':'false'); button.innerHTML=`<strong>${parts[0]}</strong><span>${parts[1]}</span>`; return button;
}
function renderDateNav(today) {
  dateNav.innerHTML=''; firstNavDate=new Date(today); firstNavDate.setDate(firstNavDate.getDate()+1+initialFutureDays);
  for (let date=new Date(firstNavDate); date>=calendarStart; date.setDate(date.getDate()-1)) dateNav.appendChild(createDateChip(new Date(date)));
  const tomorrow=new Date(today); tomorrow.setDate(tomorrow.getDate()+1);
  const chip=dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`); if(chip) dateNav.scrollLeft=chip.offsetLeft-dateNav.offsetLeft;
}
function prependFutureDates() {
  const oldWidth=dateNav.scrollWidth, fragment=document.createDocumentFragment(), batchStart=new Date(firstNavDate); batchStart.setDate(batchStart.getDate()+futureBatchSize);
  for(let i=0;i<futureBatchSize;i++){const date=new Date(batchStart);date.setDate(batchStart.getDate()-i);fragment.appendChild(createDateChip(date));}
  firstNavDate=new Date(batchStart); dateNav.insertBefore(fragment,dateNav.firstChild); dateNav.scrollLeft+=dateNav.scrollWidth-oldWidth;
}
let sectionObserver;
function observeSections(){ if(!sectionObserver)return; document.querySelectorAll('.day-section').forEach(section=>{if(!section.dataset.observed){sectionObserver.observe(section);section.dataset.observed='1';}}); }
function updateActiveDateFromScroll(){
  if(!document.getElementById('homePage').classList.contains('active'))return;
  const sections=[...document.querySelectorAll('.day-section')]; if(!sections.length)return;
  const header=document.querySelector('.topbar'), anchor=(header?.getBoundingClientRect().bottom ?? 0)+24; let current=sections[0];
  for(const section of sections){const rect=section.getBoundingClientRect();if(rect.top<=anchor&&rect.bottom>anchor){current=section;break;}if(rect.top<=anchor)current=section;else if(rect.top>anchor)break;}
  updateChipSelection(current.dataset.date);
}
export function openHomeToday(){
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  showPageRef('home');
  const today=new Date();today.setHours(0,0,0,0); const key=keyOf(today), offset=offsetForKey(key); if(offset<0)return;
  let maxLoaded=-1;for(const section of loadedDays.values())maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if(offset>maxLoaded){appendDays(maxLoaded+1,offset-maxLoaded);observeSections();}
  const section=loadedDays.get(key);if(!section)return;updateChipSelection(key);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const header=document.querySelector('.topbar'),height=header?header.getBoundingClientRect().height:0;window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-height-10),behavior:'auto'});updateChipSelection(key);}));
}

export function initHome({showPage}) {
  stream=document.getElementById('dayStream'); dateNav=document.getElementById('dateNav');
  if(!stream||!dateNav)return;
  showPageRef=showPage; loadedDays=new Map(); loading=false;
  const today=new Date();today.setHours(0,0,0,0); selectedChipKey=keyOf(today);
  const todayOffset=offsetForKey(selectedChipKey); appendDays(0,Math.max(15,todayOffset+8)); renderDateNav(today);
  let suppressDateClick=false;
  dateNav.addEventListener('click',event=>{if(suppressDateClick){suppressDateClick=false;event.preventDefault();return;}const chip=event.target.closest('.date-chip');if(!chip||!dateNav.contains(chip))return;event.preventDefault();goToDate(chip.dataset.date);});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  sectionObserver=new IntersectionObserver(updateActiveDateFromScroll,{root:null,rootMargin:'-125px 0px -65% 0px',threshold:[0,.1,.25,.5]}); observeSections();
  let activeScrollTick=false;window.addEventListener('scroll',()=>{if(activeScrollTick)return;activeScrollTick=true;requestAnimationFrame(()=>{activeScrollTick=false;updateActiveDateFromScroll();});},{passive:true});
  const sentinel=document.getElementById('loadingSentinel');
  if(sentinel){const loadObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!loading){loading=true;const max=Math.max(...[...loadedDays.values()].map(s=>Number(s.dataset.offset)));appendDays(max+1,7);observeSections();loading=false;}},{rootMargin:'1000px'});loadObserver.observe(sentinel);}
  let extendingDates=false;dateNav.addEventListener('scroll',()=>{if(extendingDates)return;if(dateNav.scrollLeft<220){extendingDates=true;prependFutureDates();extendingDates=false;}});
  let dragStartX=0,dragStartScroll=0,dragging=false,dragCandidate=false;
  dateNav.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;dragCandidate=true;dragging=false;dragStartX=event.clientX;dragStartScroll=dateNav.scrollLeft;});
  window.addEventListener('pointermove',event=>{if(!dragCandidate)return;const distance=event.clientX-dragStartX;if(!dragging&&Math.abs(distance)>5){dragging=true;dateNav.classList.add('is-dragging');}if(dragging)dateNav.scrollLeft=dragStartScroll-distance;});
  function stopDrag(){if(dragging)suppressDateClick=true;dragCandidate=false;dragging=false;dateNav.classList.remove('is-dragging');}
  window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag);
  dateNav.addEventListener('wheel',event=>{if(dateNav.scrollWidth<=dateNav.clientWidth)return;if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();dateNav.scrollLeft+=event.deltaY;}},{passive:false});
  window.addEventListener('load',openHomeToday,{once:true});
  requestAnimationFrame(()=>requestAnimationFrame(openHomeToday));
}
