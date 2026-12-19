import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext.jsx";
import { ALAMAT_KERANJANG } from "./alamat.js";

const KeranjangContext = createContext(null);

export function KeranjangProvider({ children }) {
  const { token } = useAuth();
  const [daftarKeranjang, setDaftarKeranjang] = useState([]);
  const [status, setStatus] = useState("memuat");

  async function ambilKeranjang() {
    if (!token) {
      setDaftarKeranjang([]);
      setStatus("berhasil");
      return;
    }
    try {
      const respon = await fetch(ALAMAT_KERANJANG, {
        headers: { Authorization: "Bearer " + token },
      });
      const hasil = await respon.json();
      if (!respon.ok) {
        throw new Error(hasil.message);
      }
      setDaftarKeranjang(hasil.data.items);
      setStatus("berhasil");
    } catch {
      setStatus("gagal");
    }
  }

  useEffect(() => {
    setStatus("memuat");
    ambilKeranjang();
  }, [token]);

  function sudahDiKeranjang(id) {
    return daftarKeranjang.some((k) => k.product_id === id);
  }

  async function tambahKeKeranjang(idProduk) {
    try {
      const respon = await fetch(ALAMAT_KERANJANG, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ product_id: idProduk }),
      });
      const hasil = await respon.json();
      if (!respon.ok) {
        return { berhasil: false, pesan: hasil.message };
      }

      await ambilKeranjang();
      return { berhasil: true, pesan: hasil.message };
    } catch {
      return { berhasil: false, pesan: "Server tidak menjawab." };
    }
  }

  async function hapusDariKeranjang(idProduk) {
    const sebelumnya = daftarKeranjang;
    setDaftarKeranjang(daftarKeranjang.filter((k) => k.product_id !== idProduk));
    try {
      const respon = await fetch(ALAMAT_KERANJANG + "/" + idProduk, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      if (!respon.ok) {
        setDaftarKeranjang(sebelumnya);
      }
    } catch {
      setDaftarKeranjang(sebelumnya);
    }
  }

  const nilai = {
    daftarKeranjang: daftarKeranjang,
    status: status,
    sudahDiKeranjang: sudahDiKeranjang,
    tambahKeKeranjang: tambahKeKeranjang,
    hapusDariKeranjang: hapusDariKeranjang,
  };
  return <KeranjangContext value={nilai}>{children}</KeranjangContext>;
}

export function useKeranjang() {
  return useContext(KeranjangContext);
}