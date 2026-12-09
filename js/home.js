const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);

// ------------------------------------------------------------
// OBJAVE
// Vsaka objava je samostojen blok.
// Za novo objavo kopiraj celoten objekt znotraj posts: [...]
// in spremeni njegove podatke.
//
// Polja:
// id, category, showCategory, icon, title, lead, text,
// bullets, image, imageAlt, imageSide, readMore
// ------------------------------------------------------------

const contentSets = [
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        showCategory: false,
        icon: '☾',
        title: 'Upadajoča luna',
        text: 'Čas za umiritev, čiščenje in zaključevanje.',
        bullets: [
          'Zaključi projekte.',
          'Očisti dom in misli.',
          'Spusti, kar ne rabiš več.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Barbara',
        lead: 'Dan luči in varstva pred strelo.',
        text: 'Barbara varuje dom, prinaša svetlobo v zimo in spominja na moč narave.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        imageSide: 'right',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Rastline v zimi',
        text: 'Rastline se umirjajo, drevesa odvržejo zadnje liste. V zemlji se nabira moč za novo pomlad.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  },
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        showCategory: false,
        icon: '☾',
        title: 'Lunin počitek',
        text: 'Čas za počasnejši ritem in opazovanje.',
        bullets: [
          'Vzemi si čas zase.',
          'Uredi misli in prostor.',
          'Opazuj spremembe v naravi.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Zimski spomin',
        lead: 'Dan tišine in domačega ognja.',
        text: 'Zimski dnevi vabijo k pripovedovanju zgodb, druženju in ohranjanju spomina.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        imageSide: 'right',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Zimski gozd',
        text: 'Narava varčuje z močmi. Živali iščejo zavetje, semena in korenine počivajo.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  },
  {
    posts: [
      {
        id: 'luna',
        category: 'Luna',
        showCategory: false,
        icon: '☾',
        title: 'Čas notranje rasti',
        text: 'Obdobje načrtovanja in nežne priprave.',
        bullets: [
          'Zapiši nove zamisli.',
          'Pripravi prostor za spremembe.',
          'Ohrani miren ritem.'
        ],
        image: 'images/cabin.jpg',
        imageAlt: 'Zimska koča v zasneženem gozdu'
      },
      {
        id: 'praznik',
        category: 'Praznik',
        icon: '▣',
        title: 'Drobni običaji',
        lead: 'Svetloba v najdaljših nočeh.',
        text: 'Majhni domači običaji povezujejo ljudi z letnim časom in skupnostjo.',
        image: 'images/lantern.jpg',
        imageAlt: 'Prižgana sveča v zimski laterni',
        imageSide: 'right',
        readMore: true
      },
      {
        id: 'narava',
        category: 'V naravi',
        icon: '❧',
        title: 'Sledi zime',
        text: 'Slana, led in kratki dnevi oblikujejo pokrajino. Življenje se nadaljuje tudi v mirovanju.',
        image: 'images/leaves.jpg',
        imageAlt: 'Z listjem in slano prekrita veja'
      }
    ]
  }
];

const imageFiles = ['images/berries.jpg','images/cabin.jpg','images/lantern.jpg','images/leaves.jpg'];

let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;


// ------------------------------------------------------------
// ODZIVI IN DELJENJE
// Odzivi se za zdaj shranjujejo lokalno v brskalniku.
// Skupno štetje med obiskovalci zahteva poznejšo povezavo
// s Supabase.
// ------------------------------------------------------------

const reactionStorageKey = 'koleda-post-reactions-v1';

function readPostReactions() {
  try {
    return JSON.parse(localStorage.getItem(reactionStorageKey) || '{}') || {};
  } catch {
    return {};
  }
}

function renderPostActions(postKey) {
  const selected = readPostReactions()[postKey] || '';

  const reactions = [
    { value: 'heart', symbol: '♥', label: 'Srce' },
    { value: 'diamond', symbol: '♦', label: 'Karo' },
    { value: 'club', symbol: '♣', label: 'Križ' }
  ];

  return `
    <div class="card-actions" aria-label="Odzivi in deljenje">
      ${reactions.map(reaction => `
        <button type="button"
          class="action reaction-button${selected === reaction.value ? ' is-selected' : ''}"
          data-reaction="${reaction.value}"
          aria-label="${reaction.label}"
          aria-pressed="${selected === reaction.value ? 'true' : 'false'}"
          title="${reaction.label}">${reaction.symbol}</button>
      `).join('')}

      <button type="button"
        class="action share-button"
        data-share-post="${postKey}"
        aria-label="Deli povezavo do objave"
        title="Deli povezavo"
        style="margin-left:auto">↗</button>

      <span class="share-feedback" aria-live="polite"></span>
    </div>`;
}


// ------------------------------------------------------------
// PRIKAZ POSAMEZNE OBJAVE
// ------------------------------------------------------------

function renderPost(post, dateKey) {
  const postKey = `${dateKey}-${post.id}`;

  const category = post.category && post.showCategory !== false
    ? `<p class="eyebrow">${post.category}</p>`
    : '';

  const title = category
    ? `<div class="card-heading"><span class="symbol">${post.icon || ''}</span><div>${category}<h2>${post.title || ''}</h2></div></div>`
    : `<div class="card-heading"><span class="symbol">${post.icon || ''}</span><h2>${post.title || ''}</h2></div>`;

  const lead = post.lead
    ? `<p class="lead">${post.lead}</p>`
    : '';

  const bullets = post.bullets && post.bullets.length
    ? `<ul class="tips">${post.bullets.map(item => `<li>${item}</li>`).join('')}</ul>`
    : '';

  const readMore = post.readMore
    ? '<button class="read-more">Preberi več&nbsp; →</button>'
    : '';

  const image = `<img class="card-image" src="${post.image}" alt="${post.imageAlt || ''}">`;
  const layout = post.imageSide === 'right' ? ' image-right' : '';

  return `
    <article class="content-card${layout}" id="objava-${postKey}" data-post-key="${postKey}">
      ${image}
      <div class="card-copy">
        ${title}
        ${lead}
        ${post.text ? `<p>${post.text}</p>` : ''}
        ${bullets}
        ${readMore}
        ${renderPostActions(postKey)}
      </div>
    </article>`;
}


// ------------------------------------------------------------
// DELOVANJE GUMBOV
// ------------------------------------------------------------

function handlePostActions(event) {
  const reactionButton = event.target.closest('.reaction-button');

  if (reactionButton) {
    const card = reactionButton.closest('[data-post-key]');
    if (!card) return;

    const reactions = readPostReactions();
    const postKey = card.dataset.postKey;
    const value = reactionButton.dataset.reaction;

    if (reactions[postKey] === value) {
      delete reactions[postKey];
    } else {
      reactions[postKey] = value;
    }

    try {
      localStorage.setItem(reactionStorageKey, JSON.stringify(reactions));
    } catch {
      // Če lokalno shranjevanje ni na voljo, se odziv prikaže do osvežitve.
    }

    card.querySelectorAll('.reaction-button').forEach(button => {
      const active = reactions[postKey] === button.dataset.reaction;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    return;
  }

  const shareButton = event.target.closest('.share-button');
  if (!shareButton) return;

  const postKey = shareButton.dataset.sharePost;
  const card = document.getElementById(`objava-${postKey}`);
  if (!card) return;

  const url = new URL(window.location.href);
  url.hash = `objava-${postKey}`;

  const shareData = {
    title: card.querySelector('h2')?.textContent || 'Koleda',
    text: card.querySelector('.card-copy > p')?.textContent || 'Objava na Koledi',
    url: url.toString()
  };

  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareData.url).then(() => {
      const feedback = card.querySelector('.share-feedback');
      if (feedback) feedback.textContent = 'Povezava kopirana';
    }).catch(() => window.prompt('Kopiraj povezavo do objave:', shareData.url));
  } else {
    window.prompt('Kopiraj povezavo do objave:', shareData.url);
  }
}


// ------------------------------------------------------------
// ODPIRANJE OBJAVE IZ POVEZAVE
// ------------------------------------------------------------

function openSharedPostFromHash() {
  const match = window.location.hash.match(/^#objava-(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)$/i);
  if (!match || !loadedDays) return false;

  const dateKey = match[1];
  const offset = offsetForKey(dateKey);
  if (!Number.isFinite(offset) || offset < 0) return false;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const target = document.getElementById(`objava-${dateKey}-${match[2]}`);
  if (!target) return false;

  if (!document.getElementById('homePage').classList.contains('active')) {
    showPageRef('home');
  }

  updateChipSelection(dateKey);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const header = document.querySelector('.topbar');
    const headerHeight = header ? header.getBoundingClientRect().height : 0;

    window.scrollTo({
      top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 12),
      behavior: 'auto'
    });
  }));

  return true;
}


