import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import LayoutAuth from "../components/LayoutAuth.jsx";
import { ALAMAT_MASUK } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";

const kelasInput = "h-11 rounded-[8px] border border-permukaan bg-latar px-3 text-sm font-normal";

function HalamanMasuk() {
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [pesan, setPesan] = useState("");
  const { masuk } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Pesan "Pendaftaran berhasil" dikirim dari halaman Daftar lewat state.
  let pesanDaftar = null;
  if (location.state && location.state.pesan) {
    pesanDaftar = <p className="text-sm text-green-700">{location.state.pesan}</p>;
  }

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    try {
      // POST, bukan GET: kata sandi dikirim di body, tidak tercatat di alamat.
      const respon = await fetch(ALAMAT_MASUK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: kataSandi }),
      });
      const hasil = await respon.json();
      if (!respon.ok) {
        setPesan(hasil.message);
        return;
      }
      masuk(hasil.data.token, hasil.data.name);
      navigate("/beranda");
    } catch {
      setPesan("Server tidak menjawab. Coba lagi nanti.");
    }
  }

  let teksPesan = null;
  if (pesan !== "") {
    teksPesan = <p className="text-sm text-red-700">{pesan}</p>;
  }

  return (
    <LayoutAuth eyebrow="Akun Loosa" judul="Login" deskripsi="Masuk untuk menjelajahi barang preloved di Padang.">
      <form onSubmit={kirim} className="flex flex-col gap-4">
        {pesanDaftar}
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Alamat email
          <input type="email" required placeholder="rani@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={kelasInput} />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Kata sandi
          <input type="password" required value={kataSandi} onChange={(e) => setKataSandi(e.target.value)} className={kelasInput} />
        </label>
        <Link to="/lupa-password" className="self-end text-[13px] font-bold text-utama">Lupa Password?</Link>
        <button type="submit" className="h-10 rounded-[8px] bg-utama text-[13px] font-bold text-white hover:bg-sekunder">
          Masuk
        </button>
        {teksPesan}
      </form>

      <div className="mt-8 border-t border-permukaan pt-6">
        <p className="mb-3 text-sm text-abu">Belum punya akun?</p>
        <Link to="/daftar" className="block rounded-[8px] bg-chip py-2.5 text-center text-[13px] font-bold text-utama hover:bg-redup">
          Join / Register via Email
        </Link>
      </div>
    </LayoutAuth>
  );
}

export default HalamanMasuk;