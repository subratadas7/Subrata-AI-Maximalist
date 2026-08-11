import { cva } from "class-variance-authority";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-black uppercase tracking-widest transition-all duration-300 focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#00F5D4] focus-visible:outline-offset-4 active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#FF3AF2] via-[#7B2FFF] to-[#00F5D4] bg-[length:220%_100%] text-white border-4 border-[#FFE600] shadow-[0_0_28px_rgba(255,58,242,.45),8px_8px_0_#FFE600,16px_16px_0_#FF3AF2] hover:scale-105 hover:bg-[position:100%_50%] hover:shadow-[0_0_45px_rgba(0,245,212,.55),10px_10px_0_#FFE600,20px_20px_0_#FF3AF2]",
        secondary:
          "border-4 border-dashed border-[#00F5D4] bg-[#2D1B4E]/70 text-white hover:scale-105 hover:border-solid hover:bg-[#00F5D4] hover:text-[#0D0D1A]",
        outline:
          "border-4 border-[#FF6B35] bg-[#2D1B4E]/60 text-white shadow-[8px_8px_0_#7B2FFF,16px_16px_0_#FF3AF2] hover:-translate-y-1 hover:shadow-[10px_10px_0_#7B2FFF,20px_20px_0_#FF3AF2]",
        ghost:
          "border-b-4 border-[#FF3AF2] rounded-none px-3 text-white hover:scale-105 hover:bg-[#FF3AF2]/10",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export function Button({ className, variant, ...props }) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export { buttonVariants };