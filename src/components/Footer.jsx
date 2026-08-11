import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="border-t-8 border-[#00F5D4] bg-[#0D0D1A] px-6 py-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
      <b className="text-xl font-black">SUBRATA<span className="text-[#FF3AF2]">AI</span></b>
      <span className="text-sm text-white/60">© 2026 Subrata AI</span>
      <div className="flex gap-5 text-xs font-black uppercase tracking-widest">
        <Link to="/about" className="hover:text-[#FFE600]">About</Link>
        <Link to="/contact" className="hover:text-[#00F5D4]">Contact</Link>
      </div>
    </div>
  </footer>;
}