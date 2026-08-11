import { Mail, MapPin, Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "../components/Button";
import PatternBackground from "../components/PatternBackground";
import FloatingShapes from "../components/FloatingShapes";
import ScrollReveal from "../components/ScrollReveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative px-6 pb-24 pt-36">
      <PatternBackground variant="mesh" />
      <FloatingShapes />

      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-16 max-w-5xl">
            <div className="mb-5 text-sm font-black uppercase tracking-[.3em] text-[#FF6B35]">
              04 / CONTACT
            </div>

            <h1 className="font-[Outfit] text-6xl font-black uppercase leading-[.9] tracking-tighter text-white md:text-8xl">
              HAVE AN IDEA?
              <br />
              <span className="text-[#FF3AF2] [text-shadow:3px_3px_0_#00F5D4]">
                LET&apos;S BUILD IT.
              </span>
            </h1>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <ScrollReveal>
            <div className="space-y-6">
              <div className="border-4 border-[#FFE600] bg-[#2D1B4E]/80 p-7 shadow-[8px_8px_0_#FF3AF2]">
                <Mail className="mb-4 text-[#00F5D4]" />

                <b className="text-xl font-black text-white">
                  EMAIL
                </b>

                <p className="mt-2 text-white/70">
                  hello@subrata.ai
                </p>
              </div>

              <div className="border-4 border-dashed border-[#00F5D4] bg-[#2D1B4E]/80 p-7 shadow-[8px_8px_0_#FF6B35]">
                <MapPin className="mb-4 text-[#FF3AF2]" />

                <b className="text-xl font-black text-white">
                  STUDIO
                </b>

                <p className="mt-2 text-white/70">
                  Digital-first · Worldwide
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                e.currentTarget.reset();
              }}
              className="space-y-5 border-8 border-[#FF3AF2] bg-[#2D1B4E]/70 p-7 shadow-[12px_12px_0_#FFE600] md:p-10"
            >
              {[
                "Your name",
                "Email address",
                "Project type",
              ].map((x) => (
                <input
                  key={x}
                  required
                  placeholder={x}
                  className="h-16 w-full rounded-full border-4 border-[#00F5D4] bg-[#0D0D1A]/80 px-6 text-lg font-bold text-white outline-none placeholder:text-white/40 focus:border-[#FFE600] focus:shadow-[0_0_25px_rgba(255,230,0,.3)]"
                />
              ))}

              <textarea
                required
                rows="6"
                name="message"
                placeholder="Tell us about your project..."
                className="w-full rounded-2xl border-4 border-[#FF6B35] bg-[#0D0D1A]/80 p-6 text-lg font-bold text-white outline-none placeholder:text-white/40 focus:border-[#FF3AF2]"
              />

              <Button type="submit">
                Send Message
                <Send size={18} />
              </Button>

              {sent && (
                <p className="font-black uppercase tracking-widest text-[#00F5D4]">
                  ✓ Message received — demo form ready for backend integration.
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>

        <div className="mt-20 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-[#FFE600]" />
        </div>
      </div>
    </main>
  );
}
