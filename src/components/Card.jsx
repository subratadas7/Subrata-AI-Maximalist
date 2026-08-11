import { cva } from "class-variance-authority";
import { cn } from "../lib/utils";

const card = cva(
  "relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:rotate-1",
  { variants: { color: {
    pink: "border-4 border-[#FF3AF2] bg-[#2D1B4E]/80 shadow-[8px_8px_0_#FFE600,16px_16px_0_#00F5D4,0_0_35px_rgba(255,58,242,.25)]",
    cyan: "border-4 border-[#00F5D4] bg-[#2D1B4E]/80 shadow-[8px_8px_0_#FF6B35,16px_16px_0_#FF3AF2,0_0_35px_rgba(0,245,212,.25)]",
    yellow: "border-4 border-[#FFE600] bg-[#2D1B4E]/80 shadow-[8px_8px_0_#FF3AF2,16px_16px_0_#7B2FFF,0_0_35px_rgba(255,230,0,.18)]",
    orange: "border-4 border-[#FF6B35] bg-[#2D1B4E]/80 shadow-[8px_8px_0_#7B2FFF,16px_16px_0_#00F5D4,0_0_35px_rgba(255,107,53,.2)]",
  }}}
);

export function Card({color="pink",className="",children}) {
  return <article className={cn(card({color}),className)}>{children}</article>;
}