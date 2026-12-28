"use client";

import React, { useEffect, useRef } from "react";

interface Particle3D {
  bx: number;
  by: number;
  bz: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

const PALETTE = [
  "30, 215, 96",   // Wave Emerald (#1ed760)
  "96, 165, 250",  // Sky Blue (#60a5fa)
  "167, 139, 250", // Soft Violet (#a78bfa)
  "244, 244, 245", // Crisp Zinc White
];

export function AntigravityParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      normX: 0,
      normY: 0,
    };

    const particles: Particle3D[] = [];
    const COUNT = 115;

    const initParticles = () => {
      particles.length = 0;
      const spreadX = Math.max(width * 0.62, 420);
      const spreadY = Math.max(height * 0.56, 320);

      for (let i = 0; i < COUNT; i++) {
        // Fibonacci-like 3D spherical cloud blended with field distribution
        const theta = i * 2.39996323;
        const r = Math.sqrt((i + 0.5) / COUNT);
        const bx = Math.cos(theta) * r * spreadX;
        const by = Math.sin(theta) * r * spreadY * 0.88;
        const bz = (Math.sin(i * 1.7) * 0.5 + (Math.random() - 0.5) * 0.6) * 420;

        particles.push({
          bx,
          by,
          bz,
          x: bx,
          y: by,
          z: bz,
          vx: 0,
          vy: 0,
          vz: 0,
          size: i % 5 === 0 ? 2.6 : 1.3 + (i % 3) * 0.45,
          color: PALETTE[i % PALETTE.length],
          alpha: i % 4 === 0 ? 0.85 : 0.48 + (i % 4) * 0.1,
          phase: i * 0.35,
        });
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      pointer.normX = (pointer.x / Math.max(width, 1) - 0.5) * 2;
      pointer.normY = (pointer.y / Math.max(height, 1) - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.normX = 0;
      pointer.normY = 0;
    };

    let rotY = 0;
    let rotX = 0;

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle global 3D tilt following cursor
      const targetRotY = pointer.active ? pointer.normX * 0.24 : Math.sin(t * 0.22) * 0.12;
      const targetRotX = pointer.active ? -pointer.normY * 0.16 : Math.cos(t * 0.18) * 0.08;
      rotY += (targetRotY - rotY) * 0.04;
      rotX += (targetRotX - rotX) * 0.04;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fov = 760;
      const cx = width * 0.5;
      const cy = height * 0.5;

      const projected: {
        sx: number;
        sy: number;
        scale: number;
        zDepth: number;
        p: Particle3D;
      }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Gentle zero-gravity drift around base 3D coordinates
          const floatX = Math.sin(t * 0.75 + p.phase) * 14;
          const floatY = Math.cos(t * 0.65 + p.phase * 1.2) * 12;
          const floatZ = Math.sin(t * 0.5 + p.phase * 0.8) * 22;

          const tx = p.bx + floatX;
          const ty = p.by + floatY;
          const tz = p.bz + floatZ;

          p.vx += (tx - p.x) * 0.045;
          p.vy += (ty - p.y) * 0.045;
          p.vz += (tz - p.z) * 0.045;

          // Interactive cursor repulsion force in screen-aligned space
          if (pointer.active) {
            const pScale = fov / Math.max(fov + p.z, 120);
            const approxX = cx + p.x * pScale;
            const approxY = cy + p.y * pScale;
            const dx = approxX - pointer.x;
            const dy = approxY - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 165;

            if (distSq < radius * radius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 3.4;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
              p.vz -= force * 2.2;
            }
          }

          p.vx *= 0.88;
          p.vy *= 0.88;
          p.vz *= 0.88;

          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
        }

        // Rotate in 3D space (Y then X)
        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        const zDist = fov + rz + 120;
        if (zDist <= 80) continue;

        const scale = fov / zDist;
        projected.push({
          sx: cx + rx * scale,
          sy: cy + ry * scale,
          scale,
          zDepth: rz,
          p,
        });
      }

      // Draw faint 3D constellation links between nearby particles
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.zDepth > 180) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 115 * 115) {
            const opacity = (1 - Math.sqrt(distSq) / 115) * 0.14 * a.scale;
            ctx.strokeStyle = `rgba(30, 215, 96, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front for accurate depth occlusion
      projected.sort((a, b) => b.zDepth - a.zDepth);

      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const radius = Math.max(0.7, item.p.size * item.scale);
        const depthFade = Math.min(1, Math.max(0.18, 1 - item.zDepth / 620));
        const alpha = item.p.alpha * depthFade;

        ctx.fillStyle = `rgba(${item.p.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", handlePointerMove);
    parent?.addEventListener("pointerleave", handlePointerLeave);

    if (prefersReducedMotion) {
      renderFrame(0);
    } else {
      animationId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", handlePointerMove);
      parent?.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
