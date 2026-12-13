import { useState, useEffect } from "react";

export function useAmbilData(alamat, token) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("memuat");
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    let dibatalkan = false;

    async function ambil() {
      setStatus("memuat");
      try {
        const headers = {};
        if (token) {
          headers.Authorization = "Bearer " + token;
        }
        const respon = await fetch(alamat, { headers: headers });
        const hasil = await respon.json();
        if (dibatalkan) {
          return;
        }
        if (!respon.ok) {
          setPesan(hasil.message || "Terjadi kesalahan.");
          setStatus("gagal");
          return;
        }
        setData(hasil.data);
        setStatus("berhasil");
      } catch {
        if (!dibatalkan) {
          setPesan("Server tidak menjawab.");
          setStatus("gagal");
        }
      }
    }

    ambil();
    return () => {
      dibatalkan = true;
    };
  }, [alamat, token]);

  return { data: data, status: status, pesan: pesan };
}