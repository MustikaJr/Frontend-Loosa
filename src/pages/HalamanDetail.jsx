import { useParams } from "react-router";

function HalamanDetail() {
  // :id di alamat (misalnya /produk/7) dibaca lewat useParams.
  const { id } = useParams();
  return <h2 className="text-2xl font-bold text-utama">Detail Produk nomor {id}</h2>;
}

export default HalamanDetail;