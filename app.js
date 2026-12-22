/* bantu.id – alur Customer & Helper (tanpa login). Data disimpan di localStorage browser. */
const $ = s => document.querySelector(s), KEY = 'bantu_store_v1';
const makeCapAvatar = (bg, cap, brim, shirt, collar, skin, shade) =>
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="64" height="64" fill="${bg}"/>
    <path d="M12 64 C12 52.5 20.5 47 32 47 C43.5 47 52 52.5 52 64 Z" fill="${shirt}"/>
    <path d="M25 48 L32 56 L39 48 Z" fill="${collar}"/>
    <rect x="27" y="40" width="10" height="10" rx="4" fill="${shade}"/>
    <circle cx="19.5" cy="31.5" r="3.5" fill="${shade}"/>
    <circle cx="44.5" cy="31.5" r="3.5" fill="${shade}"/>
    <rect x="20" y="18" width="24" height="25" rx="12" fill="${skin}"/>
    <path d="M20 26 C20 24 21 22 22 22 V28 C21 28 20 27 20 26 Z M44 26 C44 24 43 22 42 22 V28 C43 28 44 27 44 26 Z" fill="#4A2F21"/>
    <path d="M24.2 27.8 Q27 26.2 29.6 27.8 M34.4 27.8 Q37 26.2 39.8 27.8" fill="none" stroke="#4A2F21" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="27" cy="31.5" r="1.8" fill="#2D1E17"/>
    <circle cx="37" cy="31.5" r="1.8" fill="#2D1E17"/>
    <path d="M28.5 36.8 Q32 39.8 35.5 36.8" fill="none" stroke="#8C4A32" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M18.5 24 C18.5 15.8 24.5 10.5 32 10.5 C39.5 10.5 45.5 15.8 45.5 24 Z" fill="${cap}"/>
    <path d="M17.5 23.5 Q32 20 46.5 23.5 L48 26 Q32 23.5 16 26 Z" fill="${brim}"/>
    <circle cx="32" cy="10.2" r="2" fill="${brim}"/>
  </svg>`;

const HELPERS = [
  {
    n:'Rafi Pratama', r:4.9, d:'0,4 km', j:212,
    svg: makeCapAvatar('#FDE8D7', '#D9622B', '#B94D1E', '#EA6D33', '#B94D1E', '#F0B98D', '#DE9F72')
  },
  {
    n:'Salsa Nur', r:4.8, d:'0,9 km', j:148,
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" fill="#EFEAFE"/>
      <path d="M10 64 C10 50.5 19.5 42 32 42 C44.5 42 54 50.5 54 64 Z" fill="#8C74BD"/>
      <ellipse cx="32" cy="29.5" rx="16.5" ry="18.5" fill="#9C86C9"/>
      <ellipse cx="32" cy="43.5" rx="12" ry="3.2" fill="#7B62AE" opacity="0.35"/>
      <ellipse cx="32" cy="30.5" rx="11.2" ry="12.5" fill="#F4C7A3"/>
      <path d="M20.8 27 C20.8 14.5 43.2 14.5 43.2 27 Q32 21.5 20.8 27 Z" fill="#7B62AE"/>
      <ellipse cx="25.5" cy="34.2" rx="2.1" ry="1.1" fill="#E89E91" opacity="0.55"/>
      <ellipse cx="38.5" cy="34.2" rx="2.1" ry="1.1" fill="#E89E91" opacity="0.55"/>
      <path d="M24.6 27.2 Q27.1 25.8 29.6 27.2 M34.4 27.2 Q36.9 25.8 39.4 27.2" fill="none" stroke="#4A2F21" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="27.2" cy="30.8" r="1.7" fill="#2D1E17"/>
      <circle cx="36.8" cy="30.8" r="1.7" fill="#2D1E17"/>
      <path d="M28.8 36.4 Q32 39.2 35.2 36.4" fill="none" stroke="#9C5644" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M17 46 C22 50 42 50 47 46" fill="none" stroke="#7B62AE" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
    </svg>`
  },
  {
    n:'Bima Wijaya', r:4.7, d:'1,3 km', j:97,
    svg: makeCapAvatar('#E3F0FB', '#3E6E9E', '#2D547C', '#487AAF', '#2D547C', '#E8AE82', '#D49669')
  },
  {
    n:'Nadia Putri', r:4.9, d:'1,8 km', j:176,
    svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="64" height="64" fill="#E4F5EC"/>
      <path d="M15.5 30 C15.5 19.5 22.7 12.5 32 12.5 C41.3 12.5 48.5 19.5 48.5 30 V42 C48.5 45.5 45.7 48 42 48 H22 C18.3 48 15.5 45.5 15.5 42 Z" fill="#3E3028"/>
      <path d="M13 64 C13 53 21 47 32 47 C43 47 51 53 51 64 Z" fill="#4A9E6F"/>
      <path d="M26 48 Q32 54.5 38 48" fill="none" stroke="#2F6D4A" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="27.5" y="40" width="9" height="10" rx="4" fill="#E2AC84"/>
      <ellipse cx="32" cy="30.5" rx="11.5" ry="12.5" fill="#F3C4A0"/>
      <path d="M19.5 29 C19.5 18 25 13.5 32 13.5 C39 13.5 44.5 18 44.5 29 Q38.5 22 32 21.5 Q25.5 22 19.5 29 Z" fill="#3E3028"/>
      <ellipse cx="25.5" cy="34.2" rx="2.1" ry="1.1" fill="#E89E91" opacity="0.55"/>
      <ellipse cx="38.5" cy="34.2" rx="2.1" ry="1.1" fill="#E89E91" opacity="0.55"/>
      <path d="M24.6 27.2 Q27.1 25.8 29.6 27.2 M34.4 27.2 Q36.9 25.8 39.4 27.2" fill="none" stroke="#3E3028" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="27.2" cy="30.8" r="1.7" fill="#241914"/>
      <circle cx="36.8" cy="30.8" r="1.7" fill="#241914"/>
      <path d="M28.8 36.2 Q32 39 35.2 36.2" fill="none" stroke="#9C5644" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`
  }
];
const CATS = [
  ['bi-box-seam','Antar barang','Tolong antarkan paket ke ','#EA580C','#FFF7ED'],
  ['bi-bag-heart','Titip belanja','Tolong belikan ','#059669','#ECFDF5'],
  ['bi-stars','Bersih-bersih','Bantu bersih-bersih ','#0284C7','#F0F9FF'],
  ['bi-tools','Perbaikan ringan','Butuh bantuan memperbaiki ','#DC2626','#FEF2F2'],
  ['bi-camera','Fotografi','Butuh fotografer untuk ','#7C3AED','#F5F3FF'],
  ['bi-laptop','Tugas & IT','Butuh bantuan mengerjakan ','#2563EB','#EFF6FF']
];
const DEMO_JOBS = ['Tolong antarkan berkas ke kantor pos','Titip belanja bulanan di minimarket','Bantu rakit lemari plastik di kos'];
const REPLY = ['Siap, noted!','Oke, aku kabari ya kalau sudah dekat.','Boleh, nanti kita sesuaikan.','Sip, ditunggu ya!'];

function load() { try { return JSON.parse(localStorage[KEY]); } catch (e) {
  return {orders:[], notifs:[], prof:{customer:'Kamu', helper:'Helper Bantu'}, demo:true}; } }
let S = load();
let ui = {role: localStorage.bantu_role || 'customer', page:'home', oid:null, draft:{loc:'',desc:''}, found:null, skip:[], stars:5, nego:null};

const now = () => Date.now(), hm = t => new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');
const find = id => S.orders.find(o => o.id === id);
const other = r => r === 'customer' ? 'helper' : 'customer';
const mine = () => S.orders.filter(o => ui.role === 'customer' ? o.bot !== 'customer' : o.mineH);
const save = () => { localStorage[KEY] = JSON.stringify(S); render(); };
const notify = (role, text) => S.notifs.unshift({role, text, t: now(), read:false});
const say = (o, from, text) => o.msgs.push({from, text, t: now()});
const unread = () => S.notifs.filter(n => n.role === ui.role && !n.read).length;
const ST = {open:'Menunggu helper', chat:'Negosiasi', ongoing:'Berjalan', done:'Selesai', rated:'Selesai'};

/* ---------- Aksi ---------- */
function setRole(r) { ui.role = r; localStorage.bantu_role = r; goHome(); }
function goHome() { ui.page = 'home'; ui.oid = null; ui.found = null; ui.nego = null; render(); }
function go(p) { ui.page = p; ui.oid = null; ui.nego = null; if (p === 'notif') { S.notifs.forEach(n => n.role === ui.role && (n.read = true)); save(); } else render(); }
function setD(k, v) { ui.draft[k] = v; }
function cat(i) { ui.draft.desc = CATS[i][2]; render(); $('#desc').focus(); }
function myLoc() {
  if (!navigator.geolocation) return alert('Browser kamu belum mendukung lokasi.');
  navigator.geolocation.getCurrentPosition(p => { ui.draft.loc = `Lokasi saya (${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)})`; render(); },
    () => alert('Izin lokasi ditolak. Ketik alamat manual saja ya.'));
}
function search() {
  if (!ui.draft.loc.trim() || !ui.draft.desc.trim()) return alert('Isi lokasi dan deskripsi order dulu ya.');
  ui.found = 'loading'; render();
  setTimeout(() => { ui.found = 'list'; render(); }, 1300);
}
function pick(i) {
  const h = HELPERS[i];
  const o = {id:'B'+now().toString(36), loc:ui.draft.loc, desc:ui.draft.desc, helper:h.n, cust:S.prof.customer, status:'open',
    price:Math.round(3 + Math.random() * 9) * 5000, msgs:[], agree:{customer:false,helper:false}, at:now(), bot:S.demo ? 'helper' : null};
  say(o, 'sys', `Order dikirim ke ${h.n}. Menunggu helper menerima…`);
  S.orders.unshift(o); notify('helper', 'Order baru: ' + o.desc.slice(0, 45));
  ui.draft = {loc:'', desc:''}; ui.found = null; ui.nego = null; ui.page = 'chat'; ui.oid = o.id; save();
}
function demoOrder() {
  const o = {id:'B'+now().toString(36), loc:'Jl. Pahlawan No. 12, Surabaya', desc:DEMO_JOBS[Math.floor(Math.random() * 3)], helper:null,
    cust:'Dina (demo)', status:'open', price:Math.round(3 + Math.random() * 9) * 5000, msgs:[], agree:{customer:false,helper:false}, at:now(), bot:'customer'};
  S.orders.unshift(o); save();
}
function take(id) {
  const o = find(id); o.helper = S.prof.helper; o.mineH = true; if (o.bot === 'helper') o.bot = null;
  o.status = 'chat'; o.at = now(); say(o, 'sys', `${o.helper} menerima order. Silakan negosiasi harga & detail.`);
  if (o.bot === 'customer') say(o, 'customer', `Halo kak! Budget aku ${rp(o.price)} ya, bisa?`);
  notify('customer', `${o.helper} menerima ordermu`); ui.page = 'chat'; ui.oid = id; ui.nego = null; save();
}
function skip(id) { ui.skip.push(id); render(); }
function send(e, id) {
  e.preventDefault(); const el = $('#msg'), t = el.value.trim(); if (!t) return;
  const o = find(id); say(o, ui.role, t); notify(other(ui.role), 'Pesan baru: ' + t.slice(0, 40));
  if (o.bot) setTimeout(() => { say(o, o.bot, REPLY[Math.floor(Math.random() * REPLY.length)]); save(); }, 1200);
  save();
}
function agree(id) {
  const o = find(id); o.agree[ui.role] = true; o.agreeAt = now(); ui.nego = null;
  say(o, 'sys', `${ui.role === 'customer' ? 'Customer' : 'Helper'} menyetujui kesepakatan`);
  if (o.agree.customer && o.agree.helper) start(o); save();
}
function openNego(id) { ui.nego = id; render(); const el = $('#nego-price'); if (el) el.focus(); }
function closeNego() { ui.nego = null; render(); }
function stepNego(delta) {
  const el = $('#nego-price'); if (!el) return;
  const cur = parseInt(el.value, 10) || 0;
  el.value = Math.max(1000, cur + delta);
}
function submitNego(e, id) {
  e.preventDefault();
  const o = find(id); if (!o) return;
  const n = parseInt(String($('#nego-price').value).replace(/\D/g, ''), 10);
  if (!n || n < 1000) return alert('Masukkan nominal tawaran minimal Rp1.000.');
  const note = ($('#nego-note')?.value || '').trim();
  o.price = n; o.agree = {customer:false, helper:false}; ui.nego = null;
  say(o, 'sys', `Nego harga diajukan: ${rp(n)}${note ? ' — ' + note : ''}. Silakan setujui ulang.`);
  notify(other(ui.role), `Tawaran nego harga baru: ${rp(n)}`);
  save();
}
function start(o) {
  o.status = 'ongoing'; o.at = now(); say(o, 'sys', `Kesepakatan tercapai di ${rp(o.price)}. Pekerjaan dimulai.`);
  notify('customer', 'Kesepakatan tercapai, pekerjaan dimulai'); notify('helper', 'Kesepakatan tercapai, pekerjaan dimulai');
}
function finish(id) {
  const o = find(id); o.status = 'done'; o.at = now(); say(o, 'sys', 'Helper menandai order selesai.');
  notify('customer', 'Order selesai. Yuk beri rating!'); save();
}
function stars(n) { ui.stars = n; render(); }
function rate(id) {
  const o = find(id); o.rating = ui.stars; o.review = $('#rv').value.trim(); o.status = 'rated';
  notify('helper', `Kamu menerima rating ${o.rating}/5`); ui.stars = 5; save();
}
function openChat(id) { ui.page = 'chat'; ui.oid = id; ui.nego = null; render(); }
function saveProf() { const v = $('#pn').value.trim(); if (v) S.prof[ui.role] = v; save(); }
function setDemo(v) { S.demo = v; save(); }
function resetAll() { if (confirm('Hapus semua data demo di browser ini?')) { localStorage.removeItem(KEY); S = load(); goHome(); } }

/* ---------- Simulasi pihak lawan (mode demo) ---------- */
function tick() {
  let ch = false; const t = now();
  S.orders.forEach(o => {
    if (!o.bot) return; const B = o.bot, O = other(B);
    if (B === 'helper' && o.status === 'open' && t - o.at > 4000) {
      o.status = 'chat'; o.at = t; say(o, 'helper', `Halo! Aku ${o.helper}, siap bantu. Aku usul ${rp(o.price)} ya, boleh nego harga kalau kurang cocok.`);
      notify('customer', `${o.helper} menerima ordermu`); ch = true;
    } else if (o.status === 'chat' && o.agree[O] && !o.agree[B] && t - o.agreeAt > 1500) {
      o.agree[B] = true; start(o); ch = true;
    } else if (B === 'helper' && o.status === 'ongoing' && t - o.at > 8000) {
      o.status = 'done'; o.at = t; say(o, 'sys', 'Helper menandai order selesai.'); notify('customer', 'Order selesai. Yuk beri rating!'); ch = true;
    } else if (B === 'customer' && o.status === 'done' && t - o.at > 3000) {
      o.rating = 5; o.review = 'Mantap, cepat dan ramah!'; o.status = 'rated'; notify('helper', 'Kamu menerima rating 5/5'); ch = true;
    }
  });
  if (ch) save();
}

/* ---------- Tampilan ---------- */
function navHtml() {
  const c = ui.role === 'customer', n = unread();
  const T = [['home', c ? 'bi-plus-circle-fill' : 'bi-bell-fill', c ? 'Order' : 'Orderan'], ['riwayat','bi-clock-history','Riwayat'],
    ['chat','bi-chat-dots-fill','Chat'], ['notif','bi-bell','Notifikasi'], ['profil','bi-person-fill','Profil']];
  return `<div class="topbar"><div class="container">
    <div class="d-flex justify-content-between align-items-center py-2">
      <a href="#" class="brand" onclick="goHome();return false"><i class="bi bi-chat-heart-fill"></i><span>bantu<b>.id</b></span></a>
      <div class="role-switch" role="group" aria-label="Pilih peran">
        <button class="${c ? 'on' : ''}" onclick="setRole('customer')">Cari helper</button>
        <button class="${c ? '' : 'on'}" onclick="setRole('helper')">Jadi helper</button></div></div>
    <nav class="tabs">${T.map(t => `<button class="${ui.page === t[0] ? 'on' : ''}" onclick="go('${t[0]}')"><i class="bi ${t[1]}"></i> ${t[2]}${t[0] === 'notif' && n ? `<span class="dot">${n}</span>` : ''}</button>`).join('')}</nav>
  </div></div>`;
}
function view() {
  const p = ui.page, c = ui.role === 'customer';
  if (p === 'home') return c ? vOrder() : vIncoming();
  if (p === 'riwayat') return vList(true);
  if (p === 'chat') return ui.oid && find(ui.oid) ? vChat(find(ui.oid)) : vList(false);
  if (p === 'notif') return vNotif();
  return vProfil();
}
function vOrder() {
  const d = ui.draft;
  let found = '';
  if (ui.found === 'loading') found = `<div class="empty"><div class="spinner-border text-primary"></div><p class="mt-3 mb-0 fw-bold">Mencari helper terdekat…</p></div>`;
  if (ui.found === 'list') found = `<h4 class="mt-4 mb-3">Helper di sekitarmu</h4>` + HELPERS.map((h, i) => `
    <div class="item pop"><div class="avatar avatar-round">${h.svg}</div><div class="flex-grow-1"><div class="fw-bold">${h.n}</div>
      <small class="text-muted"><i class="bi bi-star-fill text-warning"></i> ${h.r} · ${h.j} order · ${h.d}</small></div>
      <button type="button" class="btn btn-brand btn-sm" onclick="pick(${i})">Pilih & chat</button></div>`).join('');
  return `<section class="hero mb-4"><i class="bi bi-chat-heart-fill float" aria-hidden="true"></i><h1>Ada yang bisa dibantu hari ini?</h1>
    <p class="mb-0">Tulis kebutuhanmu, pilih helper terdekat, lalu nego dan sepakati harga lewat chat.</p></section>
  <section class="bubble"><h4 class="mb-3">Buat order</h4>
    <label class="fw-bold small mb-1" for="loc">Lokasi</label>
    <div class="input-group mb-3"><input id="loc" class="form-control" placeholder="Pilih lokasi / ketik alamat" value="${esc(d.loc)}" oninput="setD('loc',this.value)">
      <button type="button" class="btn btn-soft" onclick="myLoc()" title="Pakai lokasi saya"><i class="bi bi-geo-alt-fill"></i></button></div>
    <label class="fw-bold small mb-1" for="desc">Deskripsi order</label>
    <textarea id="desc" rows="3" class="form-control mb-2" placeholder="Tuliskan kebutuhan bantuan" oninput="setD('desc',this.value)">${esc(d.desc)}</textarea>
    <div class="d-flex flex-wrap gap-2 mb-3">${CATS.map((c, i) => `<button type="button" class="chip" onclick="cat(${i})" style="--chip:${c[3]};background:${c[4]};border-color:${c[3]}55;color:${c[3]}"><i class="bi ${c[0]}"></i> ${c[1]}</button>`).join('')}</div>
    <button type="button" class="btn btn-brand w-100 btn-lg" onclick="search()"><i class="bi bi-search-heart"></i> Cari Helper Terdekat Sekarang</button>${found}</section>`;
}
function vIncoming() {
  const L = S.orders.filter(o => o.status === 'open' && !ui.skip.includes(o.id));
  const done = S.orders.filter(o => o.mineH && o.status === 'rated'), avg = done.length ? (done.reduce((a, o) => a + o.rating, 0) / done.length).toFixed(1) : '–';
  return `<section class="hero mb-4"><i class="bi bi-briefcase-fill float" aria-hidden="true"></i><h1>Siap terima orderan?</h1>
    <p class="mb-3">Order baru dari customer muncul di sini. Ambil yang cocok, nego harga, lalu kerjakan.</p>
    <div class="d-flex gap-4"><div><div class="h3 mb-0">${done.length}</div><small>order selesai</small></div><div><div class="h3 mb-0">${avg}</div><small>rating rata-rata</small></div></div></section>
  <section class="bubble"><div class="d-flex justify-content-between align-items-center mb-3"><h4 class="mb-0">Notifikasi orderan masuk</h4>
    <button type="button" class="btn btn-soft btn-sm" onclick="demoOrder()"><i class="bi bi-plus-lg"></i> Orderan contoh</button></div>
    ${L.length ? L.map(o => `<div class="item pop"><div class="avatar"><i class="bi bi-person-fill"></i></div><div class="flex-grow-1"><div class="fw-bold">${esc(o.desc)}</div>
      <small class="text-muted"><i class="bi bi-geo-alt"></i> ${esc(o.loc)} · dari ${esc(o.cust)}</small></div>
      <div class="d-flex gap-1"><button type="button" class="btn btn-soft btn-sm" onclick="skip('${o.id}')">Skip</button><button type="button" class="btn btn-brand btn-sm" onclick="take('${o.id}')">Ambil</button></div></div>`).join('')
      : `<div class="empty"><i class="bi bi-inbox"></i><p class="mb-0 mt-2">Belum ada orderan. Tekan “Orderan contoh” buat mencoba, atau buka bantu.id di tab lain sebagai customer.</p></div>`}</section>`;
}
function vList(hist) {
  let L = mine(); if (hist) L = L.filter(o => ['done', 'rated'].includes(o.status));
  return `<section class="bubble"><h4 class="mb-3">${hist ? 'Riwayat order' : 'Chat'}</h4>` + (L.length ? L.map(o => `
    <button type="button" class="item click" onclick="openChat('${o.id}')"><div class="avatar"><i class="bi ${ui.role === 'customer' ? 'bi-tools' : 'bi-person-fill'}"></i></div>
      <div class="flex-grow-1"><div class="fw-bold">${esc(o.desc)}</div><small class="text-muted">${esc(ui.role === 'customer' ? (o.helper || '-') : o.cust)} · ${rp(o.price)}${o.rating ? ' · <i class="bi bi-star-fill text-warning"></i> ' + o.rating : ''}</small></div>
      <span class="badge-st st-${o.status}">${ST[o.status]}</span></button>`).join('')
    : `<div class="empty"><i class="bi bi-chat-heart"></i><p class="mb-0 mt-2">${hist ? 'Belum ada order yang selesai.' : 'Belum ada percakapan. Mulai dari menu ' + (ui.role === 'customer' ? 'Order' : 'Orderan') + '.'}</p></div>`) + '</section>';
}
function vChat(o) {
  const r = ui.role, mineA = o.agree[r], othA = o.agree[other(r)], who = r === 'customer' ? (o.helper || 'Helper') : o.cust;
  const input = `<form class="d-flex gap-2 mt-3" onsubmit="send(event,'${o.id}')"><input id="msg" class="form-control" placeholder="Tulis pesan…" autocomplete="off"><button type="submit" class="btn btn-brand" aria-label="Kirim"><i class="bi bi-send-fill"></i></button></form>`;
  const negoBox = ui.nego === o.id ? `<form class="nego-box mt-3" onsubmit="submitNego(event,'${o.id}')">
    <div class="d-flex justify-content-between align-items-center mb-2">
      <strong class="small"><i class="bi bi-cash-stack"></i> Ajukan nego harga</strong>
      <button type="button" class="btn-close btn-sm" aria-label="Tutup" onclick="closeNego()"></button>
    </div>
    <div class="input-group mb-2">
      <button type="button" class="btn btn-soft" onclick="stepNego(-5000)">-5rb</button>
      <span class="input-group-text">Rp</span>
      <input id="nego-price" type="number" min="1000" step="1000" class="form-control" value="${o.price}" required>
      <button type="button" class="btn btn-soft" onclick="stepNego(5000)">+5rb</button>
    </div>
    <input id="nego-note" class="form-control mb-2" placeholder="Catatan nego (opsional)">
    <div class="d-flex gap-2">
      <button type="button" class="btn btn-soft flex-fill" onclick="closeNego()">Batal</button>
      <button type="submit" class="btn btn-brand flex-fill">Ajukan tawaran</button>
    </div>
  </form>` : '';
  let act = '';
  if (o.status === 'open') act = `<div class="note mt-3"><span class="spinner-border spinner-border-sm"></span> Menunggu helper menerima order…</div>`;
  if (o.status === 'chat') act = input + `<div class="d-flex gap-2 mt-3 flex-wrap"><button type="button" class="btn btn-brand" ${mineA ? 'disabled' : ''} onclick="agree('${o.id}')"><i class="bi bi-hand-thumbs-up-fill"></i> ${mineA ? 'Kamu sudah sepakat' : 'Sepakat ' + rp(o.price)}</button><button type="button" class="btn btn-soft" onclick="openNego('${o.id}')"><i class="bi bi-cash-stack"></i> Nego harga</button></div>${negoBox}${othA ? '<small class="text-muted d-block mt-2">Pihak lain sudah sepakat.</small>' : ''}`;
  if (o.status === 'ongoing') act = input + (r === 'helper' ? `<button type="button" class="btn btn-sun w-100 mt-3" onclick="finish('${o.id}')"><i class="bi bi-check2-circle"></i> Order Selesai</button>` : `<div class="note mt-3">Pekerjaan berlangsung. Helper akan menekan “Order Selesai” kalau sudah beres.</div>`);
  if (o.status === 'done') act = r === 'customer' ? `<div class="mt-3"><h5>Beri rating untuk ${esc(o.helper)}</h5><div class="stars mb-2">${[1,2,3,4,5].map(n => `<i class="bi bi-star-fill ${n <= ui.stars ? 'on' : ''}" onclick="stars(${n})"></i>`).join('')}</div>
    <textarea id="rv" class="form-control mb-2" rows="2" placeholder="Tulis ulasan singkat"></textarea><button type="button" class="btn btn-brand w-100" onclick="rate('${o.id}')">Kirim rating</button></div>` : `<div class="note mt-3">Menunggu rating dari customer…</div>`;
  if (o.status === 'rated') act = `<div class="note mt-3">${r === 'customer' ? 'Terima kasih sudah memberi rating' : 'Rating dari customer'}: ${'<i class="bi bi-star-fill text-warning"></i>'.repeat(o.rating)} ${o.review ? '“' + esc(o.review) + '”' : ''}</div><button type="button" class="btn btn-brand w-100 mt-3" onclick="goHome()">Kembali ke Beranda</button>`;
  return `<section class="bubble"><button type="button" class="btn btn-link p-0 mb-2 text-decoration-none" onclick="ui.oid=null;ui.nego=null;render()"><i class="bi bi-arrow-left"></i> Kembali</button>
    <div class="d-flex justify-content-between align-items-start gap-2 mb-3"><div><h5 class="mb-0">${esc(who)}</h5><small class="text-muted">${esc(o.desc)} · ${rp(o.price)}</small></div><span class="badge-st st-${o.status}">${ST[o.status]}</span></div>
    <div class="chatbox" id="msgs">${o.msgs.map(m => `<div class="msg ${m.from === 'sys' ? 'sys' : m.from === r ? 'me' : ''}">${esc(m.text)}${m.from === 'sys' ? '' : `<small>${hm(m.t)}</small>`}</div>`).join('')}</div>${act}</section>`;
}
function vNotif() {
  const L = S.notifs.filter(n => n.role === ui.role).slice(0, 30);
  return `<section class="bubble"><h4 class="mb-3">Notifikasi</h4>` + (L.length ? L.map(n => `<div class="item"><div class="avatar"><i class="bi bi-bell-fill"></i></div><div class="flex-grow-1">${esc(n.text)}</div><small class="text-muted">${hm(n.t)}</small></div>`).join('')
    : `<div class="empty"><i class="bi bi-bell"></i><p class="mb-0 mt-2">Belum ada notifikasi.</p></div>`) + '</section>';
}
function vProfil() {
  const L = mine(), d = L.filter(o => ['done', 'rated'].includes(o.status)).length;
  return `<section class="bubble"><div class="d-flex align-items-center gap-3 mb-3"><div class="avatar" style="width:72px;height:72px;font-size:2rem"><i class="bi ${ui.role === 'customer' ? 'bi-person-fill' : 'bi-briefcase-fill'}"></i></div>
    <div><h4 class="mb-0">${esc(S.prof[ui.role])}</h4><small class="text-muted">${ui.role === 'customer' ? 'Customer' : 'Helper'} · ${L.length} order · ${d} selesai</small></div></div>
    <label class="fw-bold small mb-1" for="pn">Nama tampilan</label>
    <div class="input-group mb-3"><input id="pn" class="form-control" value="${esc(S.prof[ui.role])}"><button type="button" class="btn btn-brand" onclick="saveProf()">Simpan</button></div>
    <div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox" id="dm" ${S.demo ? 'checked' : ''} onchange="setDemo(this.checked)"><label class="form-check-label" for="dm">Mode demo (lawan chat dibalas otomatis)</label></div>
    <button type="button" class="btn btn-soft" onclick="resetAll()"><i class="bi bi-trash3"></i> Hapus data demo</button></section>`;
}
function render() {
  document.body.dataset.role = ui.role;
  const a = document.activeElement, keep = a && a.id && a.closest('#view') ? {id:a.id, v:a.value} : null;
  $('#nav').innerHTML = navHtml(); $('#view').innerHTML = view();
  if (keep) { const e = $('#' + keep.id); if (e) { e.value = keep.v; e.focus(); } }
  const m = $('#msgs'); if (m) m.scrollTop = m.scrollHeight;
}
window.addEventListener('storage', e => { if (e.key === KEY) { S = load(); render(); } });
render(); setInterval(tick, 1000);
