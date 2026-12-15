<!doctype html>
<html lang="sl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#626b40">
  <title>Koleda â€“ Zgodbe</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <style>
    body{background:#f7f8f3}
    .story-shell{width:min(100% - 32px,1000px);margin:0 auto;padding:24px 0 100px}
    .story-top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:24px}
    .story-back{display:inline-flex;align-items:center;gap:9px;padding:11px 17px;border-radius:999px;background:#e8eadf;color:#424a2b;text-decoration:none;font-weight:700}
    .story-heading{margin:0;color:#303626;font:800 clamp(30px,5vw,48px)/1.1 Manrope,sans-serif;letter-spacing:-1.5px}
    .story-subtitle{margin:8px 0 0;color:#77796e}
    .story-gallery{display:grid;gap:22px}
    .story-item{overflow:hidden;border-radius:22px;background:#fff;box-shadow:0 5px 20px rgba(28,30,22,.09)}
    .story-item img{display:block;width:100%;max-height:620px;aspect-ratio:16/10;object-fit:cover;background:#e7e9df}
    .story-caption{padding:16px 20px 19px}
    .story-date{margin:0;color:#626b40;font-weight:700;font-size:14px}
    .story-empty{padding:35px 24px;border:1px dashed #c9cdbb;border-radius:18px;color:#77796e;text-align:center;line-height:1.6}
    @media(max-width:600px){.story-shell{width:min(100% - 24px,1000px);padding-top:14px}.story-top{margin-bottom:20px}.story-item{border-radius:16px}.story-item img{aspect-ratio:4/3}.story-caption{padding:13px 15px}}
  </style>
</head>
<body>
  <main class="story-shell">
    <header class="story-top">
      <div>
        <h1 class="story-heading">Zgodbe</h1>
        <p class="story-subtitle">Podobe dni â€“ od danes nazaj.</p>
      </div>
      <a class="story-back" href="index.html" aria-label="Nazaj na domaÄo stran">
        <span aria-hidden="true">â†</span> Domov
      </a>
    </header>
    <section id="storyGallery" class="story-gallery" aria-live="polite"></section>
  </main>
  <script src="js/story.js"></script>
</body>
</html>
