"use client";

import { useEffect, useRef } from "react";

type NodePoint = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  label: string;
};

const labels = ["WA", "VOICE", "AI", "ORDER", "MEM", "TG", "OWNER"];

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const surface = canvas;
    const ctx = context;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    function resize() {
      const rect = surface.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      surface.width = Math.floor(width * ratio);
      surface.height = Math.floor(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      nodes = labels.map((label, index) => ({
        x: width * (0.18 + (index % 4) * 0.2),
        y: height * (0.22 + Math.floor(index / 4) * 0.32 + (index % 2) * 0.08),
        r: label === "AI" ? 28 : 18,
        vx: 0.12 + index * 0.01,
        vy: 0.08 + index * 0.008,
        label
      }));
    }

    function drawGrid() {
      ctx.fillStyle = "#07101d";
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(45, 212, 191, 0.12)";
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    }

    function drawNode(node: NodePoint) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = node.label === "AI" ? "rgba(45, 212, 191, 0.96)" : "rgba(248, 250, 252, 0.92)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = node.label === "AI" ? "#f59e0b" : "rgba(45, 212, 191, 0.72)";
      ctx.stroke();

      ctx.fillStyle = node.label === "AI" ? "#07101d" : "#0f172a";
      ctx.font = "700 10px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.label, node.x, node.y);
    }

    function draw() {
      drawGrid();

      ctx.strokeStyle = "rgba(245, 158, 11, 0.34)";
      ctx.lineWidth = 1.5;
      for (let index = 0; index < nodes.length - 1; index += 1) {
        const current = nodes[index];
        const next = nodes[index + 1];
        ctx.beginPath();
        ctx.moveTo(current.x, current.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(45, 212, 191, 0.42)";
      ctx.lineWidth = 1;
      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        const hub = nodes[2];
        if (node === hub) continue;
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.lineTo(node.x, node.y);
        ctx.stroke();
      }

      nodes.forEach((node, index) => {
        node.x += Math.sin(Date.now() / 1600 + index) * node.vx;
        node.y += Math.cos(Date.now() / 1800 + index) * node.vy;
        drawNode(node);
      });

      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      for (let index = 0; index < 34; index += 1) {
        const x = ((Date.now() / (20 + index) + index * 67) % (width + 80)) - 40;
        const y = (index * 41) % height;
        ctx.fillRect(x, y, 18 + (index % 3) * 12, 1);
      }

      animationFrame = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
