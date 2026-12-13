import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import RuteTerlindungi from "./components/RuteTerlindungi.jsx";
import HalamanBeranda from "./pages/HalamanBeranda.jsx";
import HalamanKatalog from "./pages/HalamanKatalog.jsx";
import HalamanDetail from "./pages/HalamanDetail.jsx";
import HalamanFavorit from "./pages/HalamanFavorit.jsx";
import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";

function App() {
  return (
    <div className="min-h-screen bg-latar text-gelap">
      <header>
        <Navbar />
      </header>
      <main className="max-w-[1248px] mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<HalamanBeranda />} />
          <Route path="/produk" element={<HalamanKatalog />} />
          <Route path="/produk/:id" element={<HalamanDetail />} />
          {/* Favorit hanya untuk yang sudah masuk */}
          <Route path="/favorit" element={<RuteTerlindungi><HalamanFavorit /></RuteTerlindungi>} />
          <Route path="/masuk" element={<HalamanMasuk />} />
          <Route path="/daftar" element={<HalamanDaftar />} />
          <Route path="*" element={<HalamanTidakDitemukan />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;