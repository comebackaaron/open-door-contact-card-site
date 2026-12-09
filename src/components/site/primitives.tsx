import { motion } from "framer-motion";
import type { ReactNode } from "react";

const prefillListeners = new Set<(service: string) => void>();

export function onPrefill(fn: (service: string) => void): () => void {
  prefillListeners.add(fn);
  return (): void => {
    prefillListeners.delete(fn);
  };
}

export function prefillService(service: string): void {
  prefillListeners.forEach((fn) => fn(service));
}

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 30, className = "", ...rest }: { children: ReactNode; delay?: number; y?: number; className?: string; "data-testid"?: string }): ReactNode {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }): ReactNode {
  return (
    <span className={"inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[.23em] " + (light ? "text-cyan-300" : "text-blue-400")}>
      <span className={"h-[7px] w-[7px] rounded-full " + (light ? "bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.7)]" : "bg-blue-400")} />
      {children}
    </span>
  );
}
