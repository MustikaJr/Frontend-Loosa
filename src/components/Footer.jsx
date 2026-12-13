import logo from "../assets/logo-loosa.png";

function Footer() {
  return (
    <footer className="px-6">
      <div className="max-w-[1248px] mx-auto py-6 border-t border-permukaan flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Loosa" className="h-[34px]" />
          <p className="text-[13px] font-semibold text-abu">
            Pasar preloved lokal / Padang, Sumatera Barat
          </p>
        </div>
        <p className="text-xs font-semibold text-abu">© LOOSA 2026</p>
      </div>
    </footer>
  );
}

export default Footer;