// ------------------------------------------------------------
// DATUMI IN NAVIGACIJA
// Spodnji del je ohranjen iz izvirne datoteke.
// ------------------------------------------------------------

function keyOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}

function offsetForKey(key) {
  const [y,m,d] = key.split('-').map(Number);
  return Math.round((new Date(y,m-1,d)-calendarStart)/86400000);
}

function dateAtOffset(offset) {
  const date = new Date(calendarStart);
  date.setDate(calendarStart.getDate()+offset);
  return date;
}

function formatChip(date) {
  return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`;
}

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);
  const set = contentSets[((offset % contentSets.length) + contentSets.length) % contentSets.length];

  const section = document.createElement('section');
  section.className = 'day-section';
  section.id = `day-${key}`;
  section.dataset.date = key;
  section.dataset.offset = offset;

  section.innerHTML = `
    <article class="day-hero">
      <img src="${imageFiles[0]}" alt="Zimske jagode, prekrite s slano">
      <div class="hero-copy">
        <p class="hero-kicker">${weekdayNames[date.getDay()]}</p>
        <h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1>
        <div class="hero-underline"></div>
      </div>
    </article>
    ${set.posts.map(post => renderPost(post, key)).join('')}
  `;

  loadedDays.set(key, section);
  return section;
}

function appendDays(start, count) {
  for (let i=start; i<start+count; i++) {
    const key = keyOf(dateAtOffset(i));
    if (!loadedDays.has(key)) stream.appendChild(makeDay(i));
  }
}

function updateChipSelection(key) {
  const changed = selectedChipKey !== key;
  selectedChipKey = key;

  dateNav.querySelectorAll('.date-chip').forEach(chip => {
    const active = chip.dataset.date === key;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  if (changed) {
    const chip = dateNav.querySelector(`.date-chip[data-date="${key}"]`);

    if (chip) {
      const navRect = dateNav.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const target = dateNav.scrollLeft + (chipRect.left - navRect.left) - (dateNav.clientWidth - chipRect.width) / 2;

      dateNav.scrollTo({
        left: Math.max(0, target),
        behavior: 'smooth'
      });
    }
  }
}

function goToDate(key) {
  const offset = offsetForKey(key);
  if (!Number.isFinite(offset) || offset < 0) return;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const section = loadedDays.get(key);
  if (!section) return;

  updateChipSelection(key);

  if (!document.getElementById('homePage').classList.contains('active')) {
    showPageRef('home');
  }

  const header = document.querySelector('.topbar');
  const headerHeight = header ? header.getBoundingClientRect().height : 0;

  window.scrollTo({
    top: Math.max(0, window.scrollY + section.getBoundingClientRect().top - headerHeight - 12),
    behavior: 'smooth'
  });
}

function createDateChip(date) {
  const key = keyOf(date);
  const parts = formatChip(date).split('|');
  const button = document.createElement('button');

  button.type = 'button';
  button.className = 'date-chip' + (key === selectedChipKey ? ' active' : '');
  button.dataset.date = key;
  button.setAttribute('aria-pressed', key === selectedChipKey ? 'true' : 'false');
  button.innerHTML = `<strong>${parts[0]}</strong><span>${parts[1]}</span>`;

  return button;
}

function renderDateNav(today) {
  dateNav.innerHTML = '';
  firstNavDate = new Date(today);
  firstNavDate.setDate(firstNavDate.getDate() + 1 + initialFutureDays);

  for (let date = new Date(firstNavDate); date >= calendarStart; date.setDate(date.getDate() - 1)) {
    dateNav.appendChild(createDateChip(new Date(date)));
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const chip = dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`);
  if (chip) dateNav.scrollLeft = chip.offsetLeft - dateNav.offsetLeft;
}

