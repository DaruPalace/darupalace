// DaruPalace: tampilan semua halaman. Isi postingan ada di posts.js, bukan di sini.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var CATS = ['Games', 'Apps', 'Emulators', 'Tutorial'];
  var KONTAK = 'darubagigame@gmail.com'; // sama dengan email di info.html
  // Kunci situs Cloudflare Turnstile (Site Key, boleh terlihat publik). Selama kosong, kolom komentar menampilkan ajakan kirim email.
  // Link komunitas di halaman detail. Isi url-nya, yang kosong tidak ditampilkan. ikon: discord, whatsapp, telegram
  var KOMUNITAS = [
    { nama: 'Server Discord', ikon: 'discord', url: '' },
    { nama: 'Saluran WhatsApp', ikon: 'whatsapp', url: '' },
    { nama: 'Saluran Telegram', ikon: 'telegram', url: '' }
  ];
  var KOM_IKON = { discord: 'M8 9h.01M16 9h.01M6 5c2-1 4-1.5 6-1.5S16 4 18 5c1.5 3 2 6 2 10-1.5 1.5-3 2.5-5 3l-1-2h-4l-1 2c-2-.5-3.5-1.5-5-3 0-4 .5-7 2-10z', whatsapp: 'M4 20l1.5-4A8 8 0 1 1 8 18.5L4 20zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 9z', telegram: 'M21 4 3 11l6 2 2 6 3-4 5 4 2-15zM9 13l9-6', chat: 'M4 5h16v11H8l-4 4z' };
  var TURNSTILE = '0x4AAAAAAG0H_rvb78WxW07P';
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
  var pic = function (p, size) { var l = esc(String(p.judul || '?').charAt(0)); return p.gambar ? '<img src="' + esc(p.gambar) + '" alt="" loading="lazy" width="' + size + '" height="' + size + '" data-l="' + l + '" onerror="this.parentNode.textContent=this.dataset.l">' : l; };
  var tagsOf = function (p) { var t = p.tags && p.tags.length ? p.tags : String(p.genre || '').split(','); return t.map(function (x) { return String(x).trim(); }).filter(Boolean); };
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
      var r = P.filter(function (p) { return (cat === 'Semua' || p.kategori === cat) && (!q || [p.judul, p.kategori, p.genre, p.developer].concat(tagsOf(p)).join(' ').toLowerCase().indexOf(q) > -1); });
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
      var ver = p.versi ? 'v' + String(p.versi).replace(/^v/i, '') : '';
      var facts = [['Versi', ver], ['Ukuran', p.ukuran], ['Android', p.android ? p.android + ' ke atas' : '']].filter(function (r) { return r[1]; });
      var rows = [['Nama aplikasi', p.judul], ['Developer', p.developer], ['Genre', p.genre], ['Arsitektur', p.arsitektur], ['Diperbarui', dfmt(p.tanggal)]].filter(function (r) { return r[1]; });
      var shots = (p.screenshot || []).filter(Boolean);
      var rel = P.filter(function (x) { return x.id !== p.id && x.kategori === p.kategori; }).slice(0, 4);
      var others = P.filter(function (x) { return x.id !== p.id && rel.indexOf(x) < 0; }).sort(function (a, b) { return String(b.tanggal).localeCompare(String(a.tanggal)); }).slice(0, 6);
      var tags = tagsOf(p);
      var noun = tut ? 'tutorial' : p.kategori === 'Games' ? 'game' : 'aplikasi';
      var dl = function (rows) { return rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join(''); };
      var arrow = function (id, d, label) { return '<button class="ib" id="' + id + '" type="button" aria-label="' + label + '">' + svg('<path d="' + d + '"/>') + '</button>'; };
      var banner = p.banner || shots[0] || '';
      var hchips = [['M7 3h10v18H7zM11 18h2', p.android ? 'Android ' + p.android + '+' : ''], ['M4 7h16M4 12h10M4 17h7', ver], ['M4 6h16v5H4zM4 13h16v5H4zM8 8.5h.01M8 15.5h.01', p.ukuran], ['M8 3v4M16 3v4M4 9h16M5 5h14v15H5z', dfmt(p.tanggal)]].filter(function (c) { return c[1]; });
      var info = [['Nama', p.judul], ['Versi', ver], ['Developer', p.developer], ['Genre', p.genre], ['Ukuran', p.ukuran], ['Android', p.android ? p.android + ' ke atas' : ''], ['Arsitektur', p.arsitektur], ['Diperbarui', dfmt(p.tanggal)]].filter(function (r) { return r[1]; });
      var kom = KOMUNITAS.filter(function (k) { return k.url; });
      var hero =
        '<section class="hc">' + (banner ? '<div class="hc-ban"><img src="' + esc(banner) + '" alt="" loading="eager"></div>' : '') +
        '<div class="hc-body"><div class="hc-top"><div class="pic">' + pic(p, 96) + '</div><div><h1>' + esc(p.judul) + '</h1>' +
        '<a class="hc-cat" href="index.html?kategori=' + esc(p.kategori) + '#list">' + esc(p.kategori) + '</a></div></div>' +
        (hchips.length ? '<ul class="hc-chips">' + hchips.map(function (c) { return '<li>' + svg('<path d="' + c[0] + '"/>') + esc(c[1]) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="hc-act"><button type="button" class="hc-btn" id="share">' + svg('<path d="M12 4v11M8 8l4-4 4 4M5 13v6h14v-6"/>') + '<span>Bagikan</span></button></div></div></section>';
      var side =
        '<aside class="side">' +
        (p.download ? '<section class="sbox dlbox"><h2>' + svg('<path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/>') + 'Download</h2>' +
          '<p class="note">' + (play ? 'Tersedia resmi di Google Play, gratis dan aman.' : 'Pastikan ruang kosong di HP minimal dua kali ukuran file.') + '</p>' +
          '<a class="dl" href="' + esc(p.download) + '" rel="nofollow noopener">' + svg('<path d="M12 4v12m-5-5 5 5 5-5M5 20h14"/>') + (play ? 'Buka di Google Play' : 'Download APK') + (p.ukuran ? ' (' + esc(p.ukuran) + ')' : '') + '</a></section>' : '') +
        (tut ? '' : '<section class="sblk"><h2>Informasi</h2><dl class="specs sbox">' + dl(info) + '</dl></section>') +
        (kom.length ? '<section class="sblk"><h2>Komunitas</h2><ul class="kom">' + kom.map(function (k) { return '<li><a href="' + esc(k.url) + '" target="_blank" rel="noopener"><span class="kom-i">' + svg('<path d="' + (KOM_IKON[k.ikon] || KOM_IKON.chat) + '"/>') + '</span><b>' + esc(k.nama) + '</b>' + svg('<path d="m9 6 6 6-6 6"/>') + '</a></li>'; }).join('') + '</ul></section>' : '') +
        '</aside>';
      var main =
        '<div class="main">' +
        '<section class="mblk"><h2>Deskripsi</h2><div class="post-body">' + String(p.deskripsi || '').split(/\n\s*\n/).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
        (p.fitur && p.fitur.length ? '<h3 class="feat-h">' + (tut ? 'Yang dibahas' : 'Fitur') + '</h3><ul class="feat">' + p.fitur.map(function (f) { return '<li>' + svg('<path d="M5 12l5 5 9-10"/>') + esc(f) + '</li>'; }).join('') + '</ul>' : '') + '</section>' +
        (shots.length ? '<section class="mblk shots"><div class="blk-h"><h2>Screenshot</h2>' + (shots.length > 1 ? '<div class="ctl">' + arrow('sprev', 'm15 18-6-6 6-6', 'Screenshot sebelumnya') + arrow('snext', 'm9 18 6-6-6-6', 'Screenshot berikutnya') + '</div>' : '') + '</div>' +
          '<div class="strack" id="strack" tabindex="0" aria-label="Screenshot ' + esc(p.judul) + '">' + shots.map(function (src, i) { return '<a href="' + esc(src) + '" target="_blank" rel="noopener"><img src="' + esc(src) + '" alt="Screenshot ' + (i + 1) + ' ' + esc(p.judul) + '" loading="lazy"></a>'; }).join('') + '</div>' +
          (shots.length > 1 ? '<div class="dots" id="sdots">' + shots.map(function (x, i) { return '<button type="button" aria-label="Screenshot ' + (i + 1) + '"><i></i></button>'; }).join('') + '</div>' : '') + '</section>' : '') +
        (tags.length ? '<section class="mblk"><h2>Tag</h2><div class="tags">' + tags.map(function (t) { return '<a href="index.html?q=' + encodeURIComponent(t) + '#list">' + esc(t) + '</a>'; }).join('') + '</div></section>' : '') +
        (tut || play ? '' : '<section class="mblk"><h2>Cara pasang</h2><ol class="steps"><li>Unduh file APK lewat tombol Download.</li><li>Izinkan "Pasang aplikasi tak dikenal" untuk browser kamu.</li><li>Kalau muncul pesan bentrok, hapus dulu versi lama.</li><li>Buka file dari folder Download, lalu tekan Pasang.</li></ol></section>') +
        '</div>';
      box.innerHTML =
        '<div class="detail">' + hero + side + main + '</div>' +
        (rel.length ? '<section class="blk"><h2>' + (p.kategori === 'Games' ? 'Game' : 'Aplikasi') + ' terkait</h2><div class="grid">' + rel.map(card).join('') + '</div></section>' : '') +
        (others.length ? '<section class="blk"><div class="blk-h"><h2>Lainnya dari DaruPalace</h2><a class="lnk" href="index.html#list">Lihat semua</a></div><div class="grid">' + others.map(card).join('') + '</div></section>' : '') +
        '<section class="blk" id="komentar"><h2>Komentar <span id="cmt-n"></span></h2><div id="cmt"></div></section>';

      // tombol bagikan: menu bagikan HP, atau salin link
      $('#share').onclick = function () {
        var b = this, lbl = $('span', b), url = location.href;
        if (navigator.share) { navigator.share({ title: p.judul, url: url }).catch(function () {}); return; }
        (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { lbl.textContent = 'Link disalin'; }, function () { lbl.textContent = 'Salin dari kolom alamat'; });
        setTimeout(function () { lbl.textContent = 'Bagikan'; }, 2500);
      };

      // komentar tanpa login, disimpan oleh worker.js di database D1
      (function () {
        var box = $('#cmt'), list = [], balas = null, token = '', tsId = null;
        if (!TURNSTILE) { box.innerHTML = '<p class="cmt-off">Kalau link rusak atau ada pertanyaan, kirim email ke <a href="mailto:' + KONTAK + '">' + KONTAK + '</a>.</p>'; return; }
        var waktu = function (t) { return new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
        var satu = function (k) {
          return '<li class="cm" id="k' + k.id + '"><div class="cm-h"><b>' + esc(k.nama) + '</b><time>' + waktu(k.waktu) + '</time></div><p>' + esc(k.isi) + '</p>' +
            (k.parent == null ? '<button type="button" class="cm-r" data-id="' + k.id + '">Balas</button>' : '') + '</li>';
        };
        var gambar = function () {
          var utama = list.filter(function (k) { return k.parent == null; });
          $('#cmt-n').textContent = list.length ? '(' + list.length + ')' : '';
          $('#cmt-list').innerHTML = utama.length ? utama.map(function (k) {
            var anak = list.filter(function (x) { return x.parent === k.id; });
            return satu(k).replace(/<\/li>$/, '') + (anak.length ? '<ul class="cm-sub">' + anak.map(satu).join('') + '</ul>' : '') + '</li>';
          }).join('') : '<li class="cm-empty">Belum ada komentar. Jadilah yang pertama.</li>';
        };
        var nama0 = ''; try { nama0 = localStorage.getItem('dp-nama') || ''; } catch (e) {}
        box.innerHTML =
          '<form class="cm-f" id="cmf" novalidate><div class="cm-to" id="cm-to" hidden></div>' +
          '<label>Nama<input id="cm-nama" maxlength="40" autocomplete="nickname" required value="' + esc(nama0) + '"></label>' +
          '<label>Komentar<textarea id="cm-isi" rows="4" maxlength="1000" required></textarea></label>' +
          '<div id="cm-ts"></div><button class="btn-p" id="cm-kirim">Kirim komentar</button><p class="cm-msg" id="cm-msg" role="status"></p></form>' +
          '<ul class="cm-list" id="cmt-list"><li class="cm-empty">Memuat komentar...</li></ul>';
        var msg = function (t, err) { var m = $('#cm-msg'); m.textContent = t; m.classList.toggle('err', !!err); };
        var setBalas = function (id) {
          balas = id; var to = $('#cm-to');
          if (id == null) { to.hidden = true; to.innerHTML = ''; return; }
          var k = list.filter(function (x) { return x.id === id; })[0];
          to.hidden = false; to.innerHTML = 'Membalas <b>' + esc(k ? k.nama : '') + '</b><button type="button" id="cm-batal">Batal</button>';
          $('#cm-batal').onclick = function () { setBalas(null); };
          $('#cmf').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); $('#cm-isi').focus({ preventScroll: true });
        };
        $('#cmt-list').addEventListener('click', function (e) { var b = e.target.closest('.cm-r'); if (b) setBalas(Number(b.dataset.id)); });
        fetch('/api/komentar?post=' + encodeURIComponent(p.id)).then(function (r) { return r.json(); }).then(function (d) {
          if (d.error) throw 0; list = d.komentar || []; gambar();
        }).catch(function () { $('#cmt-list').innerHTML = '<li class="cm-empty">Komentar belum bisa dimuat. Muat ulang halaman sebentar lagi.</li>'; });
        window.dpTs = function () {
          tsId = turnstile.render('#cm-ts', { sitekey: TURNSTILE, theme: root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', language: 'id',
            callback: function (t) { token = t; }, 'expired-callback': function () { token = ''; } });
        };
        var sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=dpTs'; sc.async = true; document.head.appendChild(sc);
        $('#cmf').addEventListener('submit', function (e) {
          e.preventDefault();
          var nama = $('#cm-nama').value.trim(), isi = $('#cm-isi').value.trim();
          if (nama.length < 2) { msg('Isi nama kamu dulu (minimal 2 huruf).', 1); $('#cm-nama').focus(); return; }
          if (isi.length < 2) { msg('Tulis komentarnya dulu.', 1); $('#cm-isi').focus(); return; }
          if (!token) { msg('Tunggu centang "bukan robot" selesai, lalu kirim lagi.', 1); return; }
          var btn = $('#cm-kirim'); btn.disabled = true; msg('Mengirim...');
          fetch('/api/komentar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ post: p.id, parent: balas, nama: nama, isi: isi, token: token }) })
            .then(function (r) { return r.json(); })
            .then(function (d) {
              if (d.error) { msg(d.error, 1); return; }
              try { localStorage.setItem('dp-nama', nama); } catch (er) {}
              $('#cm-isi').value = ''; setBalas(null);
              if (d.status === 'ok') { list.push(d.komentar); gambar(); msg('Komentar terkirim.'); var el = $('#k' + d.komentar.id); if (el) el.classList.add('new'); }
              else msg('Komentar terkirim, tapi menunggu dicek admin dulu karena berisi link atau kata tertentu.');
            })
            .catch(function () { msg('Gagal mengirim. Cek koneksi internet, lalu coba lagi.', 1); })
            .then(function () { btn.disabled = false; token = ''; if (window.turnstile && tsId != null) turnstile.reset(tsId); });
        });
      })();

      // slider screenshot: geser, panah, titik, tombol panah keyboard
      var st = $('#strack');
      if (st && shots.length > 1) {
        var items = $$('a', st), sd = $$('#sdots button');
        var pos = function (i) { return items[i].offsetLeft - items[0].offsetLeft; };
        var cur = function () { var best = 0; items.forEach(function (it, i) { if (Math.abs(pos(i) - st.scrollLeft) < Math.abs(pos(best) - st.scrollLeft)) best = i; }); return best; };
        var goS = function (i) { i = Math.max(0, Math.min(items.length - 1, i)); st.scrollTo({ left: pos(i), behavior: reduce ? 'auto' : 'smooth' }); };
        var markS = function () { var c = cur(); sd.forEach(function (d, i) { d.setAttribute('aria-current', i === c); }); };
        sd.forEach(function (d, i) { d.onclick = function () { goS(i); }; });
        $('#sprev').onclick = function () { goS(cur() - 1); };
        $('#snext').onclick = function () { goS(cur() + 1); };
        st.addEventListener('scroll', function () { requestAnimationFrame(markS); }, { passive: true });
        st.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); goS(cur() + (e.key === 'ArrowRight' ? 1 : -1)); } });
        markS();
      }
    }
  }
})();
