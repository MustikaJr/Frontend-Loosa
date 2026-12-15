import { useState } from "react";
import { useSearchParams } from "react-router";
import DaftarProduk from "../components/DaftarProduk.jsx";
import { useAmbilData } from "../useAmbilData.js";
import { ALAMAT_PRODUK, ALAMAT_KATEGORI, ALAMAT_AREA } from "../alamat.js";

// Chip kategori: yang sedang dipilih berlatar navy, yang lain berlatar muda.
function kelasChip(aktif) {
  let kelas = "px-4 py-2 rounded-full text-[13px] font-bold ";
  if (aktif) {
    kelas = kelas + "bg-utama text-white";
  } else {
    kelas = kelas + "bg-chip text-utama hover:bg-redup";
  }
  return kelas;
}

function HalamanKatalog() {
  // Semua pilihan filter disimpan di alamat, bukan di state biasa.
  const [params, setParams] = useSearchParams();
  const kataKunci = params.get("search") || "";
  const kategori = params.get("category") || "";
  const area = params.get("area") || "";
  const kondisi = params.get("min_kondisi") || "";
  const [teks, setTeks] = useState(kataKunci);

  // Pilihan kategori dan area datang dari server, jadi mengikuti isi database.
  const dataKategori = useAmbilData(ALAMAT_KATEGORI);
  const dataArea = useAmbilData(ALAMAT_AREA);

  // Mengubah satu filter. Nilai kosong artinya filter itu dilepas.
  function ubahFilter(nama, nilai) {
    const baru = new URLSearchParams(params);
    if (nilai === "") {
      baru.delete(nama);
    } else {
      baru.set(nama, nilai);
    }
    setParams(baru);
  }

  function cari(e) {
    e.preventDefault();
    ubahFilter("search", teks);
  }

  function reset() {
    setTeks("");
    setParams({});
  }

  // Alamat permintaan dirakit dari filter yang sedang dipilih.
  const bagian = ["limit=50"];
  if (kataKunci !== "") {
    bagian.push("search=" + encodeURIComponent(kataKunci));
  }
  if (kategori !== "") {
    bagian.push("category=" + kategori);
  }
  if (area !== "") {
    bagian.push("area=" + area);
  }
  if (kondisi !== "") {
    bagian.push("min_kondisi=" + kondisi);
  }
  const alamat = ALAMAT_PRODUK + "?" + bagian.join("&");

  let chipKategori = <p className="text-sm text-abu">Memuat kategori...</p>;
  if (dataKategori.status === "gagal") {
    chipKategori = <p className="text-sm text-red-700">Kategori gagal dimuat.</p>;
  } else if (dataKategori.status === "berhasil") {
    chipKategori = (
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => ubahFilter("category", "")} className={kelasChip(kategori === "")}>
          Semua
        </button>
        {dataKategori.data.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => ubahFilter("category", String(k.id))}
            className={kelasChip(kategori === String(k.id))}
          >
            {k.category_name}
          </button>
        ))}
      </div>
    );
  }

  let pilihanArea = null;
  if (dataArea.status === "berhasil") {
    pilihanArea = dataArea.data.map((a) => (
      <option key={a.id} value={a.id}>{a.area_name}</option>
    ));
  }

  return (
    <section>
      <h2 className="mb-4 text-[29px] font-extrabold tracking-tight text-gelap">Katalog Produk</h2>

      <div className="flex flex-col gap-4 p-5 mb-6 bg-white border border-permukaan rounded-[15px]">
        <form onSubmit={cari} className="flex gap-3">
          <input
            type="text"
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            placeholder="Cari barang preloved..."
            className="flex-1 px-4 py-2.5 border border-permukaan rounded-[8px]"
          />
          <button type="submit" className="px-8 py-2.5 rounded-[9px] bg-utama text-[13px] font-bold text-white hover:bg-sekunder">
            Cari
          </button>
        </form>

        <div>
          <p className="mb-2 text-xs font-bold text-abu">Kategori</p>
          {chipKategori}
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1 text-xs font-bold text-abu">
            Area COD
            <select
              value={area}
              onChange={(e) => ubahFilter("area", e.target.value)}
              className="px-3 py-2 border border-permukaan rounded-[8px] bg-white text-sm font-normal text-gelap"
            >
              <option value="">Semua Padang</option>
              {pilihanArea}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs font-bold text-abu">
            Kondisi
            <select
              value={kondisi}
              onChange={(e) => ubahFilter("min_kondisi", e.target.value)}
              className="px-3 py-2 border border-permukaan rounded-[8px] bg-white text-sm font-normal text-gelap"
            >
              <option value="">Semua kondisi</option>
              <option value="9">9 ke atas</option>
              <option value="8.5">8.5 ke atas</option>
              <option value="8">8 ke atas</option>
            </select>
          </label>

          <button type="button" onClick={reset} className="px-3 py-2 text-sm font-bold text-utama underline">
            Reset filter
          </button>
        </div>
      </div>

      <DaftarProduk alamat={alamat} />
    </section>
  );
}

export default HalamanKatalog;