function prependFutureDates() {
  const oldWidth = dateNav.scrollWidth;
  const fragment = document.createDocumentFragment();
  const batchStart = new Date(firstNavDate);
  batchStart.setDate(batchStart.getDate() + futureBatchSize);

  for (let i=0; i<futureBatchSize; i++) {
    const date = new Date(batchStart);
    date.setDate(batchStart.getDate() - i);
    fragment.appendChild(createDateChip(date));
  }

  firstNavDate = new Date(batchStart);
  dateNav.insertBefore(fragment, dateNav.firstChild);
  dateNav.scrollLeft += dateNav.scrollWidth - oldWidth;
}

let sectionObserver;

function observeSections() {
  if (!sectionObserver) return;

  document.querySelectorAll('.day-section').forEach(section => {
    if (!section.dataset.observed) {
      sectionObserver.observe(section);
      section.dataset.observed = '1';
    }
  });
}

function updateActiveDateFromScroll() {
  if (!document.getElementById('homePage').classList.contains('active')) return;

  const sections = [...document.querySelectorAll('.day-section')];
  if (!sections.length) return;

  const header = document.querySelector('.topbar');
  const anchor = (header?.getBoundingClientRect().bottom ?? 0) + 24;
  let current = sections[0];

  for (const section of sections) {
    const rect = section.getBoundingClientRect();

    if (rect.top <= anchor && rect.bottom > anchor) {
      current = section;
      break;
    }

    if (rect.top <= anchor) current = section;
    else if (rect.top > anchor) break;
  }

  updateChipSelection(current.dataset.date);
}

