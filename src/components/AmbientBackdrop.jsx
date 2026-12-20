import { useEffect, useState } from 'react';

export default function AmbientBackdrop() {
  const [pos, setPos] = useState({ x: 50, y: 22 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = 0;
    const handleMove = (e) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setPos({ x, y });
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090D]"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-subtle bg-grid opacity-[0.45] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />

      {/* Mouse-responsive soft radial glow */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(620px circle at ${pos.x}% ${pos.y}%, rgba(59,130,246,0.11), rgba(34,211,238,0.04) 40%, transparent 70%)`,
        }}
      />

      {/* Ambient corner color orbs */}
      <div className="absolute -left-48 top-[-120px] h-[520px] w-[520px] rounded-full bg-blue-600/[0.11] blur-[120px]" />
      <div className="absolute -right-40 top-[18%] h-[460px] w-[460px] rounded-full bg-violet-600/[0.1] blur-[130px]" />
      <div className="absolute bottom-[-160px] left-[28%] h-[420px] w-[560px] rounded-full bg-cyan-500/[0.06] blur-[130px]" />
    </div>
  );
}
