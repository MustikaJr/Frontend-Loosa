import { useState } from "react";
import { useSearchParams } from "react-router";
import DaftarProduk from "../components/DaftarProduk.jsx";
import { ALAMAT_PRODUK } from "../alamat.js";

function HalamanKatalog() {
  // Kata kunci disimpan di alamat (?search=...), jadi tombol Back dan link tetap bekerja.
  const [params, setParams] = useSearchParams();
  const kataKunci = params.get("search") || "";
  const [teks, setTeks] = useState(kataKunci);

  function cari(e) {
    e.preventDefault();
    if (teks === "") {
      setParams({});
    } else {
      setParams({ search: teks });
    }
  }

  let alamat = ALAMAT_PRODUK + "?limit=50";
  if (kataKunci !== "") {
    alamat = alamat + "&search=" + encodeURIComponent(kataKunci);
  }

  return (
    <section>
      <h2 className="mb-4 text-[29px] font-extrabold tracking-tight text-gelap">Katalog Produk</h2>
      <form onSubmit={cari} className="flex gap-3 mb-6">
        <input
          type="text"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Cari barang preloved..."
          className="flex-1 px-4 py-2.5 border border-permukaan rounded-[8px] bg-white"
        />
        <button type="submit" className="px-8 py-2.5 rounded-[9px] bg-utama text-[13px] font-bold text-white hover:bg-sekunder">
          Cari
        </button>
      </form>
      <DaftarProduk alamat={alamat} />
    </section>
  );
}

export default HalamanKatalog;