export default function Logo({
  className = "",
  light = false,
  size = "md",
}: {
  className?: string;
  light?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const heights = {
    sm: "h-7",
    md: "h-10",
    lg: "h-14",
  };

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <img
        src="/logo.png"
        alt="Regenvelle"
        className={`${heights[size]} w-auto object-contain transition-transform duration-300 hover:scale-105`}
        loading="eager"
      />
      <span
        className="text-[1.35rem] font-semibold tracking-[0.28em]"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: light ? "#f6f1e9" : "#2b3a2f",
        }}
      >
        REGENVELLE
      </span>
    </span>
  );
}