import React, { useEffect, useRef, useState } from 'react';
import OriginalMermaid from '@theme-original/Mermaid';
import type { Props } from '@theme/Mermaid';

const MIN_SCALE = 1;
const MAX_SCALE = 8;

// Full-screen stage: wheel or +/- zooms toward the pointer, drag or arrow keys pan,
// two-finger pinch zooms on touch, and 0 or Fit returns to the fitted view.
function PanZoom({ markup, onClose }: { markup: string; onClose: () => void }): React.JSX.Element {
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef(0);

  function apply(): void {
    const { scale, x, y } = view.current;
    if (stage.current) stage.current.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }

  function zoomAt(factor: number, px: number, py: number): void {
    const v = view.current;
    const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, v.scale * factor));
    const ratio = next / v.scale;
    v.x = px - (px - v.x) * ratio;
    v.y = py - (py - v.y) * ratio;
    v.scale = next;
    if (next === MIN_SCALE) { v.x = 0; v.y = 0; }
    apply();
  }

  function zoomCenter(factor: number): void {
    const rect = frame.current?.getBoundingClientRect();
    if (rect) zoomAt(factor, rect.width / 2, rect.height / 2);
  }

  function reset(): void {
    view.current = { scale: 1, x: 0, y: 0 };
    apply();
  }

  function pan(dx: number, dy: number): void {
    if (view.current.scale === MIN_SCALE) return;
    view.current.x += dx;
    view.current.y += dy;
    apply();
  }

  useEffect(() => {
    const el = frame.current;
    if (!el) return undefined;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomAt(Math.exp(-event.deltaY * 0.0015), event.clientX - rect.left, event.clientY - rect.top);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    el.focus();
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  function onPointerDown(event: React.PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    pinch.current = 0;
  }

  function onPointerMove(event: React.PointerEvent): void {
    const last = pointers.current.get(event.pointerId);
    if (!last) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const points = [...pointers.current.values()];
    if (points.length === 2) {
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      if (pinch.current) {
        const rect = frame.current!.getBoundingClientRect();
        zoomAt(distance / pinch.current, (points[0].x + points[1].x) / 2 - rect.left, (points[0].y + points[1].y) / 2 - rect.top);
      }
      pinch.current = distance;
    } else {
      pan(event.clientX - last.x, event.clientY - last.y);
    }
  }

  function onPointerUp(event: React.PointerEvent): void {
    pointers.current.delete(event.pointerId);
    pinch.current = 0;
  }

  function onKeyDown(event: React.KeyboardEvent): void {
    const step = 60;
    const handled: Record<string, () => void> = {
      '+': () => zoomCenter(1.25), '=': () => zoomCenter(1.25), '-': () => zoomCenter(0.8), '0': reset,
      ArrowLeft: () => pan(step, 0), ArrowRight: () => pan(-step, 0), ArrowUp: () => pan(0, step), ArrowDown: () => pan(0, -step),
    };
    const action = handled[event.key];
    if (action) { event.preventDefault(); action(); }
  }

  return (
    <>
      <div className="journal-diagram__toolbar">
        <button type="button" onClick={() => zoomCenter(0.8)} aria-label="Zoom out">−</button>
        <button type="button" onClick={() => zoomCenter(1.25)} aria-label="Zoom in">+</button>
        <button type="button" onClick={reset}>Fit</button>
        <button type="button" onClick={onClose}>Close</button>
      </div>
      <div
        ref={frame}
        className="journal-diagram__full"
        tabIndex={0}
        role="application"
        aria-label="Diagram. Scroll or press plus and minus to zoom, drag or use arrow keys to pan, 0 to fit."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div ref={stage} className="journal-diagram__stage" dangerouslySetInnerHTML={{ __html: markup }} />
      </div>
    </>
  );
}

// Diagrams fit the column width with no inner scrolling; Expand opens the same
// diagram full screen (Esc or Close returns to the page).
export default function Mermaid(props: Props): React.JSX.Element {
  const viewport = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [markup, setMarkup] = useState('');

  useEffect(() => {
    if (!markup) return;
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLElement>('.journal-diagram__full')?.focus();
  }, [markup]);

  // Mermaid sizes the viewBox before web fonts settle, which can clip the right and
  // bottom edges. Refit it to the drawn content once the SVG exists.
  useEffect(() => {
    const root = viewport.current;
    if (!root) return undefined;
    const refit = () => {
      const svg = root.querySelector('svg');
      const content = svg?.querySelector(':scope > g');
      if (!svg || !content || svg.dataset.refit) return;
      const box = (content as SVGGraphicsElement).getBBox();
      if (!box.width || !box.height) return;
      const pad = 16;
      svg.setAttribute('viewBox', `${box.x - pad} ${box.y - pad} ${box.width + pad * 2} ${box.height + pad * 2}`);
      svg.dataset.refit = 'true';
    };
    refit();
    const observer = new MutationObserver(refit);
    observer.observe(root, { childList: true, subtree: true });
    document.fonts?.ready.then(() => { const svg = root.querySelector('svg'); if (svg) delete svg.dataset.refit; refit(); });
    return () => observer.disconnect();
  }, []);

  function expand(): void {
    setMarkup(viewport.current?.innerHTML ?? '');
  }

  return (
    <figure className="journal-diagram">
      <button type="button" className="journal-diagram__expand" onClick={expand} aria-label="Expand diagram to full screen">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
        <span>Expand</span>
      </button>
      <div className="journal-diagram__viewport" ref={viewport} role="img" aria-label="Diagram">
        <OriginalMermaid {...props} />
      </div>
      {markup && (
        <dialog ref={dialog} className="journal-diagram__dialog" aria-label="Diagram, full screen" onClose={() => setMarkup('')}>
          <PanZoom markup={markup} onClose={() => dialog.current?.close()} />
        </dialog>
      )}
    </figure>
  );
}
