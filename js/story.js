// Fotografije se prikažejo v zaporedju, kot so navedene tukaj.
// Nove fotografije dodaj na konec seznama.
(() => {
  const photos = [
    'images/leaves.jpg',
    'images/lantern.jpg',
    'images/cabin.jpg'
  ];

  function initGallery() {
    const image = document.getElementById('galleryImage');
    const empty = document.getElementById('emptyMessage');
    const counter = document.getElementById('counter');

    // Preveri, ali HTML vsebuje vse potrebne elemente.
    if (!image || !empty || !counter) {
      console.error('Galerija: v HTML manjkajo elementi galleryImage, emptyMessage ali counter.');
      return;
    }

    let current = 0;
    let available = [];

    function showPhoto(index) {
      if (!available.length) return;
      current = (index + available.length) % available.length;
      image.src = available[current];
      image.alt = `Fotografija ${current + 1}`;
      counter.textContent = `${current + 1} / ${available.length}`;
    }

    function checkPhoto(src) {
      return new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => resolve(src);
        probe.onerror = () => resolve(null);
        probe.src = new URL(src, document.baseURI).href;
      });
    }

    Promise.all(photos.map(checkPhoto)).then(results => {
      available = results.filter(Boolean);

      if (available.length) {
        image.hidden = false;
        empty.hidden = true;
        counter.hidden = false;
        showPhoto(0);

        image.addEventListener('click', () => showPhoto(current + 1));
        document.addEventListener('keydown', event => {
          if (event.key === 'ArrowRight' || event.key === ' ') {
            event.preventDefault();
            showPhoto(current + 1);
          }
          if (event.key === 'ArrowLeft') showPhoto(current - 1);
        });
      } else {
        image.hidden = true;
        counter.hidden = true;
        empty.hidden = false;
        empty.textContent = 'Fotografije trenutno niso na voljo.';
        console.error('Galerija: fotografij ni mogoče najti. Preveri mapo images.');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();
