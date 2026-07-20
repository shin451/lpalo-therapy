import type { IllustrationName } from '@/types/content';
import { cn } from '@/lib/utils';

/**
 * Hand-drawn line-art SVGs — thin black stroke, no fill, scattered around
 * text at varied rotations (Lpalo "Line-Art Illustration" component).
 * Therapy-appropriate motifs replace the podcast reference's robots/tapes.
 */
type IconProps = { className?: string };

function Leaf({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path d="M12 52C10 30 24 12 50 10c2 26-16 40-38 42Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 50C24 38 34 28 46 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Heart({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M32 54S8 40 8 24c0-8 6-14 13-14 6 0 9 4 11 8 2-4 5-8 11-8 7 0 13 6 13 14 0 16-24 30-24 30Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Cloud({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M18 42a10 10 0 0 1-2-19.8A13 13 0 0 1 41 17a11 11 0 0 1 5 21H18Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Chat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M10 16h44v28H30l-10 9v-9H10V16Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M20 27h24M20 34h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Sun({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <circle cx="32" cy="32" r="13" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI) / 4;
        const x1 = 32 + Math.cos(angle) * 20;
        const y1 = 32 + Math.sin(angle) * 20;
        const x2 = 32 + Math.cos(angle) * 27;
        const y2 = 32 + Math.sin(angle) * 27;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />;
      })}
    </svg>
  );
}

function Spiral({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M32 32c4 0 6-3 6-6s-3-6-7-6-9 4-9 10 5 12 12 12 15-6 15-16-8-18-19-18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Star({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M32 8l6 16 17 2-13 12 4 17-14-9-14 9 4-17-13-12 17-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Wave({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <path
        d="M6 26c6-8 12-8 18 0s12 8 18 0 12-8 18 0M6 40c6-8 12-8 18 0s12 8 18 0 12-8 18 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ICONS: Record<IllustrationName, (p: IconProps) => React.ReactNode> = {
  leaf: Leaf,
  heart: Heart,
  cloud: Cloud,
  chat: Chat,
  sun: Sun,
  spiral: Spiral,
  star: Star,
  wave: Wave,
};

export function Illustration({
  name,
  className,
  rotate = 0,
}: {
  name: IllustrationName;
  className?: string;
  rotate?: number;
}) {
  const Icon = ICONS[name];
  return (
    <div className={cn('text-charcoal-ink', className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <Icon className="h-full w-full" />
    </div>
  );
}

/** Absolutely-positioned scatter of illustrations for hero/section backdrops. */
export function IllustrationScatter({
  items,
}: {
  items: Array<{ name: IllustrationName; className: string; rotate?: number }>;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item, i) => (
        <Illustration key={i} name={item.name} className={item.className} rotate={item.rotate} />
      ))}
    </div>
  );
}
