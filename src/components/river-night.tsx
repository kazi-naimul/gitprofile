import { useEffect, useRef } from 'react';
import { createRiverScene } from '../lib/river-scene';

/** Animated river landscape that fills the header. */
const RiverNight = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const header = canvas.parentElement!;
    const river = createRiverScene(canvas);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = 0;
    let time = 0;

    const loop = (now: number) => {
      const step = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += step;
      river.draw(time, step);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      river.resize();
      river.draw(time, 0);
    });
    resize.observe(canvas);

    // Only run while the header is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    visible.observe(canvas);

    const position = (event: MouseEvent): [number, number] => {
      const box = canvas.getBoundingClientRect();
      return [event.clientX - box.left, event.clientY - box.top];
    };
    const move = (event: PointerEvent) => river.point(...position(event));
    const click = (event: MouseEvent) => {
      if (!still && !(event.target as HTMLElement).closest('a')) {
        river.release(...position(event));
      }
    };
    header.addEventListener('pointermove', move);
    header.addEventListener('pointerleave', river.leave);
    header.addEventListener('click', click);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      header.removeEventListener('pointermove', move);
      header.removeEventListener('pointerleave', river.leave);
      header.removeEventListener('click', click);
    };
  }, []);

  return <canvas className="night" ref={ref} aria-hidden="true" />;
};

export default RiverNight;
