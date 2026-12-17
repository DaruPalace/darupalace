// Server komentar DaruPalace. File website lain tetap dilayani Cloudflare apa adanya;
// file ini hanya menjawab alamat /api/...
// Butuh di Cloudflare: database D1 (binding DB), secret TURNSTILE_SECRET dan ADMIN_KEY.

const KASAR = ['anjing', 'anjg', 'bangsat', 'kontol', 'memek', 'ngentot', 'entot', 'goblok', 'tolol', 'bajingan', 'jancok', 'jancuk', 'kampret', 'asu', 'babi', 'pepek', 'titit', 'lonte', 'pelacur'];
const LINK = /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|id|io|xyz|me|ly|gg|co)\b/i;
const MAX_PER_MENIT = 3;

let siap = false;
async function siapkanTabel(db) {
  if (siap) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS komentar (id INTEGER PRIMARY KEY AUTOINCREMENT, post TEXT NOT NULL, parent INTEGER, nama TEXT NOT NULL, isi TEXT NOT NULL, waktu INTEGER NOT NULL, status TEXT NOT NULL, ip TEXT NOT NULL)'),
    db.prepare('CREATE INDEX IF NOT EXISTS komentar_post ON komentar (post, status, waktu)'),
  ]);
  siap = true;
}

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const salah = (pesan, status = 400) => json({ error: pesan }, status);

async function sha(teks) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(teks));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function kunciBenar(dikirim, asli) {
  if (!asli || !dikirim) return false;
  const a = new TextEncoder().encode(dikirim), b = new TextEncoder().encode(asli);
  let beda = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) beda |= (a[i] ?? 0) ^ b[i];
  return beda === 0;
}

function perluDitahan(teks) {
  const kecil = teks.toLowerCase();
  if (LINK.test(kecil)) return true;
  const kata = kecil.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/);
  return kata.some((k) => KASAR.includes(k));
}

async function cekRobot(token, ip, secret) {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const d = await r.json();
  return d.success === true;
}

const tampil = (r) => ({ id: r.id, parent: r.parent, nama: r.nama, isi: r.isi, waktu: r.waktu });

async function ambil(url, env) {
  const post = url.searchParams.get('post') || '';
  if (!/^[a-z0-9-]{1,80}$/.test(post)) return salah('Postingan tidak dikenal.');
  const { results } = await env.DB.prepare("SELECT id, parent, nama, isi, waktu FROM komentar WHERE post = ? AND status = 'ok' ORDER BY waktu ASC LIMIT 500").bind(post).all();
  return json({ komentar: results.map(tampil) });
}

async function kirim(request, env) {
  if (!env.TURNSTILE_SECRET) return salah('Kolom komentar belum disiapkan.', 503);
  let d;
  try { d = await request.json(); } catch { return salah('Data tidak terbaca.'); }
  const post = String(d.post || ''), nama = String(d.nama || '').trim(), isi = String(d.isi || '').trim();
  const parent = d.parent == null || d.parent === '' ? null : Number(d.parent);
  if (!/^[a-z0-9-]{1,80}$/.test(post)) return salah('Postingan tidak dikenal.');
  if (nama.length < 2 || nama.length > 40) return salah('Nama harus 2 sampai 40 huruf.');
  if (isi.length < 2 || isi.length > 1000) return salah('Komentar harus 2 sampai 1000 huruf.');
  if (parent !== null && !Number.isInteger(parent)) return salah('Komentar yang dibalas tidak ditemukan.');

  const ipAsli = request.headers.get('cf-connecting-ip') || '';
  if (!(await cekRobot(String(d.token || ''), ipAsli, env.TURNSTILE_SECRET))) return salah('Centang "bukan robot" dulu, lalu kirim lagi.', 403);

  const ip = await sha(ipAsli + '|' + env.TURNSTILE_SECRET);
  const sekarang = Date.now();
  const baru = await env.DB.prepare('SELECT COUNT(*) AS n FROM komentar WHERE ip = ? AND waktu > ?').bind(ip, sekarang - 60000).first();
  if (baru.n >= MAX_PER_MENIT) return salah('Terlalu cepat. Tunggu satu menit, lalu kirim lagi.', 429);

  if (parent !== null) {
    const induk = await env.DB.prepare("SELECT id, parent FROM komentar WHERE id = ? AND post = ? AND status = 'ok'").bind(parent, post).first();
    if (!induk) return salah('Komentar yang dibalas tidak ditemukan.');
    if (induk.parent !== null) return salah('Balasan hanya bisa untuk komentar utama.');
  }

  const status = perluDitahan(nama + ' ' + isi) ? 'tahan' : 'ok';
  const r = await env.DB.prepare('INSERT INTO komentar (post, parent, nama, isi, waktu, status, ip) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id').bind(post, parent, nama, isi, sekarang, status, ip).first();
  return json({ status, komentar: tampil({ id: r.id, parent, nama, isi, waktu: sekarang }) }, 201);
}

async function admin(request, url, env) {
  if (!kunciBenar(request.headers.get('x-admin-key') || '', env.ADMIN_KEY || '')) return salah('Kunci admin salah.', 401);
  if (request.method === 'GET') {
    const status = url.searchParams.get('status') === 'tahan' ? 'tahan' : 'ok';
    const { results } = await env.DB.prepare('SELECT id, post, parent, nama, isi, waktu, status FROM komentar WHERE status = ? ORDER BY waktu DESC LIMIT 200').bind(status).all();
    return json({ komentar: results });
  }
  let d;
  try { d = await request.json(); } catch { return salah('Data tidak terbaca.'); }
  const id = Number(d.id);
  if (!Number.isInteger(id)) return salah('Komentar tidak ditemukan.');
  if (d.aksi === 'setujui') await env.DB.prepare("UPDATE komentar SET status = 'ok' WHERE id = ?").bind(id).run();
  else if (d.aksi === 'hapus') await env.DB.prepare('DELETE FROM komentar WHERE id = ? OR parent = ?').bind(id, id).run();
  else return salah('Aksi tidak dikenal.');
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (!env.DB) return salah('Database komentar belum disambungkan.', 503);
    try {
      await siapkanTabel(env.DB);
      if (url.pathname === '/api/komentar') {
        if (request.method === 'GET') return await ambil(url, env);
        if (request.method === 'POST') return await kirim(request, env);
      }
      if (url.pathname === '/api/admin/komentar' && (request.method === 'GET' || request.method === 'POST')) return await admin(request, url, env);
      return salah('Alamat tidak dikenal.', 404);
    } catch (e) {
      console.error(e);
      return salah('Server sedang bermasalah. Coba lagi sebentar lagi.', 500);
    }
  },
};
