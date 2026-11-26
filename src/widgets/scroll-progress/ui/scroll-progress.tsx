import { m, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[55] h-px origin-left bg-[linear-gradient(90deg,var(--spectrum-blue),var(--spectrum-violet),var(--spectrum-pink),var(--spectrum-orange))]"
      style={{ scaleX }}
    />
  );
}
