import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "../components/Button";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import { api } from "../lib/api";

export default function SignUp(){
 const [message,setMessage]=useState("");
 const [loading,setLoading]=useState(false);
 const navigate=useNavigate();

 async function submit(e){
   e.preventDefault();
   setMessage("");
   setLoading(true);
   const form=new FormData(e.currentTarget);
   try{
     const data=await api.signup({
       name:form.get("name"),
       email:form.get("email"),
       password:form.get("password")
     });
     localStorage.setItem("subrata_token",data.token);
     localStorage.setItem("subrata_user",JSON.stringify(data.user));
     navigate("/");
   }catch(err){
     setMessage(err.message);
   }finally{setLoading(false);}
 }

 return <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#0D0D1A] px-6 py-20">
  <PatternBackground variant="dots"/><FloatingShapes/>
  <section className="w-full max-w-lg border-8 border-[#FF3AF2] bg-[#2D1B4E]/90 p-8 shadow-[12px_12px_0_#00F5D4,24px_24px_0_#FFE600] backdrop-blur-xl md:p-12">
   <Link to="/" className="text-xl font-black text-white">SUBRATA<span className="text-[#00F5D4]">AI</span></Link>
   <div className="mt-10 text-xs font-black uppercase tracking-[.3em] text-[#00F5D4]">CREATE YOUR ACCOUNT</div>
   <h1 className="mt-4 text-5xl font-black uppercase leading-none text-white">JOIN THE <span className="text-[#FF3AF2]">FUTURE.</span></h1>
   <form onSubmit={submit} className="mt-8 space-y-5">
    <input name="name" required placeholder="Full name" className="h-16 w-full rounded-full border-4 border-[#FFE600] bg-[#0D0D1A] px-6 font-bold text-white outline-none focus:border-[#00F5D4]"/>
    <input name="email" required type="email" placeholder="Email" className="h-16 w-full rounded-full border-4 border-[#00F5D4] bg-[#0D0D1A] px-6 font-bold text-white outline-none focus:border-[#FF3AF2]"/>
    <input name="password" required minLength="6" type="password" placeholder="Password (6+ characters)" className="h-16 w-full rounded-full border-4 border-[#7B2FFF] bg-[#0D0D1A] px-6 font-bold text-white outline-none focus:border-[#FFE600]"/>
    <label className="flex gap-3 text-sm text-white/75"><input required type="checkbox" className="mt-1 accent-[#FF3AF2]"/> I agree to the terms and privacy policy.</label>
    <Button disabled={loading} type="submit" className="w-full">{loading ? "Creating..." : "Create Account"}</Button>
   </form>
   {message&&<p className="mt-5 font-black text-[#FF6B35]">{message}</p>}
   <p className="mt-7 text-center text-white/70">Already have an account? <Link className="font-black text-[#FFE600]" to="/signin">Sign in</Link></p>
   <Link className="mt-5 block text-center text-xs font-black uppercase tracking-widest text-white/50" to="/">← Back home</Link>
  </section>
 </main>
}
