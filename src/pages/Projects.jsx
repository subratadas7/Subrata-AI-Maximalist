import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import ScrollReveal from "../components/ScrollReveal";
import { Button } from "../components/Button";

const projects=[
 ["NEURALOS","Intelligent operating platform","pink","from-[#FF3AF2]/50 via-[#7B2FFF]/20 to-[#0D0D1A]"],
 ["FLOWAI","Business automation system","cyan","from-[#00F5D4]/50 via-[#7B2FFF]/20 to-[#0D0D1A]"],
 ["ECHO","Conversational intelligence","yellow","from-[#FFE600]/45 via-[#FF3AF2]/20 to-[#0D0D1A]"],
 ["VISIONX","Computer vision platform","orange","from-[#FF6B35]/50 via-[#00F5D4]/15 to-[#0D0D1A]"],
];

export default function Projects(){
 return <main className="relative px-6 pb-24 pt-36"><PatternBackground variant="checker"/><FloatingShapes/>
  <div className="mx-auto max-w-7xl">
   <ScrollReveal><div className="mb-16"><div className="mb-5 text-sm font-black uppercase tracking-[.3em] text-[#FFE600]">03 / SELECTED PROJECTS</div><h1 className="font-[Outfit] text-6xl font-black uppercase leading-[.9] tracking-tighter text-white md:text-8xl">IDEAS TURNED INTO <span className="text-[#00F5D4] [text-shadow:3px_3px_0_#FF3AF2]">INTELLIGENCE.</span></h1></div></ScrollReveal>
   <div className="grid gap-12 md:grid-cols-2">
    {projects.map(([name,desc,c,gradient],i)=><ScrollReveal key={name} className={i%2?"md:translate-y-14":""}><article className={`group overflow-hidden rounded-3xl border-8 ${c==="pink"?"border-[#FFE600]":c==="cyan"?"border-[#FF3AF2]":c==="yellow"?"border-[#00F5D4]":"border-[#7B2FFF]"} bg-[#0D0D1A] shadow-[12px_12px_0_#FF3AF2] transition-all duration-500 hover:-translate-y-3 hover:rotate-1 hover:shadow-[16px_16px_0_#00F5D4]`}>
      <div className={`relative h-80 overflow-hidden bg-gradient-to-br ${gradient}`}>
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full border-4 border-white/60 bg-white/5 backdrop-blur-md"/>
        <div className="absolute inset-10 animate-spin-slow rounded-[40%] border-4 border-dashed border-white/30"/>
        <div className="absolute inset-20 animate-spin-slow rounded-[45%] border-4 border-dotted border-white/20" style={{animationDirection:"reverse"}}/>
        <span className="absolute left-6 top-6 border-4 border-white bg-[#0D0D1A] px-4 py-2 text-xs font-black uppercase tracking-widest text-white shadow-[5px_5px_0_#FF3AF2]">AI / 0{i+1}</span>
        <span className="absolute bottom-6 left-6 font-[Outfit] text-4xl font-black uppercase text-white [text-shadow:3px_3px_0_#7B2FFF]">{name}</span>
      </div>
      <div className="flex items-center justify-between p-7"><div><h2 className="text-2xl font-black uppercase text-white">{name}</h2><p className="mt-1 text-white/60">{desc}</p></div><ArrowUpRight className="text-[#FFE600]"/></div>
    </article></ScrollReveal>)}
   </div>
   <div className="mt-24 text-center"><Sparkles className="mx-auto mb-5 h-12 w-12 text-[#FF3AF2]"/><Link to="/contact"><Button>Build The Next One</Button></Link></div>
  </div>
 </main>
}