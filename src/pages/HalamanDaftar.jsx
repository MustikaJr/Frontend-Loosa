import { useState } from "react";
import { Link, useNavigate } from "react-router";
import LayoutAuth from "../components/LayoutAuth.jsx";
import { ALAMAT_DAFTAR } from "../alamat.js";

const kelasInput = "h-11 rounded-[8px] border border-permukaan bg-latar px-3 text-sm font-normal";

function HalamanDaftar() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [pesan, setPesan] = useState("");
  const navigate = useNavigate();

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    try {
      const respon = await fetch(ALAMAT_DAFTAR, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nama, email: email, password: kataSandi }),
      });
      const hasil = await respon.json();
      if (!respon.ok) {
        setPesan(hasil.message);
        return;
      }
      // Server tidak memberi token saat daftar, jadi pengguna diarahkan untuk masuk.
      navigate("/masuk", { state: { pesan: "Pendaftaran berhasil. Silakan masuk." } });
    } catch {
      setPesan("Server tidak menjawab. Coba lagi nanti.");
    }
  }

  let teksPesan = null;
  if (pesan !== "") {
    teksPesan = <p className="text-sm text-red-700">{pesan}</p>;
  }

  return (
    <LayoutAuth eyebrow="Pendaftaran" judul="Join via Email" deskripsi="Daftar dengan email untuk mulai belanja dan berjualan.">
      <form onSubmit={kirim} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Nama lengkap
          <input type="text" required placeholder="Rani Putri" value={nama} onChange={(e) => setNama(e.target.value)} className={kelasInput} />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Alamat email
          <input type="email" required placeholder="rani@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={kelasInput} />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-bold text-gelap">
          Kata sandi (minimal 8 karakter)
          <input type="password" required minLength={8} value={kataSandi} onChange={(e) => setKataSandi(e.target.value)} className={kelasInput} />
        </label>
        <button type="submit" className="mt-2 h-10 rounded-[8px] bg-utama text-[13px] font-bold text-white hover:bg-sekunder">
          Daftar via Email
        </button>
        {teksPesan}
      </form>
      <Link to="/masuk" className="mt-6 inline-block text-[13px] font-bold text-utama">← Kembali ke Login</Link>
    </LayoutAuth>
  );
}

export default HalamanDaftar;