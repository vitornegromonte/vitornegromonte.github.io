import { useEffect, useRef, useState } from 'react';
import { Dither } from '@/components/magicui/dither';

interface Props {
  src: string;
}

const FEATHER = 70; // soft edge of the spreading circle, in CSS px
// Ease-in-out, not the site's front-loaded --ease-smooth: the circle has to visibly grow out of
// the entry point, and an ease-out curve would cover most of the photo in the first half second.
const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const IN_MS = 1800;
const OUT_MS = 1600;
// After a finger lifts, the dither stays this long, so even a quick tap shows the effect.
const TOUCH_HOLD_MS = 900;

const MASK = `radial-gradient(circle at var(--reveal-x) var(--reveal-y), #000 calc(var(--reveal-r) - ${FEATHER}px), transparent var(--reveal-r))`;

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The home photo, black and white at rest. The Meissen-blue dither (dots from --signal to paper
// over a --signal-ink ground) spreads across it as a circle that starts exactly where the pointer
// came in, so entering at the bottom-left corner starts the dithering there. Leaving unwinds it.
//  - Mouse: hover. The dots also brighten around the pointer.
//  - Touch: press and hold; it stays a moment after the finger lifts. Phones have no hover, so the
//    dither also sweeps in once from the bottom-left when the page opens, to show it exists.
// Browsers without WebGL2 keep the plain black and white photo.
export default function DitherPhoto({ src }: Props) {
  const [webgl, setWebgl] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  // True while the reveal is fully closed, so a new entry may pick a new starting point.
  const closed = useRef(true);
  // Timers for the delayed close after a touch and for the opening sweep.
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => {
    setWebgl(Boolean(document.createElement('canvas').getContext('webgl2')));
    return clearTimers;
  }, []);

  // Spread the dither from (x, y), measured from the photo's top-left corner.
  const open = (x: number, y: number) => {
    if (!box.current || !layer.current) return;
    const el = layer.current;
    const rect = box.current.getBoundingClientRect();
    if (closed.current) {
      el.style.setProperty('--reveal-x', `${x}px`);
      el.style.setProperty('--reveal-y', `${y}px`);
      closed.current = false;
    }
    const cx = parseFloat(el.style.getPropertyValue('--reveal-x'));
    const cy = parseFloat(el.style.getPropertyValue('--reveal-y'));
    // Far enough to cover the farthest corner, plus the soft edge.
    const reach = Math.hypot(Math.max(cx, rect.width - cx), Math.max(cy, rect.height - cy)) + FEATHER;
    el.style.transition = reducedMotion() ? 'none' : `--reveal-r ${IN_MS}ms ${EASE}, opacity 300ms ${EASE}`;
    el.style.setProperty('--reveal-r', `${reach}px`);
    el.style.opacity = '1';
  };

  const close = () => {
    const el = layer.current;
    if (!el) return;
    const still = reducedMotion();
    // The circle shrinks and dissolves together, so the last of the dots fade out softly
    // instead of being cut off by the closing mask.
    el.style.transition = still ? 'none' : `--reveal-r ${OUT_MS}ms ${EASE}, opacity ${OUT_MS}ms ${EASE}`;
    el.style.setProperty('--reveal-r', '0px');
    el.style.opacity = '0';
    if (still) closed.current = true;
  };

  const enter = (event: React.PointerEvent) => {
    if (!box.current) return;
    clearTimers(); // a touch during the opening sweep, or right after a tap, takes over
    const rect = box.current.getBoundingClientRect();
    open(event.clientX - rect.left, event.clientY - rect.top);
  };

  const leave = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch') timers.current.push(window.setTimeout(close, TOUCH_HOLD_MS));
    else close();
  };

  // Once the circle has closed again, the next entry may start somewhere new.
  const settled = (event: React.TransitionEvent) => {
    if (event.propertyName !== '--reveal-r' || !layer.current) return;
    if (parseFloat(layer.current.style.getPropertyValue('--reveal-r')) === 0) closed.current = true;
  };

  // Devices without hover: sweep the dither in once from the bottom-left, then let it go.
  useEffect(() => {
    if (!webgl || reducedMotion() || !matchMedia('(hover: none)').matches) return;
    timers.current.push(
      window.setTimeout(() => {
        const rect = box.current?.getBoundingClientRect();
        if (rect) open(0, rect.height);
      }, 700),
      window.setTimeout(close, 700 + IN_MS + 700),
    );
    return clearTimers;
  }, [webgl]);

  return (
    <div ref={box} className="absolute inset-0" aria-hidden="true" onPointerEnter={enter} onPointerLeave={leave}>
      <img src={src} alt="" className="h-full w-full object-cover grayscale" />
      {webgl && (
        <div
          ref={layer}
          onTransitionEnd={settled}
          className="pointer-events-none absolute inset-0 bg-signal-ink"
          style={
            {
              '--reveal-x': '50%',
              '--reveal-y': '50%',
              '--reveal-r': '0px',
              maskImage: MASK,
              WebkitMaskImage: MASK,
            } as React.CSSProperties
          }
        >
          <Dither src={src} colors={['var(--signal)', 'var(--paper)']} dotSize={2} intensity={1} interactive className="absolute inset-0" />
        </div>
      )}
    </div>
  );
}
