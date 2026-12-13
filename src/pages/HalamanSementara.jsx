// Pengganti sampai halaman aslinya dibuat. judul datang lewat props.
function HalamanSementara({ judul }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gelap">{judul}</h2>
      <p className="text-abu">Halaman ini belum dibuat.</p>
    </div>
  );
}

export default HalamanSementara;