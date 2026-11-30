import { useRef, useState } from "react";

interface Props {
  before: string;
  after: string;
  alt?: string;
}

export default function BeforeAfterSlider({ before, after, alt = "" }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <div
      ref={ref}
      className="relative w-full h-full select-none overflow-hidden rounded-lg cursor-ew-resize touch-none"
      onMouseDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <img src={after} alt={`Depois ${alt}`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={`Antes ${alt}`}
          className="absolute inset-0 h-full object-cover"
          style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }}
          loading="lazy"
        />
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 px-2 py-1 text-[10px] tracking-[0.2em] uppercase bg-background/80 backdrop-blur-sm rounded font-body">
        Antes
      </span>
      <span className="absolute top-3 right-3 px-2 py-1 text-[10px] tracking-[0.2em] uppercase bg-primary/90 text-primary-foreground rounded font-body">
        Depois
      </span>

      {/* Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-primary pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-primary glow-shadow flex items-center justify-center text-primary-foreground text-xs">
          ⇆
        </div>
      </div>
    </div>
  );
}
