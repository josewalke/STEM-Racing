import { useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";

export function ScrollRail() {
  const rail = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; offset: number } | null>(null);

  useLayoutEffect(() => {
    const track = rail.current;
    const handle = thumb.current;
    if (!track || !handle) return;
    const root = document.documentElement;
    const desktop = matchMedia("(any-pointer: fine) and (forced-colors: none)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!track || !handle || !desktop.matches) return;
      const range = root.scrollHeight - root.clientHeight;
      track.hidden = range <= 0;
      if (range <= 0) return;
      const height = track.clientHeight;
      const size = Math.min(height, Math.max(48, height * root.clientHeight / root.scrollHeight));
      const progress = Math.max(0, Math.min(1, window.scrollY / range));
      handle.style.height = size + "px";
      handle.style.transform = `translateY(${progress * (height - size)}px)`;
      track.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function sync() {
      root.classList.toggle("custom-scroll", desktop.matches);
      update();
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", sync);
      root.classList.remove("custom-scroll");
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId || !thumb.current) return;
    const track = event.currentTarget;
    const travel = track.clientHeight - thumb.current.getBoundingClientRect().height;
    if (travel <= 0) return;
    const position = event.clientY - track.getBoundingClientRect().top - drag.current.offset;
    const root = document.documentElement;
    window.scrollTo({ top: position / travel * (root.scrollHeight - root.clientHeight), behavior: "instant" });
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary || !thumb.current) return;
    const bounds = thumb.current.getBoundingClientRect();
    const onThumb = event.clientY >= bounds.top && event.clientY <= bounds.bottom;
    drag.current = { id: event.pointerId, offset: onThumb ? event.clientY - bounds.top : bounds.height / 2 };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (!onThumb) move(event);
  }

  function keyScroll(event: KeyboardEvent<HTMLDivElement>) {
    const page = window.innerHeight * 0.9;
    const steps: Record<string, number> = {
      ArrowUp: -48, ArrowDown: 48, PageUp: -page, PageDown: page,
      Home: -window.scrollY, End: document.documentElement.scrollHeight,
    };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    window.scrollBy({ top: steps[event.key], behavior: "instant" });
  }

  return (
    <div ref={rail} role="scrollbar" aria-label="Desplazamiento vertical de la página"
      aria-controls="contenido" aria-orientation="vertical" aria-valuenow={0} tabIndex={0}
      className="scroll-rail" onPointerDown={start} onPointerMove={move}
      onLostPointerCapture={() => { drag.current = null; }} onKeyDown={keyScroll}>
      <div ref={thumb} className="scroll-grip" />
    </div>
  );
}
