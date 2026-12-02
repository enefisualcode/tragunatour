// Data paket diekstrak dari brosur. Edit di sini untuk memperbarui harga/jadwal.
const WA = 'https://wa.me/6281808883991?text=';

const PAKET = [
  { tag:'Promo', nama:'Umroh Hemat', meta:'Paket 11 hari', harga:'Rp 29 juta',
    rows:[['Keberangkatan','November 2025'],['Pesawat','Hainan Airways'],['Hotel Makkah','Fajar Bade\' ★4'],['Hotel Madinah','Grand Zuwar']],
    free:['City tour Kota Thoif','City tour Kota Haiko, China','Ayam Al-Baik kepulangan'] },
  { tag:'Promo', nama:'Umroh Promo', meta:'Perjalanan umroh yang berkah', harga:'Rp 29 juta',
    rows:[['Keberangkatan','Januari 2026'],['Pesawat','Qatar Airways'],['Hotel Makkah','Fajar Bade\' ★4'],['Hotel Madinah','Grand Zuwar']],
    free:['City tour Kota Thoif','Ayam Al-Baik kepulangan'] },
  { tag:'40 seat', nama:'Umrah Hemrat', meta:'Bersama KH. Zaini Hamdan, MA & Hj. Eva Khoirunnisa', harga:'Rp 26,5 juta',
    rows:[['Keberangkatan','20 Januari 2026'],['Pesawat','Hainan Airways'],['Hotel Makkah','Kayan Raya'],['Hotel Madinah','Luluah']],
    inc:['Tiket PP','Visa','Muthowwif','Album foto','Handling','Manasik','Air zamzam 5L','Perlengkapan umroh'],
    free:['City tour Kota Thoif','City tour Kota Haiko, China','Ayam Al-Baik kepulangan'] },
  { tag:'Akhir tahun', nama:'Umroh Akhir Tahun', meta:'Pembimbing: H. M. Eko Luthfi Sofwan, S.Ag', harga:'Rp 33,5 juta',
    rows:[['Keberangkatan','Desember 2025'],['Pesawat','Hainan Airways'],['Hotel Makkah','Maysan Maqom ★4'],['Hotel Madinah','Mirage Al-Salam ★4']],
    inc:['Tiket PP','Visa','Muthowwif','Handling','Manasik','Air zamzam 5L'] },
  { tag:'Syawal', nama:'Umroh Syawal', meta:'Kuota terbatas · harga spesial', harga:'Rp 37,75 juta',
    rows:[['Keberangkatan','23 Maret 2026'],['Pesawat','Saudia Airlines'],['Hotel Makkah','Hilton Tower ★5'],['Hotel Madinah','Mias Hotel ★5']],
    free:['City tour Kota Thoif','Ayam Al-Baik kepulangan'] }
];

const HAJI = [
  { n:'Ekonomis', p:'$ 17.500', s:'DP $ 5.000', prog:'20–24 hari', li:[['Maktab','Zona C'],['Hotel','Bintang 3 / Setaraf, quad bus accommodation'],['Maskapai','Qatar / Etihad / Oman / Emirates']] },
  { n:'Paket Silver', p:'$ 19.650', s:'DP $ 5.000', prog:'20–24 hari', li:[['Bonus','Kereta cepat & Thaif'],['Maktab','Zona B'],['Hotel','Bintang 4 / Setaraf'],['Maskapai','Qatar / Etihad / Oman / Emirates']] },
  { n:'Zona B VIP', p:'Quad $ 28.650', s:'Triple $ 29.850 · Double $ 31.450', prog:'20–24 hari', li:[['Bonus','Kereta cepat & Thaif'],['Maktab','Zona B VIP'],['Makkah','Bintang 5 Movenpick'],['Madinah','Bintang 5 Al Haram'],['Maskapai','Saudi Airlines']] },
  { n:'Paket Luxury', p:'Double $ 52.900', s:'Single $ 58.500', prog:'17–21 hari', li:[['Bonus','Kereta cepat & Thaif'],['Maktab','Zona A VVIP'],['Makkah','Bintang 5 Daurat Tauhid'],['Madinah','Bintang 5 Front Taiba'],['Maskapai','Business Class Saudi Airlines']] }
];

const BROSUR = [
  ['umroh-akhir-tahun','Umroh Akhir Tahun'],['umroh-hemat','Umroh Hemat'],['umroh-promo','Umroh Promo'],
  ['umrah-hemrat','Umrah Hemrat'],['umroh-syawal','Umroh Syawal'],['visa-haji','Visa Haji'],
  ['keuntungan','Keuntungan umroh bersama kami'],['mengapa-kami','Mengapa pilih kami']
];

const $ = s => document.querySelector(s);
const list = a => a && a.length ? `<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>` : '';

$('#pkgs').innerHTML = PAKET.map(p => `
  <article class="pkg">
    <img class="pimg" src="assets/kabah.jpg" alt="Ka'bah di Masjidil Haram" loading="lazy">
    <span class="tag">${p.tag}</span>
    <h3>${p.nama}</h3>
    <p class="meta">${p.meta}</p>
    <div class="price">${p.harga}<small>per jamaah</small></div>
    <dl>${p.rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>
    ${p.inc ? `<ul>${p.inc.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
    ${p.free ? `<ul><li class="lbl">Free</li>${p.free.map(x=>`<li>${x}</li>`).join('')}</ul>` : ''}
    <a class="btn" target="_blank" rel="noopener" href="${WA}${encodeURIComponent('Assalamualaikum, saya tertarik dengan paket '+p.nama)}">Daftar sekarang</a>
  </article>`).join('') + `
  <article class="pkg pkg-cta"><h3>Butuh jadwal lain?</h3><p>Tanyakan keberangkatan terbaru, paket keluarga, atau rombongan. Tim kami siap membantu.</p><a class="btn" target="_blank" rel="noopener" href="${WA}${encodeURIComponent('Assalamualaikum, saya ingin info jadwal keberangkatan umroh terbaru')}">Tanya via WhatsApp</a></article>`;

$('#hj').innerHTML = HAJI.map(h => `
  <article>
    <h3>${h.n}</h3>
    <div class="p">${h.p}<small>${h.s}</small></div>
    <span class="prog">Program ${h.prog}</span>
    <ul>${h.li.map(l=>`<li>${l[0]}: <b>${l[1]}</b></li>`).join('')}</ul>
  </article>`).join('');

$('#shots').innerHTML = BROSUR.map(b => `<img loading="lazy" src="assets/${b[0]}.jpg" alt="Brosur ${b[1]}">`).join('');

// lightbox
const lb = $('#lb'), lbi = lb.querySelector('img');
$('#shots').addEventListener('click', e => { if (e.target.tagName==='IMG'){ lbi.src=e.target.src; lbi.alt=e.target.alt; lb.classList.add('o'); }});
lb.addEventListener('click', () => lb.classList.remove('o'));
document.addEventListener('keydown', e => e.key==='Escape' && lb.classList.remove('o'));

// nav
const nav = $('#nav'), links = $('#links');
addEventListener('scroll', () => nav.classList.toggle('s', scrollY > 10), {passive:true});
$('#burger').onclick = () => links.classList.toggle('o');
links.onclick = () => links.classList.remove('o');
$('#yr').textContent = new Date().getFullYear();

