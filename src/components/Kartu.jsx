import { Link, useNavigate } from "react-router";
import { formatRupiah, formatDurasi } from "../format.js";
import { useAuth } from "../AuthContext.jsx";
import { useFavorit } from "../FavoritContext.jsx";

function Kartu({ item }) {
  const { token } = useAuth();
  const { sudahFavorit, ubahFavorit } = useFavorit();
  const navigate = useNavigate();
  const favorit = sudahFavorit(item.id);

  function klikHati() {
    if (!token) {
      navigate("/masuk");
      return;
    }
    ubahFavorit(item);
  }

  let teksStatus = "Tersedia";
  if (item.status === "dinego") {
    teksStatus = "Sedang dinego";
  } else if (item.status === "terjual") {
    teksStatus = "Terjual";
  }

  let foto;
  if (item.image) {
    foto = <img src={item.image} alt={item.product_name} className="w-full h-full object-cover" />;
  } else {
    foto = <div className="w-full h-full bg-chip" />;
  }

  return (
    <article className="flex flex-col overflow-hidden bg-white border border-permukaan rounded-[15px]">
      <div className="relative h-[166px]">
        {foto}
        <span className="absolute top-[11px] left-[11px] px-[9px] py-[5px] rounded-full bg-white text-[10px] font-bold text-utama">
          {teksStatus}
        </span>
        <button
          type="button"
          onClick={klikHati}
          aria-label="Simpan ke favorit"
          className="absolute top-[9px] right-[9px] p-[9px] rounded-full bg-white text-utama"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={favorit ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col gap-1 p-[13px]">
        <h3 className="text-base font-bold text-gelap">
          <Link to={"/produk/" + item.id} className="hover:underline">{item.product_name}</Link>
        </h3>
        <p className="text-[21px] font-extrabold text-utama">{formatRupiah(item.price)}</p>
        <p className="text-[11px] font-semibold text-abu">
          {formatDurasi(item.durasi_pakai_bulan)} · {Number(item.kondisi_skor)}/10 · {item.area_name}
        </p>
        <Link to={"/produk/" + item.id} className="mt-3 px-[11px] py-[6px] rounded-[9px] bg-chip text-center text-xs font-bold text-utama">
          Lihat detail
        </Link>
      </div>
    </article>
  );
}

export default Kartu;