import { Link } from "react-router";

// Navbar dijadikan komponen sendiri supaya App.jsx tetap pendek.
// Link, bukan <a href>: pindah halaman tanpa memuat ulang.
function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 bg-utama text-white">
      <Link to="/" className="text-xl font-bold">Loosa</Link>
      <div className="flex flex-wrap gap-4 text-sm">
        <Link to="/">Beranda</Link>
        <Link to="/produk">Katalog</Link>
        <Link to="/masuk">Masuk</Link>
      </div>
    </nav>
  );
}

export default Navbar;