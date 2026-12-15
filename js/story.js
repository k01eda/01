// Galerija Koleda – logika za prikaz fotografij
// Fotografije dodajaj v seznam photos, v vrstnem redu prikaza.

(() => {
  const photos = [
    'images/leaves.jpg',
    'images/lantern.jpg',
    'images/cabin.jpg'
  ];

  const image = document.getElementById('galleryImage');
  const nextButton = document.getElementById('nextImage');
  const nextArrow = document.getElementById('nextArrow');
  const previousButton = document.getElementById('previousImage');
  const counter = document.getElementById('counter');

  if (!image || !nextButton || !previousButton || !nextArrow || !counter) {
    console.error('Galerija: v story.html manjkajo potrebni elementi.');
    return;
  }

  if (photos.length === 0) {
    counter.textContent = 'Ni fotografij';
    return;
  }

  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    image.src = photos[currentIndex];
    image.alt = `Fotografija ${currentIndex + 1} od ${photos.length}`;
    counter.textContent = `${currentIndex + 1} / ${photos.length}`;
  }

  function showNext() {
    showPhoto(currentIndex + 1);
  }

  function showPrevious() {
    showPhoto(currentIndex - 1);
  }

  nextButton.addEventListener('click', showNext);
  nextArrow.addEventListener('click', showNext);
  previousButton.addEventListener('click', showPrevious);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      showNext();
    } else if (event.key === 'ArrowLeft') {
      showPrevious();
    } else if (event.key === 'Escape') {
      window.location.href = 'index.html';
    }
  });

  showPhoto(0);
})();
