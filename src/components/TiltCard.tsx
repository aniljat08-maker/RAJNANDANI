import { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function TiltCard({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x), rotateY = useSpring(y);
  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    y.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    x.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  return (
    <motion.article onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="glass p-5 hover:border-electric hover:shadow-[0_0_35px_-8px_#1E9BFF]">
      {children}
    </motion.article>
  );
}
