import { Routes, Route } from "react-router";
import Navbar from "./components/navbar.jsx";
import HalamanBeranda from "./pages/HalamanBeranda.jsx";
import HalamanKatalog from "./pages/HalamanKatalog.jsx";
import HalamanDetail from "./pages/HalamanDetail.jsx";
import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";

// App hanya kerangka: Navbar dan footer tampil di semua halaman,
// bagian tengahnya berganti mengikuti alamat.
function App() {
  return (
    <div className="min-h-screen bg-permukaan text-gray-900">
      <header>
        <Navbar />
      </header>
      <main className="max-w-5xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<HalamanBeranda />} />
          <Route path="/produk" element={<HalamanKatalog />} />
          {/* :id artinya "bagian ini boleh berisi apa saja", misalnya /produk/1 atau /produk/7 */}
          <Route path="/produk/:id" element={<HalamanDetail />} />
          <Route path="/masuk" element={<HalamanMasuk />} />
          <Route path="/daftar" element={<HalamanDaftar />} />
          {/* Tanda * menangkap semua alamat yang tidak cocok dengan baris di atasnya */}
          <Route path="*" element={<HalamanTidakDitemukan />} />
        </Routes>
      </main>
      <footer className="px-6 py-6 text-center text-sm text-sekunder border-t border-aksen">
        <p>Loosa, tempat preloved untuk mahasiswa</p>
      </footer>
    </div>
  );
}

export default App;