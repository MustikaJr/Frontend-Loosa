import { Routes, Route, useLocation } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import RuteTerlindungi from "./components/RuteTerlindungi.jsx";
import HalamanLanding from "./pages/HalamanLanding.jsx";
import HalamanBeranda from "./pages/HalamanBeranda.jsx";
import HalamanKatalog from "./pages/HalamanKatalog.jsx";
import HalamanDetail from "./pages/HalamanDetail.jsx";
import HalamanFavorit from "./pages/HalamanFavorit.jsx";
import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanLupaPassword from "./pages/HalamanlupaPassword.jsx";
import HalamanEmailTerkirim from "./pages/HalamanEmailTerkirim.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";
import HalamanKeranjang from "./pages/HalamanKeranjang.jsx";

const halamanPenuh = ["/", "/masuk", "/daftar", "/lupa-password", "/lupa-password/terkirim"];

function App() {
  const location = useLocation();

  if (halamanPenuh.includes(location.pathname)) {
    return (
      <Routes>
        <Route path="/" element={<HalamanLanding />} />
        <Route path="/masuk" element={<HalamanMasuk />} />
        <Route path="/daftar" element={<HalamanDaftar />} />
        <Route path="/lupa-password" element={<HalamanLupaPassword />} />
        <Route path="/lupa-password/terkirim" element={<HalamanEmailTerkirim />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-latar text-gelap">
      <header>
        <Navbar />
      </header>
      <main className="max-w-[1248px] mx-auto px-6 py-8">
        <Routes>
          <Route path="/beranda" element={<HalamanBeranda />} />
          <Route path="/produk" element={<HalamanKatalog />} />
          <Route path="/produk/:id" element={<HalamanDetail />} />
          <Route path="/favorit" element={<RuteTerlindungi><HalamanFavorit /></RuteTerlindungi>} />
          <Route path="/keranjang" element={<RuteTerlindungi><HalamanKeranjang /></RuteTerlindungi>} />
          <Route path="*" element={<HalamanTidakDitemukan />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;