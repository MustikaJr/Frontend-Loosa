import Kartu from "./Kartu.jsx";
import { useAmbilData } from "../useAmbilData.js";

function DaftarProduk({ alamat }) {
  const { data, status, pesan } = useAmbilData(alamat);

  let isi;
  if (status === "memuat") {
    isi = <p className="text-abu">Memuat produk...</p>;
  } else if (status === "gagal") {
    isi = <p className="text-red-700">{pesan} Coba muat ulang halaman.</p>;
  } else if (data.length === 0) {
    isi = <p className="text-abu">Tidak ada produk yang cocok.</p>;
  } else {
    isi = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item) => (
          <Kartu key={item.id} item={item} />
        ))}
      </div>
    );
  }
  return isi;
}

export default DaftarProduk;