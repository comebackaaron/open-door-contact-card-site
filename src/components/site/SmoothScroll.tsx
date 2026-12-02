import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll(): null {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let raf = 0;
    const loop = (time: number): void => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    const handlers = anchors.map((a) => {
      const onClick = (e: MouseEvent): void => {
        const sel = a.getAttribute("href") ?? "";
        if (sel.length > 1 && document.querySelector(sel) !== null) {
          e.preventDefault();
          lenis.scrollTo(sel, { offset: -96 });
        }
      };
      a.addEventListener("click", onClick);
      return { a, onClick };
    });
    return (): void => {
      handlers.forEach(({ a, onClick }) => {
        a.removeEventListener("click", onClick);
      });
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
