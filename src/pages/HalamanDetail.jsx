import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { useAmbilData } from "../useAmbilData.js";
import { ALAMAT_PRODUK } from "../alamat.js";
import { formatRupiah, formatDurasi, linkWhatsApp } from "../format.js";
import { useAuth } from "../AuthContext.jsx";
import { useFavorit } from "../FavoritContext.jsx";
import { useKeranjang } from "../KeranjangContext.jsx";

function HalamanDetail() {
  const { id } = useParams();
  const { data, status, pesan } = useAmbilData(ALAMAT_PRODUK + "/" + id);
  const { token } = useAuth();
  const { sudahFavorit, ubahFavorit } = useFavorit();
  const { sudahDiKeranjang, tambahKeKeranjang } = useKeranjang();
  const [pesanKeranjang, setPesanKeranjang] = useState("");
  const navigate = useNavigate();

  function klikFavorit() {
    if (!token) {
      navigate("/masuk");
      return;
    }
    ubahFavorit(data);
  }

  async function klikKeranjang() {
    if (!token) {
      navigate("/masuk");
      return;
    }
    const hasil = await tambahKeKeranjang(data.id);
    setPesanKeranjang(hasil.pesan);
  }

  let isi;
  if (status === "memuat") {
    isi = <p className="text-abu">Memuat detail produk...</p>;
  } else if (status === "gagal") {
    isi = <p className="text-red-700">{pesan}</p>;
  } else {
    // Tombol hubungi penjual: berbeda untuk barang terjual atau nomor kosong.
    let tombolHubungi;
    if (data.status === "terjual") {
      tombolHubungi = <p className="font-bold text-red-700">Barang ini sudah terjual.</p>;
    } else if (!data.seller_phone) {
      tombolHubungi = <p className="text-abu">Nomor penjual belum tersedia.</p>;
    } else {
      tombolHubungi = (
        <a
          href={linkWhatsApp(data.seller_phone, data.product_name)}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-3 rounded-[9px] bg-utama text-center text-sm font-bold text-white hover:bg-sekunder"
        >
          Hubungi Penjual via WhatsApp
        </a>
      );
    }

    // Tombol keranjang: tidak ada untuk barang terjual, dan berubah kalau sudah di keranjang.
    let tombolKeranjang = null;
    if (data.status !== "terjual") {
      if (sudahDiKeranjang(data.id)) {
        tombolKeranjang = (
          <Link to="/keranjang" className="px-5 py-3 rounded-[9px] bg-chip text-center text-sm font-bold text-utama">
            Sudah di keranjang. Lihat keranjang
          </Link>
        );
      } else {
        tombolKeranjang = (
          <button type="button" onClick={klikKeranjang} className="px-5 py-3 rounded-[9px] border border-utama text-sm font-bold text-utama hover:bg-chip">
            Tambah ke Keranjang
          </button>
        );
      }
    }

    let teksPesanKeranjang = null;
    if (pesanKeranjang !== "") {
      teksPesanKeranjang = <p className="text-sm text-abu">{pesanKeranjang}</p>;
    }

    let foto;
    if (data.image) {
      foto = <img src={data.image} alt={data.product_name} className="w-full h-full object-cover" />;
    } else {
      foto = <div className="w-full h-full bg-chip" />;
    }

    let catatan = null;
    if (data.catatan_minus) {
      catatan = <p className="text-sm text-abu">Catatan: {data.catatan_minus}</p>;
    }

    isi = (
      <div className="grid md:grid-cols-2 gap-8">
        <div className="h-80 overflow-hidden rounded-[15px] border border-permukaan">{foto}</div>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-abu">{data.category_name} · {data.status}</p>
          <h2 className="text-3xl font-extrabold text-gelap">{data.product_name}</h2>
          <p className="text-3xl font-extrabold text-utama">{formatRupiah(data.price)}</p>
          <p className="text-sm font-semibold text-abu">
            Dipakai {formatDurasi(data.durasi_pakai_bulan)} · Kondisi {Number(data.kondisi_skor)}/10 · COD {data.area_name}
          </p>
          {catatan}
          <p className="text-sm text-abu">Penjual: {data.seller_name}</p>
          {tombolHubungi}
          {tombolKeranjang}
          {teksPesanKeranjang}
          <button
            type="button"
            onClick={klikFavorit}
            className="px-5 py-3 rounded-[9px] bg-chip text-sm font-bold text-utama"
          >
            {sudahFavorit(data.id) ? "Hapus dari Favorit" : "Simpan ke Favorit"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <section>
      <Link to="/produk" className="inline-block mb-4 text-sm text-sekunder underline">← Kembali ke katalog</Link>
      {isi}
    </section>
  );
}

export default HalamanDetail;