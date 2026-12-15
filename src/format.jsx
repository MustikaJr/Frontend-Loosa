export function formatRupiah(angka) {
  // Number(): jaga-jaga kalau harga datang sebagai teks dari server
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

export function formatDurasi(bulan) {
  const b = Number(bulan);
  if (b === 0) {
    return "Baru";
  }
  if (b < 12) {
    return b + " Bln";
  }
  const tahun = Math.floor(b / 12);
  const sisa = b % 12;
  if (sisa === 0) {
    return tahun + " Thn";
  }
  return tahun + " Thn " + sisa + " Bln";
}

export function linkWhatsApp(nomor, namaProduk) {
  let angka = String(nomor).replace(/\D/g, "");
  if (angka.startsWith("0")) {
    angka = "62" + angka.slice(1);
  }
  const pesan = encodeURIComponent('Halo, saya tertarik dengan "' + namaProduk + '" di Loosa. Apakah masih tersedia?');
  return "https://wa.me/" + angka + "?text=" + pesan;
}