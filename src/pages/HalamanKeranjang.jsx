import { Link } from "react-router";
import { useKeranjang } from "../KeranjangContext.jsx";
import { formatRupiah, formatDurasi, linkWhatsApp } from "../format.js";

function BarisKeranjang({ item, onHapus }) {
  const terjual = item.status === "terjual";

  let foto;
  if (item.image) {
    foto = <img src={item.image} alt={item.product_name} className="h-full w-full object-cover" />;
  } else {
    foto = <div className="h-full w-full bg-chip" />;
  }

  let tombolHubungi = null;
  if (terjual) {
    tombolHubungi = <p className="text-xs font-bold text-red-700">Sudah terjual</p>;
  } else if (item.seller_phone) {
    tombolHubungi = (
      <a
        href={linkWhatsApp(item.seller_phone, item.product_name)}
        target="_blank"
        rel="noreferrer"
        className="rounded-[9px] bg-utama px-3 py-1.5 text-xs font-bold text-white hover:bg-sekunder"
      >
        Hubungi penjual
      </a>
    );
  }

  return (
    <article className="flex gap-4 rounded-[15px] border border-permukaan bg-white p-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[10px]">{foto}</div>
      <div className="flex flex-1 flex-col gap-1">
        <Link to={"/produk/" + item.product_id} className="font-bold text-gelap hover:underline">
          {item.product_name}
        </Link>
        <p className="text-lg font-extrabold text-utama">{formatRupiah(item.price)}</p>
        <p className="text-[11px] font-semibold text-abu">
          {formatDurasi(item.durasi_pakai_bulan)} · {Number(item.kondisi_skor)}/10 · {item.area_name}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {tombolHubungi}
          <button type="button" onClick={onHapus} className="text-xs font-bold text-red-700 underline">
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

function HalamanKeranjang() {
  const { daftarKeranjang, status, hapusDariKeranjang } = useKeranjang();

  let total = 0;
  let jumlahTersedia = 0;
  for (const k of daftarKeranjang) {
    if (k.status !== "terjual") {
      total = total + Number(k.price);
      jumlahTersedia = jumlahTersedia + 1;
    }
  }

  let isi;
  if (status === "memuat") {
    isi = <p className="text-abu">Memuat keranjang...</p>;
  } else if (status === "gagal") {
    isi = <p className="text-red-700">Keranjang gagal dimuat. Coba muat ulang halaman.</p>;
  } else if (daftarKeranjang.length === 0) {
    isi = (
      <p className="text-abu">
        Keranjangmu masih kosong.{" "}
        <Link to="/produk" className="text-sekunder underline">Jelajahi katalog</Link>
      </p>
    );
  } else {
    isi = (
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex flex-1 flex-col gap-4">
          {daftarKeranjang.map((k) => (
            <BarisKeranjang key={k.product_id} item={k} onHapus={() => hapusDariKeranjang(k.product_id)} />
          ))}
        </div>
        <aside className="h-fit rounded-[15px] border border-permukaan bg-white p-5 lg:w-80">
          <h3 className="mb-3 font-bold text-gelap">Ringkasan</h3>
          <p className="text-sm text-abu">Barang tersedia: {jumlahTersedia}</p>
          <p className="mt-1 text-2xl font-extrabold text-utama">{formatRupiah(total)}</p>
          <p className="mt-3 text-xs text-abu">
            Pembayaran dilakukan langsung saat bertemu penjual (COD). Hubungi penjual lewat WhatsApp untuk sepakat soal waktu dan tempat.
          </p>
        </aside>
      </div>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-[29px] font-extrabold tracking-tight text-gelap">Keranjang</h2>
      {isi}
    </section>
  );
}

export default HalamanKeranjang;