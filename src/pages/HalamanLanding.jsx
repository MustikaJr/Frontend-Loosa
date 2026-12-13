import { Link, Navigate } from "react-router";
import logo from "../assets/logo-loosa.png";
import { useAuth } from "../AuthContext.jsx";

// Halaman sambutan: layar penuh, tanpa Navbar dan footer.
function HalamanLanding() {
  const { token } = useAuth();

  // Yang sudah masuk tidak perlu melihat halaman sambutan lagi.
  if (token) {
    return <Navigate to="/beranda" replace />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gelap text-white">
      {/* Dua lingkaran garis sebagai hiasan latar */}
      <div className="pointer-events-none absolute -left-[230px] -top-[380px] h-[800px] w-[800px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-[260px] -bottom-[330px] h-[800px] w-[800px] rounded-full border border-white/10" />

      <p className="absolute left-6 top-8 text-[11px] font-bold tracking-[0.2em] text-permukaan md:left-16">
        LOOSA / PRELOVED STORE
      </p>

      <div className="relative flex min-h-screen flex-col items-center justify-center gap-5 px-6 py-24 text-center">
        <p className="text-[11px] font-extrabold tracking-[0.25em] text-krem">PRELOVED, RELOVED.</p>
        <div className="h-[2px] w-14 bg-krem" />

        <div className="rounded-[22px] bg-white p-6">
          <img src={logo} alt="Loosa Preloved Store" className="h-[150px]" />
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Barang baik. Cerita baru.</h1>
        <p className="text-permukaan">Belanja lokal. Pakai lebih lama.</p>

        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to="/beranda" className="rounded-[9px] bg-white px-6 py-3 text-[13px] font-bold text-utama hover:bg-chip">
            Jelajahi Loosa
          </Link>
          <Link to="/masuk" className="rounded-[9px] border border-white/40 px-6 py-3 text-[13px] font-bold text-white hover:bg-white/10">
            Masuk
          </Link>
        </div>

        <div className="mt-4 h-[2px] w-16 bg-krem" />
      </div>

      <div className="absolute inset-x-6 bottom-8 flex justify-between text-[10px] font-bold tracking-[0.2em] text-permukaan md:inset-x-16">
        <p>PADANG, SUMATERA BARAT</p>
        <p>BARANG LAMA, MAKNA BARU.</p>
      </div>
    </div>
  );
}

export default HalamanLanding;