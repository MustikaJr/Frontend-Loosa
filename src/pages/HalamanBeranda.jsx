import { Link } from "react-router";
import DaftarProduk from "../components/DaftarProduk.jsx";
import { ALAMAT_PRODUK } from "../alamat.js";

function HalamanBeranda() {
  return (
    <div className="flex flex-col gap-10">
      <section className="p-8 md:p-12 rounded-[18px] bg-utama text-white">
        <p className="mb-3 text-[10px] font-extrabold tracking-wide">PASAR PRELOVED / PADANG</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Barang bagus,<br />punya cerita baru.
        </h1>
        <p className="mt-4 mb-6 font-semibold">
          Temukan barang preloved dari sekitar Padang. Belanja lebih hemat, ketemuan lebih dekat.
        </p>
        <Link to="/produk" className="inline-block px-[14px] py-[9px] rounded-[9px] bg-white text-[13px] font-bold text-utama">
          Jelajahi katalog
        </Link>
      </section>

      <section>
        <h2 className="text-[29px] font-extrabold tracking-tight text-gelap">Rekomendasi untukmu</h2>
        <p className="mb-6 text-sm text-abu">Barang terbaru yang masih layak pakai.</p>
        <DaftarProduk alamat={ALAMAT_PRODUK + "?limit=8"} />
      </section>
    </div>
  );
}

export default HalamanBeranda;