import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Dither } from '@/components/magicui/dither';

interface Props {
  href: string;
  variant?: 'solid' | 'ghost';
  // Flip the dither so it is thickest at the left edge instead of the right.
  mirror?: boolean;
  children: ReactNode;
}

const FEATHER = 36; // soft edge of the spreading circle, in CSS px
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const IN_MS = 750;
const OUT_MS = 550;
// After a finger lifts, the dither stays this long (a tap on a link navigates right away).
const TOUCH_HOLD_MS = 450;

const MASK = `radial-gradient(circle at var(--reveal-x) var(--reveal-y), #000 calc(var(--reveal-r) - ${FEATHER}px), transparent var(--reveal-r))`;

// Same shape as the normal Button (see Button.astro). Rest = the normal look.
const BASE =
  'relative isolate inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-xs px-5 text-sm font-medium transition-[color,background-color,border-color,scale] duration-press ease-smooth motion-safe:active:scale-[0.98]';
// With the dither running, hover no longer swaps the background: the dots do that job.
const DITHER_LOOK = {
  solid: 'bg-signal-ink text-paper',
  ghost: 'border border-line text-ink hover:border-signal',
};
// Fallback (no WebGL2, or before the script runs): the original CSS hover.
const CSS_LOOK = {
  solid: 'bg-signal-ink text-paper hover:bg-ink',
  ghost: 'border border-line text-ink hover:border-signal hover:bg-surface hover:text-signal-ink',
};

// Dots never reach a solid fill, so the dither stays visible as dots across the whole button
// (a solid fill hides the effect and weighs on the label). Density runs from `low` at one edge
// to `low + span` at the other: thickest at the right edge, or at the left when mirrored.
const RANGE = { solid: { low: 0.1, span: 0.5 }, ghost: { low: 0.06, span: 0.4 } };
const rampFor = (variant: 'solid' | 'ghost', mirror: boolean) => {
  const { low, span } = RANGE[variant];
  return mirror
    ? `float field(vec2 uv, float t) { return ${(low + span).toFixed(2)} - ${span.toFixed(2)} * uv.x; }`
    : `float field(vec2 uv, float t) { return ${low.toFixed(2)} + ${span.toFixed(2)} * uv.x; }`;
};

// The dots, dim to bright. Solid: dark ink dots over the blue (a dithered version of its hover
// colour, and the paper label stays readable). Ghost: blue dots over the paper.
const COLORS = {
  solid: ['transparent', 'var(--ink)'],
  ghost: ['transparent', 'var(--signal)'],
};

// A button whose hover fills with Meissen-blue dither, spreading as a circle from the point where
// the cursor entered (as on the home photo). Leaving dissolves it back.
export default function DitherButton({ href, variant = 'solid', mirror = false, children }: Props) {
  const [webgl, setWebgl] = useState(false);
  const box = useRef<HTMLAnchorElement>(null);
  const layer = useRef<HTMLSpanElement>(null);
  const closed = useRef(true);
  const closeTimer = useRef<number>(0);

  useEffect(() => {
    setWebgl(Boolean(document.createElement('canvas').getContext('webgl2')));
    return () => window.clearTimeout(closeTimer.current);
  }, []);

  const enter = (event: React.PointerEvent) => {
    if (!box.current || !layer.current) return;
    window.clearTimeout(closeTimer.current); // a new press cancels a pending close
    const el = layer.current;
    const rect = box.current.getBoundingClientRect();
    if (closed.current) {
      el.style.setProperty('--reveal-x', `${event.clientX - rect.left}px`);
      el.style.setProperty('--reveal-y', `${event.clientY - rect.top}px`);
      closed.current = false;
    }
    const cx = parseFloat(el.style.getPropertyValue('--reveal-x'));
    const cy = parseFloat(el.style.getPropertyValue('--reveal-y'));
    const reach = Math.hypot(Math.max(cx, rect.width - cx), Math.max(cy, rect.height - cy)) + FEATHER;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.style.transition = still ? 'none' : `--reveal-r ${IN_MS}ms ${EASE}, opacity 200ms ${EASE}`;
    el.style.setProperty('--reveal-r', `${reach}px`);
    el.style.opacity = '1';
  };

  // Mouse: close as soon as the pointer leaves. Touch: stay a moment after the finger lifts.
  const leave = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') {
      closeTimer.current = window.setTimeout(close, TOUCH_HOLD_MS);
    } else {
      close();
    }
  };

  const close = () => {
    const el = layer.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.style.transition = still ? 'none' : `--reveal-r ${OUT_MS}ms ${EASE}, opacity ${OUT_MS}ms ${EASE}`;
    el.style.setProperty('--reveal-r', '0px');
    el.style.opacity = '0';
    if (still) closed.current = true;
  };

  const settled = (event: React.TransitionEvent) => {
    if (event.propertyName !== '--reveal-r' || !layer.current) return;
    if (parseFloat(layer.current.style.getPropertyValue('--reveal-r')) === 0) closed.current = true;
  };

  return (
    <a
      ref={box}
      href={href}
      onPointerEnter={enter}
      onPointerLeave={leave}
      className={`${BASE} ${webgl ? DITHER_LOOK[variant] : CSS_LOOK[variant]}`}
    >
      {webgl && (
        <span
          ref={layer}
          aria-hidden="true"
          onTransitionEnd={settled}
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
          style={
            {
              '--reveal-x': '50%',
              '--reveal-y': '50%',
              '--reveal-r': '0px',
              maskImage: MASK,
              WebkitMaskImage: MASK,
              opacity: 0,
            } as React.CSSProperties
          }
        >
          <Dither shader={rampFor(variant, mirror)} colors={COLORS[variant]} matrix={4} dotSize={2} intensity={1} speed={0} className="absolute inset-0" />
        </span>
      )}
      {children}
    </a>
  );
}
