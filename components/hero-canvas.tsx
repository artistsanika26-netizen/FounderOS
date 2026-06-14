"use client";

import * as React from "react";

export function HeroCanvas() {
  const ref = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nodes = Array.from({ length: 18 }, (_, index) => ({
      x: 0.08 + ((index * 0.137) % 0.84),
      y: 0.12 + ((index * 0.219) % 0.72),
      radius: 2 + (index % 4),
      speed: 0.18 + (index % 5) * 0.03
    }));

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(5, 9, 14, 0.52)";
      context.fillRect(0, 0, width, height);

      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        const drift = Math.sin(time * 0.00035 * node.speed + index) * 18;
        const x = node.x * width + drift;
        const y = node.y * height + Math.cos(time * 0.0003 * node.speed + index) * 14;

        for (let j = index + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const ox = other.x * width + Math.sin(time * 0.00035 * other.speed + j) * 18;
          const oy = other.y * height + Math.cos(time * 0.0003 * other.speed + j) * 14;
          const distance = Math.hypot(x - ox, y - oy);
          if (distance < 210) {
            context.strokeStyle = `rgba(148, 163, 184, ${0.14 - distance / 2100})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(ox, oy);
            context.stroke();
          }
        }

        const glow = context.createRadialGradient(x, y, 0, x, y, 42);
        const accent = index % 3 === 0 ? "45, 212, 191" : index % 3 === 1 ? "251, 191, 36" : "244, 114, 182";
        glow.addColorStop(0, `rgba(${accent}, 0.5)`);
        glow.addColorStop(1, `rgba(${accent}, 0)`);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(x, y, 42, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = `rgba(${accent}, 0.88)`;
        context.beginPath();
        context.arc(x, y, node.radius, 0, Math.PI * 2);
        context.fill();
      }

      const progress = (time * 0.00008) % 1;
      context.strokeStyle = "rgba(45, 212, 191, 0.42)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(width * 0.16, height * (0.72 - progress * 0.18));
      context.bezierCurveTo(
        width * 0.34,
        height * 0.42,
        width * 0.64,
        height * 0.88,
        width * 0.86,
        height * 0.32
      );
      context.stroke();

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 -z-20 h-full w-full" aria-hidden="true" />;
}
