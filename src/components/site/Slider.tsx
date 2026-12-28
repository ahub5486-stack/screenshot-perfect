import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow =
    "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-popover text-foreground shadow-card transition-opacity hover:bg-accent md:flex md:opacity-0 md:group-hover/slider:opacity-100 md:focus-visible:opacity-100";
  return (
    <div className="group/slider relative">
      <button type="button" aria-label={`Scroll ${label} left`} onClick={() => move(-1)} className={`${arrow} -left-3`}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div
        ref={ref}
        role="list"
        aria-label={label}
        className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth pb-3 pt-1"
      >
        {children}
      </div>
      <button type="button" aria-label={`Scroll ${label} right`} onClick={() => move(1)} className={`${arrow} -right-3`}>
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
