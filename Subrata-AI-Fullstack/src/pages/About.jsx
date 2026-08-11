import { Rocket, Target, Eye, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import ScrollReveal from "../components/ScrollReveal";

export default function About(){
 return <main className="relative px-6 pb-24 pt-36"><PatternBackground variant="mesh"/><FloatingShapes/>
  <div className="mx-auto max-w-7xl">
    <ScrollReveal><div className="mb-20 max-w-5xl"><div className="mb-5 text-sm font-black uppercase tracking-[.3em] text-[#FF3AF2]">ABOUT SUBRATA AI</div><h1 className="font-[Outfit] text-6xl font-black uppercase leading-[.9] tracking-tighter text-white md:text-8xl">BUILDING THE NEXT LAYER OF <span className="text-[#FFE600] [text-shadow:3px_3px_0_#FF3AF2]">INTELLIGENCE.</span></h1><p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/80">We believe AI should remove complexity, not create it. Subrata AI focuses on useful, expressive and responsible intelligent experiences.</p></div></ScrollReveal>
    <div className="grid gap-8 md:grid-cols-3">
      {[["pink",Rocket,"MISSION","Turn ambitious ideas into useful intelligent products."],["cyan",Target,"VISION","Make advanced technology feel natural and exciting."],["yellow",Eye,"APPROACH","Design, engineer, measure and evolve without losing the human side."]].map(([c,I,t,d])=><ScrollReveal key={t}><Card color={c}><I className="mb-8 h-14 w-14 text-[#00F5D4]"/><h2 className="text-3xl font-black uppercase text-white">{t}</h2><p className="mt-4 text-white/75">{d}</p></Card></ScrollReveal>)}
    </div>
    <ScrollReveal className="mt-24"><div className="relative overflow-hidden border-8 border-[#00F5D4] bg-[#0D0D1A] p-8 shadow-[12px_12px_0_#FF3AF2] md:p-14"><PatternBackground variant="dots"/><div className="relative grid gap-10 md:grid-cols-2"><div><div className="text-sm font-black uppercase tracking-[.3em] text-[#FFE600]">OUR PROCESS</div><h2 className="mt-4 text-5xl font-black uppercase text-white">DISCOVER → BUILD → <span className="text-[#FF6B35]">EVOLVE</span></h2></div><div className="space-y-7">{["Understand the problem","Prototype and engineer","Measure and improve"].map((x,i)=><div key={x} className="border-b-4 border-dashed border-[#FF3AF2] pb-5"><b className="text-[#00F5D4]">0{i+1}</b><h3 className="text-2xl font-black uppercase text-white">{x}</h3></div>)}</div></div></div></ScrollReveal>
    <div className="mt-20 text-center"><Link to="/contact"><Button>Work With Us <Sparkles/></Button></Link></div>
  </div>
 </main>
}