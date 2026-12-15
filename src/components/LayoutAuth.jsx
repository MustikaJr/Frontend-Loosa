import { Link } from "react-router";
import logo from "../assets/logo-loosa.png";
import foto from "../assets/foto-login.jpg";

function LayoutAuth({ eyebrow, judul, deskripsi, children }) {
  return (
    <div className="min-h-screen bg-latar px-6 py-10">
      <div className="mx-auto grid max-w-[1260px] gap-10 lg:grid-cols-[minmax(0,590px)_minmax(0,558px)] lg:justify-center">
        <aside className="hidden min-h-[780px] flex-col overflow-hidden rounded-[24px] bg-utama text-white lg:flex">
          <img src={foto} alt="Barang preloved" className="h-[420px] w-full object-cover" />
          <div className="flex flex-1 flex-col justify-between p-10">
            <div>
              <Link to="/" className="inline-block rounded-[8px] bg-white p-1">
                <img src={logo} alt="Loosa" className="h-14" />
              </Link>
              <p className="mt-2 text-[11px] font-bold tracking-wide">PASAR PRELOVED / PADANG</p>
              <h2 className="mt-5 text-[52px] font-extrabold leading-[1.05] tracking-tight">
                Pakai lagi.<br />Berarti lagi.
              </h2>
              <p className="mt-3 text-sm">Jual dan temukan barang berkualitas di sekitar Padang.</p>
            </div>
            <p className="text-[10px] font-bold tracking-wide">LOOSA / SUMATERA BARAT</p>
          </div>
        </aside>

        <div className="flex flex-col">
          {/* Logo kecil untuk layar sempit, karena panel kiri disembunyikan di sana */}
          <Link to="/" className="mb-4 self-center lg:hidden">
            <img src={logo} alt="Loosa" className="h-14" />
          </Link>
          <div className="flex-1 rounded-[24px] border border-permukaan bg-white p-8 md:p-[46px] lg:min-h-[664px]">
            <p className="text-[10px] font-extrabold uppercase tracking-wide text-utama">{eyebrow}</p>
            <h1 className="mt-1 text-[40px] font-extrabold tracking-tight text-gelap">{judul}</h1>
            <p className="mb-8 mt-2 text-sm text-abu">{deskripsi}</p>
            {children}
          </div>
          <div className="mt-5 flex justify-between text-xs font-semibold text-abu">
            <p>Belanja lokal. Pakai lebih lama.</p>
            <p>© LOOSA 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutAuth;