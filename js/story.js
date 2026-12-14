<!doctype html>
<html lang="sl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#17251d">
  <title>Koleda â€” galerija</title>
  <style>
    * { box-sizing: border-box; }
    html, body { min-height: 100%; margin: 0; }
    body {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 28px 18px; background: #17251d; color: #fff;
      font-family: "DM Sans", Arial, sans-serif;
    }
    .gallery { width: min(100%, 1100px); text-align: center; }
    .gallery-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:18px; }
    .gallery-title { margin:0; font-size:clamp(20px, 3vw, 28px); font-weight:500; letter-spacing:.02em; }
    .close {
      width:44px; height:44px; display:grid; place-items:center; border:1px solid #ffffff55;
      border-radius:50%; color:#fff; text-decoration:none; font-size:30px; line-height:1;
      transition:background .2s ease;
    }
    .close:hover { background:#ffffff22; }
    .photo-frame {
      position:relative; width:100%; height:min(72vh, 760px); min-height:280px;
      display:flex; align-items:center; justify-content:center; overflow:hidden;
      background:#101812; border-radius:12px;
    }
    #galleryImage {
      display:block; max-width:100%; max-height:100%; width:auto; height:auto;
      object-fit:contain; cursor:pointer; user-select:none;
    }
    .photo-frame:focus-within { outline:2px solid #b5c9a7; }
    .hint { margin:16px 0 8px; color:#d5dfd3; font-size:14px; }
    #counter { color:#fff; font-size:14px; letter-spacing:.08em; }
    #emptyMessage { display:none; padding:40px 12px; color:#f1d7c8; }
    @media (max-width:600px) {
      body { padding:18px 12px; }
      .photo-frame { height:70vh; min-height:240px; border-radius:8px; }
    }
  </style>
</head>
<body>
  <main class="gallery" aria-label="Galerija fotografij">
    <div class="gallery-top">
      <h1 class="gallery-title">Koledina galerija</h1>
      <a class="close" href="./index.html" aria-label="Zapri galerijo in se vrni na domov" title="Zapri">Ã—</a>
    </div>
    <div class="photo-frame">
      <img id="galleryImage" src="" alt="Fotografija 1" hidden>
      <p id="emptyMessage">Fotografij trenutno ni mogoÄe naloÅ¾iti.</p>
    </div>
    <p class="hint">Pritisni na fotografijo za naslednjo sliko</p>
    <div id="counter" aria-live="polite" hidden></div>
  </main>
  <script type="module" src="./js/story.js"></script>
</body>
</html>
