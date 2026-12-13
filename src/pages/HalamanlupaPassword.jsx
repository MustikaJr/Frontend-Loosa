import { useState } from "react";
import { Link, useNavigate } from "react-router";
import LayoutAuth from "../components/LayoutAuth.jsx";

// Hanya tampilan: Back-End belum punya endpoint reset password, jadi tidak ada email terkirim.
function HalamanLupaPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  function kirim(e) {
    e.preventDefault();
    navigate("/lupa-password/terkirim", { state: { email: email } });
  }

  return (
    <LayoutAuth eyebrow="Pemulihan akun" judul="Lupa Password" deskripsi="Masukkan email yang terhubung ke akun LOOSA.">
      <form onSubmit={kirim} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Alamat email
          <input type="email" required placeholder="rani@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-[8px] border border-permukaan bg-latar px-3 text-sm font-normal" />
        </label>
        <button type="submit" className="mt-2 h-10 rounded-[8px] bg-utama text-[13px] font-bold text-white hover:bg-sekunder">
          Kirim tautan reset
        </button>
      </form>
      <Link to="/masuk" className="mt-6 inline-block text-[13px] font-bold text-utama">← Kembali ke Login</Link>
    </LayoutAuth>
  );
}

export default HalamanLupaPassword;