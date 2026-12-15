import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext.jsx";
import { ALAMAT_FAVORIT } from "./alamat.js";

const FavoritContext = createContext(null);

export function FavoritProvider({ children }) {
  const { token } = useAuth();
  const [daftarFavorit, setDaftarFavorit] = useState([]);
  const [status, setStatus] = useState("memuat");


  useEffect(() => {
    async function ambilFavorit() {
      if (!token) {
        setDaftarFavorit([]);
        setStatus("berhasil");
        return;
      }
      setStatus("memuat");
      try {
        const respon = await fetch(ALAMAT_FAVORIT, {
          headers: { Authorization: "Bearer " + token },
        });
        const hasil = await respon.json();
        if (!respon.ok) {
          throw new Error(hasil.message);
        }
        setDaftarFavorit(hasil.data);
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }
    ambilFavorit();
  }, [token]);

  function sudahFavorit(id) {
    return daftarFavorit.some((f) => f.product_id === id);
  }

  async function ubahFavorit(item) {
    const sebelumnya = daftarFavorit;
    const sudah = sudahFavorit(item.id);
    if (sudah) {
      setDaftarFavorit(daftarFavorit.filter((f) => f.product_id !== item.id));
    } else {
      setDaftarFavorit([{ ...item, product_id: item.id }, ...daftarFavorit]);
    }
    try {
      let respon;
      if (sudah) {
        respon = await fetch(ALAMAT_FAVORIT + "/" + item.id, {
          method: "DELETE",
          headers: { Authorization: "Bearer " + token },
        });
      } else {
        respon = await fetch(ALAMAT_FAVORIT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
          body: JSON.stringify({ product_id: item.id }),
        });
      }
      if (!respon.ok) {
        setDaftarFavorit(sebelumnya);
      }
    } catch {
      setDaftarFavorit(sebelumnya);
    }
  }

  const nilai = {
    daftarFavorit: daftarFavorit,
    status: status,
    sudahFavorit: sudahFavorit,
    ubahFavorit: ubahFavorit,
  };
  return <FavoritContext value={nilai}>{children}</FavoritContext>;
}

export function useFavorit() {
  return useContext(FavoritContext);
}