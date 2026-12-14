const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);
// SLIKA IN STRAN ZGODBE ZA POSAMEZEN DATUM
// Fotografiji shrani v mapo images z natanko takima imenoma.
const dateContent = {
  '2026-12-10': { image: 'images/leaves.jpg', story: 'js/story/story10122026.html' },
  '2026-12-11': { image: 'images/lantern.jpg', story: 'js/story/story11122026.html' },
  '2026-12-12': { image: 'images/cabin.jpg', story: 'js/story/story12122026.html' }
};

// Vsak dan dobi svoj datumski box. Nove datume dodaj v dateContent.
const posts = [
{ id: 'date', type: 'date' },
  { id: 'proverb-20261209', type: 'proverb', date: '2026-12-09', text: 'Če volkovi tulijo in se približujejo hišam, prihaja mraz.', source: '- latvijski' },
  { id: 'proverb-20261210', type: 'proverb', date: '2026-12-10', text: 'Rdeče nebo ob sončnem zahodu napoveduje veter in sneg.', source: '- madžarski' },
  { id: 'proverb-20261211', type: 'proverb', date: '2026-12-11', text: 'Kdor drugemu jamo koplje, sam vanjo pade.', source: '- slovenski pregovor' },
  {
    id: 'moon-20261210',
    type: 'moon',
    date: '2026-12-10',
    image: 'images/luna.jpg',
    title: 'LUNA V STRELCU',
    good: 'Dober dan za: načrtovanje, finance, poslovne odločitve in dolgoročne projekte.',
    bad: 'Manj primeren za: nepremišljene nakupe, tveganja in prenagljene začetke.',
    plants: 'Ugodno: korenovke, gomoljnice, čebula, česen in nega zemlje.',
  },
  {
    id: 'moon-20261211',
    type: 'moon',
    date: '2026-12-11',
    image: 'images/luna.jpg',
    title: 'LUNA V STRELCU',
    good: 'Dober dan za: dokončevanje nalog, dokumente, odgovorno delo in postavljanje ciljev.',
    bad: 'Manj primeren za: odlašanje, površnost, zapravljanje in hladne odnose.',
    plants: 'Ugodno: korenovke, čebulnice, rahljanje zemlje in urejanje gredic.',
  },
    {
    id: 'moon-20261212',
    type: 'moon',
    date: '2026-12-12',
    image: 'images/luna.jpg',
    title: 'LUNA V STRELCU',
    good: 'Dober dan za: dopoldne za delo in načrtovanje, zvečer za druženje, ideje in skupne projekte.',
    bad: 'Manj primeren za: togost, vsiljevanje mnenj in nepremišljene spremembe.',
    plants: 'Ugodno: korenovke, priprava zemlje in shranjevanje pridelka.',
  },
    {
    id: 'moon-20261213',
    type: 'moon',
    date: '2026-12-13',
    image: 'images/luna.jpg',
    title: 'LUNA V STRELCU',
    good: 'Dober dan za: prijateljstva, skupinsko delo, prostovoljstvo, tehnologijo in nove ideje.',
    bad: 'Manj primeren za: rutino, posesivnost, omejevanje svobode in zapiranje pred novostmi.',
    plants: 'Ugodno: cvetlice, cvetne čebulice, sivka, brokoli in cvetača.',
  },
  { id: 'proverb-20261212', type: 'proverb', date: '2026-12-12', text: 'Grudna mraz in sneg, žita dosti prek in prek.', source: '- slovenski' },
  { id: 'proverb-20261213', type: 'proverb', date: '2026-12-13', text: 'Kakršni so dnevi od Lucije do božiča, taki bodo meseci prihodnjega leta.', source: '- slovenski' },
  { id: 'proverb-20261214', type: 'proverb', date: '2026-12-14', text: 'Kadar v adventu jug hladi, drugo leto dosti sadja rodi.', source: '- slovenski' },
  { id: 'proverb-20261215', type: 'proverb', date: '2026-12-15', text: 'Grom in blisk o zimskih kvatrih, huda zima bo pri vratih.', source: '- slovenski' },
  { id: 'proverb-20261216', type: 'proverb', date: '2026-12-16', text: 'Tančica svete Albíne prekrije doline – napoveduje slano in zmrzal.', source: '- slovaški' },
  { id: 'proverb-20261217', type: 'proverb', date: '2026-12-17', text: 'Zima rada z repom bije, če dolgo sonce sije.', source: '- slovenski' },
  { id: 'proverb-20261218', type: 'proverb', date: '2026-12-18', text: 'Ako se zmrzlina grudna ne otaja, še prosinca hujši mraz postaja.', source: '- slovenski' },
  { id: 'proverb-20261219', type: 'proverb', date: '2026-12-19', text: 'Mrzel december in veliko snega obetata rodovitno leto.', source: '- poljski' },
  { id: 'proverb-20261220', type: 'proverb', date: '2026-12-20', text: 'Če je na Makarejev dan lepo vreme, bo ves januar hladen.', source: '- poljski' },
  { id: 'proverb-20261221', type: 'proverb', date: '2026-12-21', text: 'O Tomažu vetra suho petje, suha pomlad, sušno poletje.', source: '- slovenski' },
  { id: 'proverb-20261222', type: 'proverb', date: '2026-12-22', text: 'Kakršno je vreme na Hanko do večera, takšna bo zima do pomladi.', source: '- ukrajinski' },
  { id: 'proverb-20261223', type: 'proverb', date: '2026-12-23', text: 'Veliko dežja pred božičem, po sv. Janezu ne bo kruha.', source: '- nemški' },
  { id: 'proverb-20261224', type: 'proverb', date: '2026-12-24', text: 'Če na sveti večer voda kaplja s strehe, se bo zima še dolgo vlekla.', source: '- poljski' },
  { id: 'proverb-20261225', type: 'proverb', date: '2026-12-25', text: 'Zelen božič, bela velika noč.', source: '- slovenski' },
  { id: 'proverb-20261226', type: 'proverb', date: '2026-12-26', text: 'Če Štefana burja prinese, vinogradniku pridelek odnese.', source: '- slovenski' },
  {
    id: 'tradition-20261214',
    type: 'tradition',
    date: '2026-12-14',
    image: 'images/berries.jpg',
    title: 'Drugi dan Lucijinega opazovanja',
    text: 'Po enem od ljudskih verovanj naj bi vreme tega dne napovedovalo vreme v februarju prihodnjega leta.'
  },
  {
    id: 'moon-20261214',
    type: 'moon',
    date: '2026-12-14',
    image: 'images/luna.jpg',
    title: 'LUNA V STRELCU',
    good: 'Dober dan za: prijateljstva, skupinsko delo, prostovoljstvo, tehnologijo in nove ideje.',
    bad: 'Manj primeren za: rutino, posesivnost, omejevanje svobode in zapiranje pred novostmi.',
    plants: 'Ugodno: cvetlice, cvetne čebulice, sivka, brokoli in cvetača.'
  }
];

