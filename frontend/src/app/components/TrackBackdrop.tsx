import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// La inclinación y la profundidad de cada sección varían con el tiempo.
// Todas las líneas comparten la misma proyección de la cinta.
export function TrackBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const phase = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let visible = false;
    let frame = 0;
    let last = 0;
    const lanes = 32;
    const paths = Array.from({ length: lanes + 1 }, () => new Path2D());

    function paint(context: CanvasRenderingContext2D) {
      const { width, height } = context.canvas;
      const a = phase.current;
      context.clearRect(0, 0, width, height);
      context.setTransform(width / 1000, 0, 0, height / 300, 0, 0);
      const ink = context.createLinearGradient(130, 230, 975, 30);
      ink.addColorStop(0, "#773fff");
      ink.addColorStop(0.44, "#f70082");
      ink.addColorStop(0.76, "#ff5935");
      ink.addColorStop(1, "#ffca41");
      context.strokeStyle = ink;
      for (let j = 0; j <= lanes; j++) paths[j] = new Path2D();
      for (let i = 0; i <= 112; i++) {
        const t = i / 112;
        const bank = t * 7.8 + a;
        const bend = 61 * Math.sin(7.7 * t - 2 + 0.65 * Math.sin(a)) - 36 * (t - 0.5);
        const depth = 88 * Math.cos(bank);
        const lift = 65 * Math.sin(bank);
        const axis = 1130 * t - 660;
        for (let j = 0; j <= lanes; j++) {
          const d = j / lanes * 2 - 1;
          const perspective = 790 / (790 - depth * d);
          paths[j].lineTo(560 + axis * perspective, 150 + (bend + d * lift) * perspective);
        }
      }
      paths.forEach((path, j) => {
        const edge = j === 0 || j === lanes;
        const highlight = Math.pow((1 + Math.cos(j * 0.24 - a * 2)) / 2, 6);
        context.globalAlpha = edge ? 0.95 : 0.2 + 0.55 * highlight;
        context.lineWidth = edge ? 1.8 : 1;
        context.stroke(path);
      });
      context.resetTransform();
    }

    const tick = (now: number) => {
      if (now - last >= 1000 / 24) {
        if (last) phase.current += Math.min(now - last, 100) * 0.00042;
        last = now;
        paint(ctx);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !reduced) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const ratio = Math.min(1.75, devicePixelRatio, 1600 / Math.max(1, width));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      paint(ctx);
    });
    size.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      size.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return <canvas aria-hidden="true" ref={ref} className="track-art" />;
}
