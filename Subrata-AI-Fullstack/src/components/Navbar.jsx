import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Button } from "./Button";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Solutions", "/solutions"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b-4 border-[#FF3AF2] bg-[#0D0D1A]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="font-[Outfit] text-xl font-black tracking-tight text-white">
          SUBRATA<span className="text-[#00F5D4]">AI</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href], i) => (
            <NavLink key={href} to={href} className={({isActive}) => `text-xs font-black uppercase tracking-widest transition hover:text-[#FF3AF2] ${isActive ? "text-[#00F5D4]" : "text-white"}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/signin" className="text-xs font-black uppercase tracking-widest text-white hover:text-[#FFE600]">Sign In</Link>
          <Link to="/signup"><Button className="min-h-11 px-6 py-2 text-[11px]">Sign Up</Button></Link>
        </div>
        <button aria-label="Toggle navigation" className="text-white md:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && (
        <nav className="border-t-4 border-[#FFE600] bg-[#0D0D1A] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map(([label, href]) => <Link onClick={()=>setOpen(false)} key={href} to={href} className="font-black uppercase tracking-widest text-white">{label}</Link>)}
            <Link to="/signin" onClick={()=>setOpen(false)} className="font-black uppercase tracking-widest text-[#00F5D4]">Sign In</Link>
            <Link to="/signup" onClick={()=>setOpen(false)}><Button className="w-full">Sign Up</Button></Link>
          </div>
        </nav>
      )}
    </header>
  );
}