let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;

function keyOf(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function offsetForKey(key) { const [y,m,d] = key.split('-').map(Number); return Math.round((new Date(y,m-1,d)-calendarStart)/86400000); }
function dateAtOffset(offset) { const date = new Date(calendarStart); date.setDate(calendarStart.getDate()+offset); return date; }
function formatChip(date) { return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`; }

function renderPost(post, date) {
  if (post.type === 'proverb') {
    if (post.date !== keyOf(date)) return '';
    return `
      <article class="date-post proverb-post" style="background:#fff; color:#222; margin-top:0;">
        <div class="proverb-inner">
          <p class="proverb-text" style="font-weight:400;">${post.text}</p>
          <p class="proverb-source" style="font-weight:400;">${post.source}</p>
        </div>
      </article>`;
  }

  if (post.type === 'tradition') {
    if (post.date !== keyOf(date)) return '';
    return `
      <article class="date-post proverb-post tradition-post" style="background:#fff; color:#222; margin-top:0; display:flex; flex-direction:row; align-items:stretch; overflow:hidden; padding:0;">
        <div class="tradition-image" style="position:relative; width:34%; flex:0 0 34%; min-height:190px; align-self:stretch; overflow:hidden; background:#f7f7f4;">
          <img src="${post.image}" alt="" style="position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:cover; object-position:center;">
        </div>
        <div class="proverb-inner" style="flex:1; display:flex; flex-direction:column; justify-content:center; padding:24px 28px;">
          <h2 style="margin:0 0 10px; font-size:clamp(17px, 1.8vw, 22px);">${post.title}</h2>
          <p class="proverb-text" style="margin:0; font-weight:400;">${post.text}</p>
        </div>
      </article>
      <style>
        @media (max-width:600px) {
          .tradition-post .tradition-image { width:36% !important; flex-basis:36% !important; }
          .tradition-post .proverb-inner { padding:18px !important; }
        }
      </style>`;
  }

  if (post.type === 'moon') {
    if (post.date !== keyOf(date)) return '';

    return `
      <article class="date-post moon-post" style="display:flex; flex-direction:row; padding:0; overflow:hidden; background:#fff; color:#222; min-height:260px; margin-top:0;">
        <div style="width:50%; flex:0 0 50%; overflow:hidden;">
          <img src="${post.image}" alt="Luna" style="display:block; width:100%; height:100%; min-height:260px; object-fit:cover;">
        </div>
        <div style="width:50%; box-sizing:border-box; padding:26px 30px; display:flex; flex-direction:column; justify-content:center; gap:18px;">
          <h2 style="margin:0 0 4px; font-size:clamp(18px, 2vw, 25px); letter-spacing:1px;">${post.title}</h2>
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <span style="font-size:23px; flex-shrink:0;">😊</span>
            <p style="margin:0; font-size:clamp(14px, 1.5vw, 18px); line-height:1.5;">${post.good}</p>
          </div>
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <span style="font-size:23px; flex-shrink:0;">😞</span>
            <p style="margin:0; font-size:clamp(14px, 1.5vw, 18px); line-height:1.5;">${post.bad}</p>
          </div>
          <div style="display:flex; align-items:flex-start; gap:12px;">
            <span style="font-size:23px; flex-shrink:0;">🌱</span>
            <p style="margin:0; font-size:clamp(14px, 1.5vw, 18px); line-height:1.5;">${post.plants}</p>
          </div>
        </div>
      </article>
      <style>
        @media (max-width:600px) {
          .moon-post { flex-direction:column !important; }
          .moon-post > div { width:100% !important; flex-basis:auto !important; }
          .moon-post img { height:190px !important; min-height:190px !important; }
          .moon-post > div:last-child { padding:22px !important; }
        }
      </style>`;
  }

  if (post.type === 'date') {
    const key = keyOf(date);
    const content = dateContent[key] || {};
    const background = content.image
      ? `background-image: linear-gradient(90deg, rgba(15,20,13,.58), rgba(15,20,13,.12)), url('${content.image}')`
      : 'background-image: linear-gradient(120deg, #66704b, #9a9b78)';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const storyPage = 'js/story.js';

    return `
      <article class="date-post" style="${background}">
        <div class="date-post-copy">
          <p class="date-weekday">${weekdayNames[date.getDay()]}</p>
          <h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1>
        </div>
        <a class="story-play" href="${storyPage}" aria-label="Odpri zgodbo za ${key}" title="Odpri zgodbo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.8v12.4L19 12 9 5.8Z" fill="currentColor"/></svg>
        </a>
      </article>`;
  }

  return '';
}

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);
  const section = document.createElement('section');
  section.className = 'day-section';
  section.id = `day-${key}`;
  section.dataset.date = key;
  section.dataset.offset = offset;

  const order = { date: 0, proverb: 1, tradition: 2, moon: 3 };
  section.innerHTML = [...posts]
    .sort((a, b) => (order[a.type] ?? 99) - (order[b.type] ?? 99))
    .map(post => renderPost(post, date)).join('');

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
