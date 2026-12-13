import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_DAFTAR } from "../alamat.js";

function HalamanDaftar() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [noHp, setNoHp] = useState("");
  const [pesan, setPesan] = useState("");
  const navigate = useNavigate();

  async function kirim(e) {
    e.preventDefault();
    setPesan("");
    try {
      const respon = await fetch(ALAMAT_DAFTAR, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nama, email: email, password: kataSandi, phone: noHp }),
      });
      const hasil = await respon.json();
      if (!respon.ok) {
        setPesan(hasil.message);
        return;
      }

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
    <section className="max-w-sm">
      <h2 className="mb-4 text-2xl font-bold text-gelap">Daftar</h2>
      <form onSubmit={kirim} className="flex flex-col gap-3 p-5 bg-white border border-permukaan rounded-lg">
        <label className="flex flex-col gap-1 text-sm">
          Nama lengkap
          <input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} className="px-3 py-2 border border-permukaan rounded-lg" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="px-3 py-2 border border-permukaan rounded-lg" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Kata sandi (minimal 8 karakter)
          <input type="password" required minLength={8} value={kataSandi} onChange={(e) => setKataSandi(e.target.value)} className="px-3 py-2 border border-permukaan rounded-lg" />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          No. HP (boleh dikosongkan)
          <input type="tel" value={noHp} onChange={(e) => setNoHp(e.target.value)} className="px-3 py-2 border border-permukaan rounded-lg" />
        </label>
        <button type="submit" className="px-4 py-2 rounded-lg bg-utama text-white hover:bg-sekunder">Daftar</button>
        {teksPesan}
      </form>
      <p className="mt-3 text-sm">Sudah punya akun? <Link to="/masuk" className="text-sekunder underline">Masuk</Link></p>
    </section>
  );
}

export default HalamanDaftar;