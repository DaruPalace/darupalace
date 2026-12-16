// DaruPalace: tampilan semua halaman. Isi postingan ada di posts.js, bukan di sini.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var CATS = ['Games', 'Apps', 'Emulators', 'Tutorial'];
  var P = (window.POSTS || (typeof POSTS !== 'undefined' ? POSTS : [])).slice().sort(function (a, b) { return String(b.tanggal).localeCompare(String(a.tanggal)); });
  var params = new URLSearchParams(location.search);
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var root = document.documentElement;
  var link = function (p) { return 'post.html?id=' + encodeURIComponent(p.id); };
  var ICON = {
    Games: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13h.01"/>',
    Apps: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    Emulators: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    Tutorial: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>'
  };
  var svg = function (d) { return '<svg class="ico" viewBox="0 0 24 24">' + d + '</svg>'; };
  var dfmt = function (s) { var p = String(s).split('-').map(Number); return p.length === 3 ? new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };

  // ---------- header & footer (sama di semua halaman) ----------
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="hdr"><div class="wrap">' +
    '<a class="logo" href="index.html"><img src="images/logo.webp" alt="" width="36" height="36" onerror="this.remove()"><span>DARUPALACE</span></a>' +
    '<nav class="nav" id="nav">' + CATS.map(function (c) { return '<a href="index.html?kategori=' + c + '#list"' + (params.get('kategori') === c ? ' class="on"' : '') + '>' + svg(ICON[c]) + c + '</a>'; }).join('') + '</nav>' +
    '<div class="act"><button class="ib" id="theme" type="button" aria-label="Ganti mode gelap atau terang">' + svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>').replace('ico', 'ico moon') + svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>').replace('ico', 'ico sun') + '</button>' +
    '<a class="ib" href="index.html#cari" aria-label="Cari">' + svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>') + '</a>' +
    '<button class="ib menu" id="menu" type="button" aria-label="Menu" aria-expanded="false">' + svg('<path d="M4 7h16M4 12h16M4 17h16"/>') + '</button></div></div></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<footer class="ft"><div class="wrap"><div class="cols">' +
    '<div><a class="logo" href="index.html"><img src="images/logo.webp" alt="" width="36" height="36" loading="lazy" onerror="this.remove()"><span>DARUPALACE</span></a><p>Katalog APK Android pilihan: info versi, ukuran berkas, dan kompatibilitas tertulis sebelum kamu unduh.</p></div>' +
    '<div><h4>Kategori</h4><ul>' + CATS.map(function (c) { return '<li><a href="index.html?kategori=' + c + '#list">' + c + '</a></li>'; }).join('') + '</ul></div>' +
    '<div><h4>Info</h4><ul><li><a href="info.html#about">About</a></li><li><a href="info.html#privacy">Privacy Policy</a></li><li><a href="info.html#dmca">DMCA</a></li><li><a href="info.html#contact">Contact</a></li></ul></div>' +
    '</div><div class="legal"><span>© ' + new Date().getFullYear() + ' darupalace. All rights reserved.</span><span>Dibuat untuk pengguna Android</span></div></div></footer>');
  $('#theme').onclick = function () { var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; root.setAttribute('data-theme', t); try { localStorage.setItem('dp-theme', t); } catch (e) {} };
  $('#menu').onclick = function () { var o = $('#nav').classList.toggle('open'); this.setAttribute('aria-expanded', o); };

  // ---------- potongan tampilan ----------
  var android = function (p) { return p.android ? 'Android ' + p.android + '+' : ''; };
  var chips = function (p) { return [p.versi ? 'v' + String(p.versi).replace(/^v/i, '') : '', p.ukuran, android(p)].filter(Boolean).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); };
  var pic = function (p, size) { return p.gambar ? '<img src="' + esc(p.gambar) + '" alt="" loading="lazy" width="' + size + '" height="' + size + '">' : esc(String(p.judul || '?').charAt(0)); };
  var card = function (p) {
    return '<article class="card" data-href="' + link(p) + '"><a class="ic" href="' + link(p) + '" aria-label="' + esc(p.judul) + '">' + pic(p, 64) + '</a>' +
      '<div><span class="cat">' + esc(p.kategori) + '</span><h3><a href="' + link(p) + '">' + esc(p.judul) + '</a></h3><div class="meta">' + chips(p) + '</div></div>' +
      '<a class="btn" href="' + link(p) + '">Buka</a></article>';
  };
  document.addEventListener('click', function (e) { var c = e.target.closest('.card[data-href]'); if (c && !e.target.closest('a')) location.href = c.getAttribute('data-href'); });

  // ---------- halaman utama ----------
  if ($('#list')) {
    // slider
    var F = P.filter(function (p) { return p.sorotan; });
    if (!F.length) F = P.slice(0, 5);
    var track = $('#track');
    if (F.length) {
      track.innerHTML = F.map(function (p) {
        return '<article class="slide"><div class="bg"' + (p.gambar ? ' style="background-image:url(\'' + esc(p.gambar) + '\')"' : '') + '></div><div class="in">' +
          '<a class="pic" href="' + link(p) + '" tabindex="-1">' + pic(p, 168) + '</a><div><span class="tag">' + esc(p.kategori) + '</span><h3>' + esc(p.judul) + '</h3>' +
          '<div class="chips">' + chips(p) + '</div><a class="btn" href="' + link(p) + '">Buka</a></div></div></article>';
      }).join('');
      $('#sorotan').hidden = false;
      var n = F.length, timer, idx = function () { return Math.round(track.scrollLeft / track.clientWidth); };
      $('#dots').innerHTML = F.map(function (p, i) { return '<button type="button" aria-label="Slide ' + (i + 1) + '"><i></i></button>'; }).join('');
      var dots = $$('#dots button'), mark = function () { dots.forEach(function (d, i) { d.setAttribute('aria-current', i === idx()); }); };
      var go = function (i) { i = (i + n) % n; track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); };
      var auto = function () { clearInterval(timer); if (!reduce && n > 1) timer = setInterval(function () { if (!document.hidden) go(idx() + 1); }, 5500); };
      dots.forEach(function (d, i) { d.onclick = function () { go(i); auto(); }; });
      $('#prev').onclick = function () { go(idx() - 1); auto(); };
      $('#next').onclick = function () { go(idx() + 1); auto(); };
      track.addEventListener('scroll', function () { requestAnimationFrame(mark); }, { passive: true });
      track.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); } });
      track.addEventListener('pointerenter', function () { clearInterval(timer); });
      track.addEventListener('pointerleave', auto);
      mark(); auto();
    }

    // daftar + filter + cari
    var cat = CATS.indexOf(params.get('kategori')) > -1 ? params.get('kategori') : 'Semua', q = (params.get('q') || '').toLowerCase(), shown = 12;
    var count = function (c) { return c === 'Semua' ? P.length : P.filter(function (p) { return p.kategori === c; }).length; };
    $('#q').value = params.get('q') || '';
    $('#tabs').innerHTML = ['Semua'].concat(CATS).map(function (c) { return '<button class="chip" type="button" data-cat="' + c + '">' + c + ' <b>' + count(c) + '</b></button>'; }).join('');
    var render = function () {
      var r = P.filter(function (p) { return (cat === 'Semua' || p.kategori === cat) && (!q || [p.judul, p.kategori, p.genre, p.developer].join(' ').toLowerCase().indexOf(q) > -1); });
      $('#grid').innerHTML = r.length ? r.slice(0, shown).map(card).join('') : '<p class="empty">Belum ada yang cocok dengan "' + esc(q) + '". Coba kata yang lebih pendek, atau pilih kategori Semua.</p>';
      $('#more').hidden = r.length <= shown;
      $('#ltitle').textContent = q ? 'Hasil pencarian' : cat === 'Semua' ? 'Terbaru' : cat;
      $('#lsub').textContent = q ? r.length + ' hasil untuk "' + q + '"' : 'Daftar APK';
      $$('#tabs .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === cat); });
    };
    $('#tabs').onclick = function (e) { var b = e.target.closest('[data-cat]'); if (b) { cat = b.getAttribute('data-cat'); shown = 12; render(); } };
    $('#more').onclick = function () { shown += 12; render(); };
    $('#q').addEventListener('input', function () { q = this.value.trim().toLowerCase(); shown = 12; render(); });
    $('#sform').addEventListener('submit', function (e) { e.preventDefault(); $('#list').scrollIntoView(); });
    render();

    // populer
    $('#pop').innerHTML = P.slice().sort(function (a, b) { return (b.unduhan || 0) - (a.unduhan || 0); }).slice(0, 6).map(function (p) {
      return '<li><a href="' + link(p) + '"><span class="ic">' + pic(p, 52) + '</span><b>' + esc(p.judul) + '</b></a></li>';
    }).join('');

    // kategori
    $('#cats').innerHTML = CATS.map(function (c) { return '<a href="index.html?kategori=' + c + '#list"><span class="ci">' + svg(ICON[c]) + '</span><b>' + c + '</b><small>' + count(c) + ' postingan</small></a>'; }).join('');
  }

  // ---------- halaman detail ----------
  if ($('#post')) {
    var p = P.filter(function (x) { return x.id === params.get('id'); })[0];
    var box = $('#post');
    if (!p) {
      box.innerHTML = '<p class="empty">Postingan ini tidak ditemukan. Mungkin link-nya salah atau postingannya sudah dihapus. <a class="lnk" href="index.html">Kembali ke beranda</a></p>';
    } else {
      document.title = p.judul + ' | darupalace';
      var tut = p.kategori === 'Tutorial', play = /play\.google\.com/.test(p.download || '');
      var rows = [['Nama aplikasi', p.judul], ['Versi terbaru', p.versi ? 'v' + String(p.versi).replace(/^v/i, '') : ''], ['Developer', p.developer], ['Genre', p.genre], ['Ukuran', p.ukuran], ['Butuh Android', p.android ? p.android + ' ke atas' : ''], ['Arsitektur', p.arsitektur], ['Diperbarui', dfmt(p.tanggal)]].filter(function (r) { return r[1]; });
      var rel = P.filter(function (x) { return x.kategori === p.kategori && x.id !== p.id; }).slice(0, 4);
      box.innerHTML =
        '<header class="ph"><div class="pic">' + pic(p, 120) + '</div><div><h1>' + esc(p.judul) + '</h1><div class="chips"><a href="index.html?kategori=' + esc(p.kategori) + '#list">' + esc(p.kategori) + '</a></div>' +
        (p.tanggal ? '<div class="date">Diperbarui ' + dfmt(p.tanggal) + '</div>' : '') + '</div></header>' +
        '<div class="post-body">' + String(p.deskripsi || '').split(/\n\s*\n/).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
        (tut ? '' : '<div class="info">' + rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>') +
        (p.fitur && p.fitur.length ? '<h2 class="sub">' + (tut ? 'Yang dibahas' : 'Fitur') + '</h2><ul class="feat">' + p.fitur.map(function (f) { return '<li>' + svg('<path d="M5 12l5 5 9-10"/>') + esc(f) + '</li>'; }).join('') + '</ul>' : '') +
        (p.download ? '<a class="dl" href="' + esc(p.download) + '" rel="nofollow noopener">' + svg('<path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/>') + (play ? 'Buka di Google Play' : 'Download APK') + (p.ukuran ? ' (' + esc(p.ukuran) + ')' : '') + '</a><p class="note">Pastikan ruang kosong di HP minimal dua kali ukuran file.</p>' : '') +
        (tut || play ? '' : '<h2 class="sub">Cara pasang</h2><ol class="steps"><li>Unduh file APK lewat tombol di atas.</li><li>Izinkan "Pasang aplikasi tak dikenal" untuk browser kamu.</li><li>Kalau muncul pesan bentrok, hapus dulu versi lama.</li><li>Buka file dari folder Download, lalu tekan Pasang.</li></ol>') +
        (rel.length ? '<section class="related"><h2>Postingan terkait</h2><div class="grid">' + rel.map(card).join('') + '</div></section>' : '');
    }
  }
})();
