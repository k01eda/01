// Fotografije se prikažejo v zaporedju, kot so navedene tukaj.
// Nove objavljene fotografije dodaj na konec seznama.
const photos = [
  'images/leaves.jpg',
  'images/lantern.jpg',
  'images/cabin.jpg'
];

const image = document.getElementById('galleryImage');
const empty = document.getElementById('emptyMessage');
const counter = document.getElementById('counter');
let current = 0;
let available = [];

function showPhoto(index) {
  if (!available.length) return;
  current = (index + available.length) % available.length;
  image.src = available[current];
  image.alt = `Fotografija ${current + 1}`;
  counter.textContent = `${current + 1} / ${available.length}`;
}
async function checkPhoto(src) {
  return new Promise(resolve => {
    const probe = new Image();
    probe.onload = () => resolve(src);
    probe.onerror = () => resolve(null);
    probe.src = src;
  });
}
const results = await Promise.all(photos.map(checkPhoto));
available = results.filter(Boolean);

if (available.length) {
  image.hidden = false;
  counter.hidden = false;
  showPhoto(0);
  image.addEventListener('click', () => showPhoto(current + 1));
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === ' ') showPhoto(current + 1);
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
  });
} else {
  empty.hidden = false;
}
