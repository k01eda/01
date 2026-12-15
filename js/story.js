<!doctype html>
<html lang="sl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#172018">
  <title>Koleda â€“ Galerija</title>
  <link rel="stylesheet" href="story.css">
</head>
<body>
  <main class="gallery" aria-label="Galerija fotografij">
    <a class="close" href="index.html" aria-label="Zapri galerijo in se vrni na domaÄo stran" title="Domov">Ã—</a>

    <button class="gallery-image-button" id="nextImage" type="button"
            aria-label="PrikaÅ¾i naslednjo fotografijo">
      <img id="galleryImage" src="images/leaves.jpg" alt="Fotografija 1 od 3">
      <span class="image-hint">Klikni za naslednjo fotografijo</span>
    </button>

    <div class="gallery-footer">
      <span class="gallery-name">KOLEDA</span>
      <span id="counter" class="counter">1 / 3</span>
    </div>

    <button class="arrow previous" id="previousImage" type="button" aria-label="PrejÅ¡nja fotografija">â€¹</button>
    <button class="arrow next" id="nextArrow" type="button" aria-label="Naslednja fotografija">â€º</button>
  </main>
  <script src="js/story.js"></script>
</body>
</html>
