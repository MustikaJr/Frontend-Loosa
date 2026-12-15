import { Link, useLocation } from "react-router";
import LayoutAuth from "../components/LayoutAuth.jsx";

function HalamanEmailTerkirim() {
  const location = useLocation();
  let email = "(tidak ada email)";
  if (location.state && location.state.email) {
    email = location.state.email;
  }

  return (
    <LayoutAuth eyebrow="Konfirmasi" judul="Cek email kamu" deskripsi="Dalam alur demo ini, tautan dikirim ke alamat email akunmu.">
      <div className="mb-8 rounded-[12px] bg-chip p-[18px]">
        <p className="text-base font-bold text-utama">{email}</p>
        <p className="mt-1 text-xs text-abu">Tidak ada email yang benar-benar dikirim dari prototipe.</p>
      </div>
      <Link to="/masuk" className="block h-10 rounded-[8px] bg-utama text-center text-[13px] font-bold leading-10 text-white hover:bg-sekunder">
        Kembali ke Login
      </Link>
    </LayoutAuth>
  );
}

export default HalamanEmailTerkirim;