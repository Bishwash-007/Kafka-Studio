import { AMark } from "@/components/brand/glyph";

/** Generated cover used until a real image is uploaded. Different per project, always on-brand. */
export function ProjectArt({ title, accent, seed }: { title: string; accent?: string | null; seed: string }) {
  const h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pinkBg = (accent ?? "#FF2E88").toLowerCase() === "#ff2e88";
  const rot = (h % 50) - 25;
  const pos = ["-right-[12%] -bottom-[18%]", "-left-[10%] -bottom-[20%]", "right-[6%] -top-[14%]"][h % 3];
  return (
    <div className={`absolute inset-0 overflow-hidden ${pinkBg ? "bg-pink text-ink" : "bg-surface text-fg"}`}>
      <div style={{ rotate: `${rot}deg` }} className={`absolute ${pos} h-[95%] w-[95%]`}>
        <AMark className={`h-full w-full ${pinkBg ? "text-ink/90" : "text-pink"}`} title="" />
      </div>
      <p className="absolute left-6 top-5 max-w-[12ch] font-display text-3xl font-bold leading-none tracking-[-0.04em] sm:text-4xl">
        {title}
      </p>
    </div>
  );
}
