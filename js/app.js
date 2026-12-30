const isi = document.getElementById('isi');
const rupiah = n => 'Rp' + n.toLocaleString('id-ID');
const ukuran = p => `${p.l} × ${p.d} × ${p.t} cm`;
const tombolWA = teks => TOKO.whatsapp
  ? `<a class="tombol garis" target="_blank" rel="noopener" href="https://wa.me/${TOKO.whatsapp}?text=${encodeURIComponent(teks)}">Pesan via WhatsApp</a>`
  : `<button class="tombol garis" disabled>Pesan via WhatsApp (nomor belum diisi)</button>`;

function katalog(){
  return `<section class="banner"><h1>Coba dulu di ruanganmu</h1><p>Lihat ukuran perabot di rumah sebelum membeli.</p></section>
  <h2>Produk</h2><div class="grid">${PRODUK.map(p => `
    <a class="kartu" href="#/produk/${p.id}">
      <model-viewer src="${p.model}" alt="${p.nama}" camera-orbit="30deg 70deg auto" shadow-intensity="${p.bayangan ?? 1}" interaction-prompt="none"></model-viewer>
      <div><h3>${p.nama}</h3><p class="harga">${rupiah(p.harga)}</p><p class="kecil">${ukuran(p)}</p></div>
    </a>`).join('')}</div>`;
}
function detail(p){
  return `<p style="margin-bottom:12px"><a href="#/">← Kembali ke katalog</a></p>
  <div class="detail">
    <model-viewer src="${p.model}" alt="${p.nama}" ar ar-modes="webxr scene-viewer quick-look" ar-scale="fixed" ar-placement="floor"
      camera-controls touch-action="pan-y" camera-orbit="30deg 75deg 130%" max-camera-orbit="auto auto 160%" interaction-prompt="none" shadow-intensity="${p.bayangan ?? 1}">
      <button slot="ar-button" class="tombol ar">Lihat di Ruangan Saya</button>
    </model-viewer>
    <div><h1>${p.nama}</h1><p class="harga">${rupiah(p.harga)} <span class="kecil">(harga contoh)</span></p>
      <p>${p.deskripsi}</p>
      <table><tr><td>Lebar</td><td>${p.l} cm</td></tr><tr><td>Dalam</td><td>${p.d} cm</td></tr><tr><td>Tinggi</td><td>${p.t} cm</td></tr></table>
      <p class="kecil">Putar model dengan jari. Tombol AR hanya muncul di HP yang mendukung.</p>
      ${tombolWA(`Halo ${TOKO.nama}, saya tertarik dengan ${p.nama} (${ukuran(p)}).`)}
    </div>
  </div>`;
}
function tentang(){
  return `<h1>Tentang Kami</h1>
  <p style="margin-top:8px">${TOKO.nama} membantu kamu memilih perabot yang pas dengan ruangan.</p>
  <table><tr><td>Alamat</td><td>${TOKO.alamat}</td></tr><tr><td>Jam buka</td><td>${TOKO.jam}</td></tr></table>
  ${tombolWA(`Halo ${TOKO.nama}, saya mau bertanya.`)}`;
}
// kekuatan bayangan yang tertanam di model: atur "bayanganModel" di produk.js (0 sampai 1)
function aturBayangan(){
  isi.querySelectorAll('model-viewer').forEach(mv => {
    const p = PRODUK.find(x => x.model === mv.getAttribute('src'));
    if (p.bayanganModel == null) return;
    mv.addEventListener('load', () => {
      const m = mv.model.materials.find(m => m.name === 'bayangan');
      if (m) m.pbrMetallicRoughness.setBaseColorFactor([0, 0, 0, p.bayanganModel]);
    });
  });
}
function tampil(){
  const [ , hal, id] = location.hash.split('/');
  const p = PRODUK.find(x => x.id === id);
  isi.innerHTML = hal === 'tentang' ? tentang() : (hal === 'produk' && p) ? detail(p) : katalog();
  document.querySelectorAll('nav a').forEach(a =>
    a.toggleAttribute('aria-current', a.dataset.h === (hal === 'tentang' ? 'tentang' : 'katalog')));
  aturBayangan();
  scrollTo(0, 0);
}
document.querySelector('.logo').textContent = TOKO.nama;
addEventListener('hashchange', tampil);
tampil();
