export default function PatternBackground({ variant = "mesh" }) {
  const patterns = {
    mesh: "bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,58,242,.16),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(0,245,212,.14),transparent_50%),radial-gradient(ellipse_at_50%_50%,rgba(123,47,255,.12),transparent_60%)]",
    dots: "bg-[radial-gradient(circle,#FF3AF2_1px,transparent_1px)] bg-[length:24px_24px]",
    stripes: "bg-[repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(255,230,0,.06)_12px,rgba(255,230,0,.06)_24px)]",
    checker: "bg-[conic-gradient(from_90deg_at_1px_1px,transparent_90deg,rgba(0,245,212,.06)_0)] bg-[length:42px_42px]",
  };
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${patterns[variant]}`} />
  );
}