import { Link, NavLink, useNavigate } from "react-router";
import logo from "../assets/logo-loosa.png";
import { useAuth } from "../AuthContext.jsx";
import { useFavorit } from "../FavoritContext.jsx";
import { useKeranjang } from "../KeranjangContext.jsx";

function kelasTautan(aktif) {
  let kelas = "px-[13px] py-[11px] rounded-[9px] text-[13px] font-bold ";
  if (aktif) {
    kelas = kelas + "bg-chip text-utama";
  } else {
    kelas = kelas + "text-abu hover:bg-chip";
  }
  return kelas;
}

function Navbar() {
  const { token, nama, keluar } = useAuth();
  const { daftarFavorit } = useFavorit();
  const { daftarKeranjang } = useKeranjang();
  const navigate = useNavigate();

  const daftarTautan = [
    { teks: "Beranda", alamat: "/beranda" },
    { teks: "Katalog", alamat: "/produk" },
    { teks: "Favorit (" + daftarFavorit.length + ")", alamat: "/favorit" },
    { teks: "Keranjang (" + daftarKeranjang.length + ")", alamat: "/keranjang" },
  ];

  function klikKeluar() {
    keluar();
    navigate("/beranda");
  }

  let bagianAkun = (
    <>
      <Link to="/masuk" className="text-utama">Masuk</Link>
      <Link to="/daftar" className="px-4 py-2 rounded-[9px] bg-utama text-white hover:bg-sekunder">Daftar</Link>
    </>
  );
  if (token) {
    bagianAkun = (
      <>
        <span className="text-abu">Hai, {nama}</span>
        <button type="button" onClick={klikKeluar} className="underline text-utama">Keluar</button>
      </>
    );
  }

  return (
    <nav className="bg-white border-b border-permukaan">
      <div className="max-w-[1248px] mx-auto px-6 py-2 min-h-[76px] flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link to="/beranda">
          <img src={logo} alt="Loosa" className="h-14" />
        </Link>
        <div className="flex flex-wrap gap-1">
          {daftarTautan.map((item) => (
            <NavLink
              key={item.alamat}
              to={item.alamat}
              end={item.alamat === "/"}
              className={({ isActive }) => kelasTautan(isActive)}
            >
              {item.teks}
            </NavLink>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-3 text-[13px] font-bold">{bagianAkun}</div>
      </div>
    </nav>
  );
}

export default Navbar;