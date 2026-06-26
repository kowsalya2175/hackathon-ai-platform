"use client";

import React, { useEffect, useRef } from "react";

export default function UniqueEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // --- 1. Mouse Cursor Follower ---
    const cursor = cursorRef.current;
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Smooth cursor interpolation loop
    let cursorFrameId: number;
    const updateCursor = () => {
      if (cursor) {
        // Linear interpolation (lerp) for smooth trailing
        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;
        cursor.style.transform = `translate3d(${currentX - 100}px, ${currentY - 100}px, 0)`;
      }
      cursorFrameId = requestAnimationFrame(updateCursor);
    };
    updateCursor();

    // --- 2. Canvas Interactive Ingestion Particle Network ---
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    const particles: Particle[] = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Slow float speed for premium engineering feel
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(217, 232, 226, 0.25)";
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let canvasFrameId: number;
    const animateParticles = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          // Draw faint lines between nearby nodes
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Alpha fades as particles get further apart
            ctx.strokeStyle = `rgba(255, 153, 50, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw connections to the mouse cursor
        const mouseDist = Math.hypot(p1.x - mouseX, p1.y - mouseY);
        if (mouseDist < 150) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(17, 76, 90, ${0.15 * (1 - mouseDist / 150)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      canvasFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(cursorFrameId);
      cancelAnimationFrame(canvasFrameId);
    };
  }, []);

  return (
    <>
      {/* Interactive Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full -z-10 pointer-events-none opacity-45"
      />

      {/* Mouse cursor glowing orb spotlight (Hidden on touch screens) */}
      <div
        ref={cursorRef}
        className="hidden lg:block fixed top-0 left-0 w-[200px] h-[200px] rounded-full bg-gradient-to-r from-accent-orange/5 to-teal-dark/5 blur-[50px] pointer-events-none -z-10 transition-opacity duration-300"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
