import { useEffect, useState } from "react";

export default function Cursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (e) => setPoint({ x: e.clientX, y: e.clientY });
    const enter = () => setActive(true);
    const leave = () => setActive(false);
    window.addEventListener("mousemove", move);
    const nodes = document.querySelectorAll("a,button,input,textarea");
    nodes.forEach((n) => {
      n.addEventListener("mouseenter", enter);
      n.addEventListener("mouseleave", leave);
    });
    return () => {
      window.removeEventListener("mousemove", move);
      nodes.forEach((n) => {
        n.removeEventListener("mouseenter", enter);
        n.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#00F5D4]" style={{left:point.x,top:point.y}} />
      <div
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#FF3AF2] transition-all duration-200 ${active ? "h-14 w-14 rotate-45 bg-[#FF3AF2]/10" : "h-9 w-9 rotate-12"}`}
        style={{left:point.x,top:point.y}}
      />
    </div>
  );
}