export function openHomeToday() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  showPageRef('home');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const key = keyOf(today);
  const offset = offsetForKey(key);
  if (offset < 0) return;

  let maxLoaded = -1;

  for (const section of loadedDays.values()) {
    maxLoaded = Math.max(maxLoaded, Number(section.dataset.offset));
  }

  if (offset > maxLoaded) {
    appendDays(maxLoaded + 1, offset - maxLoaded);
    observeSections();
  }

  const section = loadedDays.get(key);
  if (!section) return;

  updateChipSelection(key);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    const header = document.querySelector('.topbar');
    const height = header ? header.getBoundingClientRect().height : 0;

    window.scrollTo({
      top: Math.max(0, window.scrollY + section.getBoundingClientRect().top - height - 10),
      behavior: 'auto'
    });

    updateChipSelection(key);
  }));
}

export function initHome({showPage}) {
  stream = document.getElementById('dayStream');
  dateNav = document.getElementById('dateNav');

  if (!stream || !dateNav) return;

  showPageRef = showPage;
  loadedDays = new Map();
  loading = false;

  stream.addEventListener('click', handlePostActions);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  selectedChipKey = keyOf(today);

  const todayOffset = offsetForKey(selectedChipKey);
  appendDays(0, Math.max(15, todayOffset + 8));
  renderDateNav(today);

  let suppressDateClick = false;

  dateNav.addEventListener('click', event => {
    if (suppressDateClick) {
      suppressDateClick = false;
      event.preventDefault();
      return;
    }

    const chip = event.target.closest('.date-chip');
    if (!chip || !dateNav.contains(chip)) return;

    event.preventDefault();
    goToDate(chip.dataset.date);
  });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  sectionObserver = new IntersectionObserver(updateActiveDateFromScroll, {
    root: null,
    rootMargin: '-125px 0px -65% 0px',
    threshold: [0,.1,.25,.5]
  });

  observeSections();

  let activeScrollTick = false;

  window.addEventListener('scroll', () => {
    if (activeScrollTick) return;

    activeScrollTick = true;

    requestAnimationFrame(() => {
      activeScrollTick = false;
      updateActiveDateFromScroll();
    });
  }, {passive: true});

  const sentinel = document.getElementById('loadingSentinel');

  if (sentinel) {
    const loadObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !loading) {
        loading = true;

        const max = Math.max(...[...loadedDays.values()].map(s => Number(s.dataset.offset)));

        appendDays(max + 1, 7);
        observeSections();

        loading = false;
      }
    }, {rootMargin: '1000px'});

    loadObserver.observe(sentinel);
  }

  let extendingDates = false;

  dateNav.addEventListener('scroll', () => {
    if (extendingDates) return;

    if (dateNav.scrollLeft < 220) {
      extendingDates = true;
      prependFutureDates();
      extendingDates = false;
    }
  });

  let dragStartX = 0;
  let dragStartScroll = 0;
  let dragging = false;
  let dragCandidate = false;

  dateNav.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    dragCandidate = true;
    dragging = false;
    dragStartX = event.clientX;
    dragStartScroll = dateNav.scrollLeft;
  });

  window.addEventListener('pointermove', event => {
    if (!dragCandidate) return;

    const distance = event.clientX - dragStartX;

    if (!dragging && Math.abs(distance) > 5) {
      dragging = true;
      dateNav.classList.add('is-dragging');
    }

    if (dragging) dateNav.scrollLeft = dragStartScroll - distance;
  });

  function stopDrag() {
    if (dragging) suppressDateClick = true;

    dragCandidate = false;
    dragging = false;
    dateNav.classList.remove('is-dragging');
  }

  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  dateNav.addEventListener('wheel', event => {
    if (dateNav.scrollWidth <= dateNav.clientWidth) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      dateNav.scrollLeft += event.deltaY;
    }
  }, {passive: false});

  window.addEventListener('load', () => {
    if (!openSharedPostFromHash()) openHomeToday();
  }, {once: true});

  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!openSharedPostFromHash()) openHomeToday();
  }));
}
