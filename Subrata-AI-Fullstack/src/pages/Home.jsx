import { ArrowRight, BrainCircuit, Bot, Sparkles, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import ScrollReveal from "../components/ScrollReveal";

const features=[
  ["pink",BrainCircuit,"AI Applications","Intelligent products designed around real users and real problems."],
  ["cyan",Workflow,"Automation","Faster workflows that remove repetitive work and unlock productivity."],
  ["yellow",Bot,"AI Agents","Goal-oriented systems that reason through tasks and coordinate workflows."],
];

export default function Home(){
 return <main>
  <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32">
    <PatternBackground variant="dots"/><FloatingShapes/>
    <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
      <div className="relative z-10">
        <div className="mb-6 inline-flex rotate-[-2deg] border-4 border-[#FFE600] bg-[#FF3AF2] px-5 py-2 text-xs font-black uppercase tracking-widest text-[#0D0D1A] shadow-[7px_7px_0_#00F5D4]">AI / DIGITAL INTELLIGENCE</div>
        <h1 className="font-[Outfit] text-6xl font-black uppercase leading-[.88] tracking-tighter text-white sm:text-8xl lg:text-[8.5rem]">
          MAKE<br/><span className="text-[#FF3AF2] [text-shadow:4px_4px_0_#7B2FFF,8px_8px_0_#00F5D4]">AI</span><br/>
          <span className="animate-gradient bg-[linear-gradient(90deg,#FF3AF2,#00F5D4,#FFE600,#FF3AF2)] bg-[length:300%_100%] bg-clip-text text-transparent">LOUD.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">Subrata AI creates expressive intelligent products, automation and digital experiences that turn ambitious ideas into something people remember.</p>
        <div className="mt-9 flex flex-wrap gap-5">
          <Link to="/solutions"><Button>Explore AI <ArrowRight size={18}/></Button></Link>
          <Link to="/contact"><Button variant="secondary">Start a Project</Button></Link>
        </div>
      </div>
      <div className="relative mx-auto h-[430px] w-full max-w-[500px]">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-float rounded-full border-8 border-[#00F5D4] bg-[#2D1B4E] shadow-[0_0_40px_rgba(255,58,242,.6),0_0_80px_rgba(0,245,212,.35),14px_14px_0_#FFE600]">
          <div className="grid h-full place-items-center">
            <span className="font-[Outfit] text-6xl font-black text-white [text-shadow:3px_3px_0_#FF3AF2]">AI</span>
          </div>
        </div>
        <div className="absolute inset-8 animate-spin-slow rounded-[45%] border-4 border-dashed border-[#FF3AF2]"/>
        <div className="absolute inset-16 animate-spin-slow rounded-[40%] border-4 border-dotted border-[#FFE600]" style={{animationDirection:"reverse"}}/>
        <div className="absolute bottom-5 left-3 rotate-[-6deg] border-4 border-[#FF6B35] bg-[#0D0D1A] px-5 py-3 font-black text-white shadow-[7px_7px_0_#7B2FFF]">FUTURE ↑</div>
      </div>
    </div>
  </section>

  <section className="relative px-6 py-24">
    <PatternBackground variant="stripes"/>
    <div className="mx-auto grid max-w-7xl grid-cols-2 border-y-8 border-[#FFE600] py-8 md:grid-cols-4">
      {[["150+","AI PROJECTS"],["42+","CLIENTS"],["18+","COUNTRIES"],["99%","ENERGY"]].map(([n,l],i)=><div key={l} className={`p-5 text-center ${i%2?"border-l-4 border-dashed border-[#FF3AF2]":""}`}><b className="block text-4xl font-black text-[#00F5D4] md:text-5xl">{n}</b><span className="text-xs font-black tracking-widest text-white/70">{l}</span></div>)}
    </div>
  </section>

  <section className="relative px-6 py-28">
    <PatternBackground variant="checker"/>
    <FloatingShapes/>
    <div className="mx-auto max-w-7xl">
      <ScrollReveal><div className="mb-14 max-w-3xl"><div className="mb-4 text-sm font-black uppercase tracking-[.3em] text-[#FFE600]">01 / WHAT WE BUILD</div><h2 className="font-[Outfit] text-5xl font-black uppercase leading-none tracking-tighter text-white md:text-7xl">TECH THAT <span className="text-[#00F5D4] [text-shadow:2px_2px_0_#7B2FFF]">FEELS</span> HUMAN.</h2></div></ScrollReveal>
      <div className="grid gap-8 md:grid-cols-3">
        {features.map(([color,Icon,title,text],i)=><ScrollReveal key={title} className={i===1?"md:translate-y-8":""}><Card color={color}><Icon className="mb-10 h-14 w-14 text-[#00F5D4]" strokeWidth={3}/><h3 className="text-3xl font-black uppercase text-white [text-shadow:2px_2px_0_#7B2FFF]">{title}</h3><p className="mt-4 text-white/75">{text}</p><Link to="/solutions" className="mt-8 inline-flex font-black uppercase tracking-widest text-[#FFE600]">Explore →</Link></Card></ScrollReveal>)}
      </div>
    </div>
  </section>

  <section className="relative overflow-hidden border-y-8 border-[#FF3AF2] bg-[#2D1B4E]/50 px-6 py-28 text-center">
    <div aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-black text-[14rem] text-[#FF3AF2]/5">WOW</div>
    <Sparkles className="mx-auto mb-5 h-14 w-14 animate-bounce-subtle text-[#FFE600]"/>
    <h2 className="font-[Outfit] text-5xl font-black uppercase tracking-tighter text-white md:text-8xl">BUILD <span className="text-[#FF3AF2]">SOMETHING</span><br/>UNFORGETTABLE.</h2>
    <Link to="/contact" className="mt-10 inline-block"><Button>Let's Build <ArrowRight/></Button></Link>
  </section>
 </main>
}