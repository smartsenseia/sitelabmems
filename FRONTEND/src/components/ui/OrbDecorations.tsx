export function OrbDecorations({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo opacity-10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-coral opacity-10 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-lime opacity-5 blur-2xl" />
    </div>
  );
}

export function OrganicCircle({
  size = 200,
  color = "#6B5CE7",
  opacity = 0.08,
  blur = 60,
  className = "",
}: {
  size?: number;
  color?: string;
  opacity?: number;
  blur?: number;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: color,
        opacity,
        filter: `blur(${blur}px)`,
      }}
    />
  );
}
