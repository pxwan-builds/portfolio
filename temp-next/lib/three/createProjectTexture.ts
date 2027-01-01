import * as THREE from "three";
import { ProjectItem } from "@/data/portfolio";

export function createProjectScreenTexture(project: ProjectItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep monochrome obsidian base
    ctx.fillStyle = "#07080a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle architectural grid
    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Accent glow per project identity
    const glowColor =
      project.slug === "autoflow"
        ? "rgba(52, 211, 153, 0.22)"
        : project.slug === "laxmi-carving"
        ? "rgba(245, 158, 11, 0.24)"
        : project.slug === "3d-real-estate"
        ? "rgba(255, 77, 46, 0.24)"
        : "rgba(196, 201, 212, 0.16)";

    const grad = ctx.createRadialGradient(780, 180, 20, 780, 180, 420);
    grad.addColorStop(0, glowColor);
    grad.addColorStop(1, "rgba(7, 8, 10, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Procedural geometric emblem on right side
    ctx.save();
    ctx.translate(770, 320);
    ctx.strokeStyle = "rgba(245,245,247,0.18)";
    ctx.lineWidth = 1.5;
    for (let r = 60; r <= 180; r += 40) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle =
      project.slug === "3d-real-estate" ? "#ff4d2e" : "rgba(255,255,255,0.4)";
    ctx.beginPath();
    ctx.moveTo(-210, 0);
    ctx.lineTo(210, 0);
    ctx.moveTo(0, -210);
    ctx.lineTo(0, 210);
    ctx.stroke();
    ctx.restore();

    // Top metadata bar
    ctx.fillStyle = "#ff4d2e";
    ctx.font = "600 20px monospace";
    ctx.fillText(`${project.id} // ${project.category.toUpperCase()}`, 56, 74);

    ctx.fillStyle = "rgba(245, 245, 247, 0.55)";
    ctx.font = "500 18px monospace";
    ctx.fillText(project.status.toUpperCase(), 56, 106);

    // Oversized title
    ctx.fillStyle = "#f5f5f7";
    ctx.font = "700 62px system-ui, sans-serif";
    const words = project.title.split(" ");
    let line = "";
    let yPos = 270;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 620) {
        ctx.fillText(line, 56, yPos);
        line = w;
        yPos += 72;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 56, yPos);

    // Subtitle
    ctx.fillStyle = "#a1a6b3";
    ctx.font = "400 24px system-ui, sans-serif";
    ctx.fillText(project.subtitle.slice(0, 56), 56, yPos + 52);

    // Bottom stack pills
    let pillX = 56;
    const pillY = 548;
    ctx.font = "500 16px monospace";
    for (const tech of project.stack.slice(0, 4)) {
      const textW = ctx.measureText(tech).width;
      const boxW = textW + 28;
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.strokeRect(pillX, pillY - 26, boxW, 38);
      ctx.fillStyle = "#d4d8df";
      ctx.fillText(tech, pillX + 14, pillY);
      pillX += boxW + 12;
    }

    // Outer hairline frame
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, canvas.width - 2, canvas.height - 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
