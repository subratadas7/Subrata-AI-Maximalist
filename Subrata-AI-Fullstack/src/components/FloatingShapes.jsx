import { Sparkles, Star, Zap, Circle, Square } from "lucide-react";

const shapes = [
  [Sparkles, "left-[5%] top-[14%] text-[#FF3AF2] animate-float", "h-10 w-10"],
  [Star, "right-[8%] top-[20%] text-[#FFE600] animate-wiggle", "h-12 w-12"],
  [Zap, "left-[12%] bottom-[20%] text-[#00F5D4] animate-bounce-subtle", "h-9 w-9"],
  [Circle, "right-[16%] bottom-[15%] text-[#7B2FFF] animate-spin-slow", "h-16 w-16"],
  [Square, "left-[45%] top-[8%] text-[#FF6B35] animate-float-reverse", "h-7 w-7"],
];

export default function FloatingShapes() {
  return (
    <>
      {shapes.map(([Icon, pos, size], i) => (
        <Icon key={i} aria-hidden="true" className={`pointer-events-none absolute ${pos} ${size} opacity-80`} strokeWidth={3} />
      ))}
    </>
  );
}