import { useEffect, useRef } from 'react';
import './SpaceBackground.css';

const CONSTELLATION_NAMES = [
  { name: "ORION", symbol: "α-Ori", coords: "RA 05h 55m" },
  { name: "CASSIOPEIA", symbol: "γ-Cas", coords: "RA 00h 56m" },
  { name: "CYGNUS", symbol: "α-Cyg", coords: "RA 20h 41m" },
  { name: "URSA MAJOR", symbol: "α-UMa", coords: "RA 11h 03m" },
  { name: "LYRA", symbol: "α-Lyr", coords: "RA 18h 36m" },
  { name: "PEGASUS", symbol: "α-Peg", coords: "RA 23h 04m" },
  { name: "PHOENIX", symbol: "α-Phe", coords: "RA 00h 26m" },
  { name: "DRACO", symbol: "γ-Dra", coords: "RA 17h 56m" },
  { name: "ANDROMEDA", symbol: "α-And", coords: "RA 00h 08m" },
  { name: "PERSEUS", symbol: "α-Per", coords: "RA 03h 24m" },
  { name: "CANIS MAJOR", symbol: "α-CMa", coords: "RA 06h 45m" },
  { name: "SCORPIUS", symbol: "α-Sco", coords: "RA 16h 29m" },
  { name: "AQUILA", symbol: "α-Aql", coords: "RA 19h 50m" },
  { name: "CENTAURUS", symbol: "α-Cen", coords: "RA 14h 39m" },
];

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for interactive constellation formation
    const mouse = {
      x: null,
      y: null,
      radius: 180,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    // Star Class
    class Star {
      constructor(id) {
        this.id = id;
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35; // Slow ambient drift
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.7 + 0.3;
        this.twinkleSpeed = Math.random() * 0.02 + 0.005;
        this.twinkleDir = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        // Move star
        this.x += this.vx;
        this.y += this.vy;

        // Wrap edges
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Twinkle alpha
        this.alpha += this.twinkleSpeed * this.twinkleDir;
        if (this.alpha >= 0.95) {
          this.alpha = 0.95;
          this.twinkleDir = -1;
        } else if (this.alpha <= 0.2) {
          this.alpha = 0.2;
          this.twinkleDir = 1;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 245, 247, ${this.alpha})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = 'rgba(0, 255, 136, 0.4)';
        ctx.fill();
        ctx.shadowBlur = 0; // Reset blur
      }
    }

    let stars = [];
    const initStars = () => {
      const count = Math.min(Math.floor((width * height) / 12000), 90);
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push(new Star(i));
      }
    };

    initStars();

    // Draw constellation lines & calculate real-time clusters
    const renderConstellations = () => {
      const maxDistance = 140;
      const maxDistanceSq = maxDistance * maxDistance;

      // Disjoint set / adjacency for cluster detection
      const adj = Array.from({ length: stars.length }, () => []);

      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistanceSq) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / maxDistance) * 0.22;

            // Draw connection line
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${opacity})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();

            adj[i].push(j);
            adj[j].push(i);
          }
        }

        // Mouse connection
        if (mouse.x !== null && mouse.y !== null) {
          const dx = stars[i].x - mouse.x;
          const dy = stars[i].y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const mouseRadiusSq = mouse.radius * mouse.radius;

          if (distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            const opacity = (1 - dist / mouse.radius) * 0.35;

            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Find star clusters with 3+ connected stars
      const visited = new Array(stars.length).fill(false);
      const clusters = [];

      for (let i = 0; i < stars.length; i++) {
        if (!visited[i] && adj[i].length >= 2) {
          const cluster = [];
          const queue = [i];
          visited[i] = true;

          while (queue.length > 0) {
            const curr = queue.shift();
            cluster.push(stars[curr]);

            for (const neighbor of adj[curr]) {
              if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.push(neighbor);
              }
            }
          }

          if (cluster.length >= 3 && cluster.length <= 8) {
            clusters.push(cluster);
          }
        }
      }

      // Draw constellation labels at cluster centroids
      clusters.forEach((cluster) => {
        // Compute centroid
        let sumX = 0;
        let sumY = 0;
        let minId = Infinity;

        cluster.forEach((star) => {
          sumX += star.x;
          sumY += star.y;
          if (star.id < minId) minId = star.id;
        });

        const cx = sumX / cluster.length;
        const cy = sumY / cluster.length;

        // Deterministic constellation name assignment
        const constIndex = minId % CONSTELLATION_NAMES.length;
        const cInfo = CONSTELLATION_NAMES[constIndex];

        // Draw subtle technical label
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(0, 255, 136, 0.45)';
        ctx.fillText(`+ ${cInfo.name}`, cx + 10, cy - 6);

        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(245, 245, 247, 0.3)';
        ctx.fillText(`${cInfo.symbol} • ${cInfo.coords}`, cx + 10, cy + 8);

        // Faint centroid crosshair
        ctx.strokeStyle = 'rgba(0, 255, 136, 0.25)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.stroke();
      });
    };

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space background
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        Math.max(width, height) / 1.2
      );
      gradient.addColorStop(0, '#07070a');
      gradient.addColorStop(0.5, '#050507');
      gradient.addColorStop(1, '#020203');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Update & Draw Stars
      for (let i = 0; i < stars.length; i++) {
        stars[i].update();
        stars[i].draw();
      }

      // Form & Name Real-Time Constellations
      renderConstellations();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="space-background-canvas" />;
}
