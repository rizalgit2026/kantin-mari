// DATA KANTIN - EDIT DI SINI AJA KALAU MAU GANTI NAMA / WA / QRIS / MENU
let DATA = {
  "Kantin MA": {
    "Ibu Age": { wa:"6280000000000", namaQRIS:"IBU AGE", qrisImg:"", menus:[
      {nama:'Nasi Uduk', harga:null},
      {nama:'Gorengan', harga:null},
      {nama:'Rames Lainnya', harga:null},
    ]},
    "Sate Ayam": { wa:"6280000000000", namaQRIS:"SATE AYAM", qrisImg:"", menus:[
      {nama:'Sate Ayam', harga:null},
      {nama:'Sate Kambing', harga:null},
      {nama:'Sate Taichan', harga:null},
      {nama:'Lontong', harga:null},
      {nama:'Nasi', harga:null},
    ]},
    "Mba Ida": { wa:"6280000000000", namaQRIS:"MBA IDA", qrisImg:"", menus:[
      {nama:'Nasi Rames', harga:null},
    ]},
    "Ema Slamet": { wa:"6285921146971", namaQRIS:"EMA SLAMET", qrisImg:"", menus:[
      {nama:'Nasi Goreng', harga:null},
      {nama:'Mie Goreng', harga:null},
      {nama:'Mie Kuah', harga:null},
      {nama:'Mie Tek Tek', harga:null},
      {nama:'Mie Nyemek', harga:null},
    ]},
    "Manado": { wa:"6285177908354", namaQRIS:"KANTIN MANADO", qrisImg:"qris-manado.jpg", menus:[
      {nama:'Bubur Manado (tanpa telur)', harga:25000},
      {nama:'Gorengan', harga:null},
    ]},
    "Mba Titin": { wa:"6280000000000", namaQRIS:"MBA TITIN", qrisImg:"", menus:[
      {nama:'Nasi Rames', harga:null},
    ]},
    "Ali": { wa:"6281336203711", namaQRIS:"AKSESORIS PAK ALI", qrisImg:"qris-ali.jpg", menus:[
      {nama:'Nasi', harga:null},
      {nama:'Pecel Ayam Paha', harga:null},
      {nama:'Pecel Ayam Dada', harga:null},
      {nama:'Pecel Lele', harga:null},
      {nama:'Tahu', harga:null},
      {nama:'Tempe', harga:null},
      {nama:'Tahu Isi', harga:null},
      {nama:'Mendoan', harga:null},
    ]},
  },
  "Kantin Luar MA": {
    "Jus": { wa:"6280000000000", namaQRIS:"JUICE BUAH ATIS, GAMBIR", qrisImg:"qris-jus.jpg", menus:[
      {nama:'Jus Buah', harga:null},
    ]},
    "Gado-Gado": { wa:"6287788640317", namaQRIS:"GADO-GADO AWA", qrisImg:"qris-gadogado.jpg", menus:[
      {nama:'Gado Gado', harga:null},
      {nama:'Telor', harga:null},
      {nama:'Nasi', harga:null},
      {nama:'Lontong', harga:null},
    ]},
    "Ketoprak": { wa:"6280000000000", namaQRIS:"KETOPRAK", qrisImg:"", menus:[
      {nama:'Ketoprak', harga:null},
      {nama:'Telor', harga:null},
    ]},
    "Sultan": { wa:"6280000000000", namaQRIS:"SULTAN", qrisImg:"", menus:[
      {nama:'Nasi', harga:null},
      {nama:'Ayam Bakar Paha', harga:null},
      {nama:'Ayam Bakar Dada', harga:null},
      {nama:'Soto Daging', harga:null},
      {nama:'Soto Ayam', harga:null},
      {nama:'Soto Campur', harga:null},
      {nama:'Tahu', harga:null},
      {nama:'Tempe', harga:null},
      {nama:'Ikan Lele', harga:null},
      {nama:'Ikan Bawal', harga:null},
    ]},
    "Ibu Esih": { wa:"6280000000000", namaQRIS:"IBU ESIH", qrisImg:"", menus:[
      {nama:'Nasi', harga:null},
      {nama:'Ayam Sambel Ijo Dada', harga:null},
      {nama:'Ayam Sambel Ijo Paha', harga:null},
    ]},
    "Soto Madura": { wa:"6280000000000", namaQRIS:"SOTO MADURA", qrisImg:"", menus:[
      {nama:'Nasi', harga:null},
      {nama:'Soto Ayam Madura', harga:null},
      {nama:'Bebek Goreng', harga:null},
    ]},
    "Sate Madura": { wa:"6280000000000", namaQRIS:"SATE MADURA", qrisImg:"", menus:[
      {nama:'Nasi', harga:null},
      {nama:'Lontong', harga:null},
      {nama:'Sate Taichan', harga:null},
      {nama:'Sate Ayam', harga:null},
      {nama:'Sate Kambing', harga:null},
    ]},
    "Es Podeng": { wa:"6280000000000", namaQRIS:"ES PODENG", qrisImg:"", menus:[
      {nama:'Es Podeng', harga:null},
    ]},
    "Bakso Malang": { wa:"6280000000000", namaQRIS:"BAKSO MALANG", qrisImg:"", menus:[
      {nama:'Bakso Malang', harga:null},
      {nama:'Lontong', harga:null},
    ]},
  }
};

let kantinBesar='Kantin MA';
let kantinDipilih='Ibu Age';
let cart={};
let qrisAktif='';

// Biar tombol BACK bawaan HP bisa dipakai
let halamanSekarang = 'page-beranda';

