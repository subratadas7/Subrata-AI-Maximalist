import { Bot, BrainCircuit, Eye, MessageCircle, Workflow, Compass, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import ScrollReveal from "../components/ScrollReveal";

const items=[
 ["pink",BrainCircuit,"AI Applications","Custom AI products, assistants and intelligent workflows."],
 ["cyan",Workflow,"AI Automation","Connect tools, reduce repetitive tasks and accelerate operations."],
 ["yellow",MessageCircle,"Conversational AI","Natural language experiences for support and knowledge."],
 ["orange",Eye,"Computer Vision","Turn images and video into useful signals."],
 ["pink",Bot,"AI Agents","Goal-oriented systems that reason through complex tasks."],
 ["cyan",Compass,"AI Strategy","Find high-value opportunities and build a practical roadmap."],
];

export default function Solutions(){
 return <main className="relative px-6 pb-24 pt-36"><PatternBackground variant="stripes"/><FloatingShapes/>
  <div className="mx-auto max-w-7xl">
   <ScrollReveal><div className="mb-16 max-w-5xl"><div className="mb-5 text-sm font-black uppercase tracking-[.3em] text-[#00F5D4]">02 / AI SOLUTIONS</div><h1 className="font-[Outfit] text-6xl font-black uppercase leading-[.9] tracking-tighter text-white md:text-8xl">TOOLS FOR A MORE <span className="text-[#FF3AF2] [text-shadow:3px_3px_0_#FFE600]">INTELLIGENT</span> WORLD.</h1></div></ScrollReveal>
   <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
    {items.map(([c,I,t,d],i)=><ScrollReveal key={t} className={i%3===1?"lg:translate-y-10":i%3===2?"lg:-translate-y-5":""}><Card color={c}><div className="mb-8 flex items-center justify-between"><I className="h-14 w-14 text-[#00F5D4]" strokeWidth={3}/><span className="text-4xl font-black text-[#FF3AF2]/40">0{i+1}</span></div><h2 className="text-3xl font-black uppercase text-white [text-shadow:2px_2px_0_#7B2FFF]">{t}</h2><p className="mt-4 text-white/75">{d}</p><Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-black uppercase tracking-widest text-[#FFE600]">Build it <ArrowUpRight size={18}/></Link></Card></ScrollReveal>)}
   </div>
   <div className="mt-24 text-center"><Link to="/contact"><Button>Start Your AI Project</Button></Link></div>
  </div>
 </main>
}