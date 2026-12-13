import { Link } from "react-router";

function HalamanTidakDitemukan() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-utama">Halaman tidak ditemukan</h2>
      <Link to="/beranda" className="underline text-sekunder">Kembali ke beranda</Link>
    </div>
  );
}

export default HalamanTidakDitemukan;