function show(id, tambahRiwayat = true){
  ['page-beranda','page-pilih','page-kantin','page-menu','page-qris'].forEach(p=>document.getElementById(p).classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo(0,0);
  halamanSekarang = id;
  if(tambahRiwayat){
    history.pushState({page: id}, '', '#' + id);
  }
}

window.addEventListener('popstate', function(e){
  if(e.state && e.state.page){
    show(e.state.page, false);
  } else {
    show('page-beranda', false);
  }
});
history.replaceState({page: 'page-beranda'}, '', '#page-beranda');

function pilihKantinBesar(k){
  kantinBesar=k;
  document.getElementById('judulBesar').innerText=k;
  let html='';
  Object.keys(DATA[k]).forEach(nama=>{
    html+=`<div class="card"><h3>🍽️ ${nama}</h3><p><span class="badge">${k}</span> - WA & QRIS sendiri</p><button class="btn-green" onclick="pilihKantin('${nama}')">Pilih ${nama} ➜</button></div>`;
  });
  document.getElementById('daftarKantin').innerHTML=html;
  show('page-kantin');
}

function pilihKantin(w){
  kantinDipilih=w; cart={};
  let data=DATA[kantinBesar][w];
  document.getElementById('judulKantin').innerText=w;
  document.getElementById('infoKantin').innerText=kantinBesar+' • WA: +'+data.wa;
  document.getElementById('namaKantinQRIS').innerText=data.namaQRIS;
  document.getElementById('infoWA').innerText='WA Kantin: +'+data.wa;
  document.getElementById('lantai').placeholder = kantinBesar==='Kantin MA' ? 'Lantai 2D' : 'Alamat / Keterangan Tamu';
  qrisAktif = data.qrisImg;
  let box=document.getElementById('qrisBox');
  if(data.qrisImg){ box.innerHTML=`<img src="${data.qrisImg}">`; }
  else { box.innerHTML=`QRIS ${data.namaQRIS}<br>BELUM DIPASANG`; }
  tampilMenu(); tampilCart(); show('page-menu');
}

function tampilMenu(){
  let html='';
  DATA[kantinBesar][kantinDipilih].menus.forEach((m,i)=>{
    let h = m.harga ? 'Rp '+m.harga.toLocaleString('id-ID') : 'Tanya di WA';
    html+=`<div class="menu"><div><b>${m.nama}</b><br><small>${h}</small></div><button class="add" onclick="tambah(${i})">+ Tambah</button></div>`;
  });
  document.getElementById('daftarMenu').innerHTML=html;
}

function tambah(i){
  let m=DATA[kantinBesar][kantinDipilih].menus[i];
  cart[m.nama]=cart[m.nama]||{harga:m.harga,qty:0};
  cart[m.nama].qty++;
  tampilCart();
}

function tampilCart(){
  let html=''; let total=0; let adaHarga=false;
  for(let k in cart){
    let it=cart[k];
    let sub = it.harga ? it.harga*it.qty : 0;
    if(it.harga) adaHarga=true;
    total+=sub;
    let htxt = it.harga ? 'Rp '+sub.toLocaleString('id-ID') : 'Tanya di WA';
    html+=`<div style="display:flex;justify-content:space-between"><span>${k} x ${it.qty}</span><span>${htxt}</span></div>`;
  }
  document.getElementById('keranjang').innerHTML=html||'Belum ada pesanan';
  let totalTxt = adaHarga ? 'Total: Rp '+total.toLocaleString('id-ID') + ' (sebagian tanya WA)' : 'Total: Konfirmasi di WA';
  if(Object.keys(cart).length>0 && !adaHarga) totalTxt='Total: Konfirmasi di WA';
  document.getElementById('total').innerText=totalTxt;
  document.getElementById('totalQRIS').innerText=totalTxt;
}

function pesanWA(){
  let nama=document.getElementById('nama').value;
  let lantai=document.getElementById('lantai').value;
  let catatan=document.getElementById('catatan').value;
  if(!nama){ alert('Isi nama dulu!'); return; }
  if(Object.keys(cart).length===0){ alert('Pilih menu dulu!'); return; }
  let data=DATA[kantinBesar][kantinDipilih];
  let pesan=`Hallo kak, saya sudah pesan, totalnya jadi berapa ya, nanti bayar lewat QRIS%0A%0A`;
  pesan+=`Nama: ${nama}%0A`;
  pesan+=`Lantai: ${lantai}%0A`;
  pesan+=`Kantin: ${kantinDipilih} (${kantinBesar})%0A`;
  if(catatan){ pesan+=`Catatan: ${catatan}%0A`; }
  pesan+=`%0APesanan:%0A`;
  for(let k in cart){ let it=cart[k]; pesan+=`- ${k} x ${it.qty}%0A`; }
  pesan+=`%0AMohon konfirmasi totalnya ya kak, terima kasih!`;
  window.open(`https://wa.me/${data.wa}?text=${pesan}`,'_blank');
  show('page-qris');
}

// FITUR DOWNLOAD QRIS
function downloadQRIS(){
  if(!qrisAktif){
    alert('QRIS kantin ini belum dipasang!');
    return;
  }
  let a = document.createElement('a');
  a.href = qrisAktif;
  a.download = 'QRIS-' + kantinDipilih + '.jpg';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function kirimBukti(){
  let data=DATA[kantinBesar][kantinDipilih];
  window.open(`https://wa.me/${data.wa}?text=Halo ${kantinDipilih}, saya sudah bayar pakai QRIS. Ini bukti transfernya.`,'_blank');
      }
