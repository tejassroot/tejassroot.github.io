import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';

const floatingLabels = [
  { text: 'MSRC 2026', position: 'top-6 left-4 sm:left-6' },
  { text: 'ZOT v2.1.22', position: 'top-14 right-3 sm:right-5' },
  { text: 'OWASP API', position: 'bottom-16 left-3 sm:left-5' },
  { text: 'BURP • KALI', position: 'bottom-8 right-4 sm:right-6' },
];

/**
 * Software-projected 3D rotating globe fallback on Canvas 2D when WebGL is unavailable,
 * preserving the crisp titanium wireframe + emerald telemetry aesthetic.
 */
const FallbackCanvasGlobe: React.FC<{ reduced: boolean }> = ({ reduced }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 440;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const R = 152;

    const nodeCount = 104;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });

    let rotY = 0.5;
    let rafId = 0;

    const project = (x: number, y: number, z: number, ry: number) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const tilt = 0.24;
      const ry2 = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const rz2 = y * Math.sin(tilt) + rz * Math.cos(tilt);
      return { px: cx + rx * R, py: cy + ry2 * R, z: rz2 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Subtle outer orbital ring
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Core globe boundary
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(10, 10, 13, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude ellipses
      for (const lat of [-0.62, -0.31, 0, 0.31, 0.62]) {
        const yr = Math.sqrt(1 - lat * lat) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy + lat * R * 0.95, yr, yr * 0.22, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const projected = nodes.map((n) => project(n.x, n.y, n.z, rotY));

      // Telemetry arcs
      for (let i = 0; i < projected.length; i += 14) {
        const a = projected[i];
        const b = projected[(i + 29) % projected.length];
        if (a.z > -0.2 && b.z > -0.2) {
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.quadraticCurveTo(cx, cy - 38, b.px, b.py);
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.36)';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const isEmerald = i % 5 === 0;
        const alpha = p.z > 0 ? 0.85 : 0.18;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.z > 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fillStyle = isEmerald
          ? `rgba(52, 211, 153, ${alpha})`
          : `rgba(228, 228, 231, ${alpha * 0.7})`;
        ctx.fill();
      }

      if (!reduced) {
        rotY += 0.005;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full max-w-[440px] max-h-[440px]"
      aria-label="Interactive 3D security surface globe"
    />
  );
};

export const CyberGlobe3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(() => {
    if (typeof document === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 4.6;

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1.48;

    const coreGeo = new THREE.SphereGeometry(radius * 0.985, 36, 36);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x09090c,
      transparent: true,
      opacity: 0.94,
    });
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const wireGeo = new THREE.IcosahedronGeometry(radius, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1aa,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    const nodeCount = 110;
    const nodePositions: THREE.Vector3[] = [];
    const pointsArray = new Float32Array(nodeCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const vec = new THREE.Vector3(x * radius, y * radius, z * radius);
      nodePositions.push(vec);
      pointsArray[i * 3] = vec.x;
      pointsArray[i * 3 + 1] = vec.y;
      pointsArray[i * 3 + 2] = vec.z;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(pointsArray, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.036,
      transparent: true,
      opacity: 0.85,
    });
    globeGroup.add(new THREE.Points(pointsGeo, pointsMat));

    interface ArcRunner {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      t: number;
      speed: number;
    }
    const arcRunners: ArcRunner[] = [];
    const arcPairs: [number, number][] = [
      [8, 42],
      [15, 73],
      [24, 91],
      [33, 64],
      [48, 102],
      [19, 85],
      [52, 12],
      [67, 98],
    ];

    const packetGeo = new THREE.SphereGeometry(0.028, 8, 8);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    for (const [startIdx, endIdx] of arcPairs) {
      const start = nodePositions[startIdx];
      const end = nodePositions[endIdx];
      if (!start || !end) continue;

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + dist * 0.28);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcPoints = curve.getPoints(36);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.42,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      const packetMesh = new THREE.Mesh(packetGeo, packetMat);
      globeGroup.add(packetMesh);
      arcRunners.push({
        curve,
        mesh: packetMesh,
        t: Math.random(),
        speed: 0.0025 + Math.random() * 0.0025,
      });
    }

    const scanRing1 = new THREE.Mesh(
      new THREE.RingGeometry(radius * 1.16, radius * 1.168, 80),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.14,
      })
    );
    scanRing1.rotation.x = Math.PI * 0.38;
    scanRing1.rotation.y = Math.PI * 0.14;
    scene.add(scanRing1);

    const scanRing2 = new THREE.Mesh(
      new THREE.RingGeometry(radius * 1.28, radius * 1.286, 80),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.18,
      })
    );
    scanRing2.rotation.x = -Math.PI * 0.3;
    scanRing2.rotation.z = Math.PI * 0.22;
    scene.add(scanRing2);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetVelX = 0;
    let targetVelY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetVelY = dx * 0.004;
      targetVelX = dy * 0.004;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      if (!prefersReduced) {
        globeGroup.rotation.y += 0.0024 + targetVelY;
        globeGroup.rotation.x += targetVelX;
        globeGroup.rotation.x = Math.max(-0.6, Math.min(0.6, globeGroup.rotation.x));

        targetVelX *= 0.92;
        targetVelY *= 0.92;

        scanRing1.rotation.z += 0.0025;
        scanRing2.rotation.z -= 0.0018;

        for (const runner of arcRunners) {
          runner.t = (runner.t + runner.speed) % 1;
          const pos = runner.curve.getPoint(runner.t);
          runner.mesh.position.copy(pos);
        }
      }

      renderer?.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      if (renderer) {
        renderer.dispose();
        if (domEl.parentNode === container) {
          container.removeChild(domEl);
        }
      }
    };
  }, [prefersReduced, webglFailed]);

  return (
    <div className="relative w-full aspect-square max-w-[460px] mx-auto flex items-center justify-center select-none">
      {/* Precision Telemetry Frame */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full border border-white/[0.06] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-12 rounded-full bg-emerald-500/[0.05] blur-3xl pointer-events-none"
      />

      {webglFailed ? (
        <FallbackCanvasGlobe reduced={Boolean(prefersReduced)} />
      ) : (
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D security surface globe"
        />
      )}

      {/* Refined Floating Telemetry Labels */}
      {floatingLabels.map((label) => (
        <div
          key={label.text}
          className={`absolute ${label.position} pointer-events-none px-2.5 py-1 rounded-full bg-[#111115]/90 border border-white/10 backdrop-blur-md shadow-xl flex items-center gap-2`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[10px] font-medium text-zinc-200 tracking-wider">
            {label.text}
          </span>
        </div>
      ))}

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[10px] text-zinc-500 tracking-widest uppercase pointer-events-none whitespace-nowrap">
        Drag to inspect surface
      </div>
    </div>
  );
};
