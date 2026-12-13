import Kartu from "../components/Kartu.jsx";
import { useFavorit } from "../FavoritContext.jsx";

function HalamanFavorit() {
  const { daftarFavorit, status } = useFavorit();

  let isi;
  if (status === "memuat") {
    isi = <p className="text-abu">Memuat favorit...</p>;
  } else if (status === "gagal") {
    isi = <p className="text-red-700">Favorit gagal dimuat. Coba muat ulang halaman.</p>;
  } else if (daftarFavorit.length === 0) {
    isi = <p className="text-abu">Belum ada favorit. Tekan ikon hati di produk yang kamu suka.</p>;
  } else {
    isi = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {daftarFavorit.map((f) => (
          // Server memakai nama product_id, Kartu memakai id.
          <Kartu key={f.product_id} item={{ ...f, id: f.product_id }} />
        ))}
      </div>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-[29px] font-extrabold tracking-tight text-gelap">Favorit Saya</h2>
      {isi}
    </section>
  );
}

export default HalamanFavorit;