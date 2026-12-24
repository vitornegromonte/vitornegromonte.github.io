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

const MASK = `radial-gradient(circle at var(--reveal-x) var(--reveal-y), #000 calc(var(--reveal-r) - ${FEATHER}px), transparent var(--reveal-r))`;

// The home photo, black and white at rest. When the cursor enters, the Meissen-blue dither
// (dots from --signal to paper over a --signal-ink ground) spreads across the photo as a circle
// that starts exactly where the cursor came in, so entering at the bottom-left corner starts
// the dithering there. Leaving unwinds it. The dots also brighten around the pointer.
// Touch screens and browsers without WebGL2 keep the plain black and white photo.
export default function DitherPhoto({ src }: Props) {
  const [webgl, setWebgl] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  // True while the reveal is fully closed, so a new entry may pick a new starting point.
  const closed = useRef(true);

  useEffect(() => {
    setWebgl(Boolean(document.createElement('canvas').getContext('webgl2')));
  }, []);

  const enter = (event: React.PointerEvent) => {
    if (event.pointerType === 'touch' || !box.current || !layer.current) return;
    const el = layer.current;
    const rect = box.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (closed.current) {
      el.style.setProperty('--reveal-x', `${x}px`);
      el.style.setProperty('--reveal-y', `${y}px`);
      closed.current = false;
    }
    const cx = parseFloat(el.style.getPropertyValue('--reveal-x'));
    const cy = parseFloat(el.style.getPropertyValue('--reveal-y'));
    // Far enough to cover the farthest corner, plus the soft edge.
    const reach = Math.hypot(Math.max(cx, rect.width - cx), Math.max(cy, rect.height - cy)) + FEATHER;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.style.transition = still ? 'none' : `--reveal-r ${IN_MS}ms ${EASE}, opacity 300ms ${EASE}`;
    el.style.setProperty('--reveal-r', `${reach}px`);
    el.style.opacity = '1';
  };

  const leave = () => {
    const el = layer.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The circle shrinks and dissolves together, so the last of the dots fade out softly
    // instead of being cut off by the closing mask.
    el.style.transition = still ? 'none' : `--reveal-r ${OUT_MS}ms ${EASE}, opacity ${OUT_MS}ms ${EASE}`;
    el.style.setProperty('--reveal-r', '0px');
    el.style.opacity = '0';
    if (still) closed.current = true;
  };

  // Once the circle has closed again, the next entry may start somewhere new.
  const settled = (event: React.TransitionEvent) => {
    if (event.propertyName !== '--reveal-r' || !layer.current) return;
    if (parseFloat(layer.current.style.getPropertyValue('--reveal-r')) === 0) closed.current = true;
  };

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
