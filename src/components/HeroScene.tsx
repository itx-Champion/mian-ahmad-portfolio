"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Deterministic PRNG so the network looks the same on every load.
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.35, "rgba(255,255,255,0.85)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Points>(null);

  const { nodes, lines, colors, dust, pulses } = useMemo(() => {
    const N = 420;
    const R = 2.15;
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const rand = rng(7);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const jitter = 1 + (rand() - 0.5) * 0.12;
      pts.push(new THREE.Vector3(Math.cos(th) * r * R * jitter, y * R * jitter, Math.sin(th) * r * R * jitter));
    }
    const nodePos = new Float32Array(N * 3);
    const nodeCol = new Float32Array(N * 3);
    const cA = new THREE.Color("#22d3ee");
    const cB = new THREE.Color("#8b5cf6");
    pts.forEach((p, i) => {
      nodePos.set([p.x, p.y, p.z], i * 3);
      const c = cA.clone().lerp(cB, (p.y / R + 1) / 2);
      nodeCol.set([c.r, c.g, c.b], i * 3);
    });
    const seg: number[] = [];
    const segCol: number[] = [];
    for (let i = 0; i < N; i++) {
      let made = 0;
      for (let j = i + 1; j < N && made < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.42) {
          seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          const c = cA.clone().lerp(cB, (pts[i].y / R + 1) / 2);
          segCol.push(c.r, c.g, c.b, c.r, c.g, c.b);
          made++;
        }
      }
    }
    const D = 900;
    const dustPos = new Float32Array(D * 3);
    for (let i = 0; i < D; i++) {
      const a = rand() * Math.PI * 2;
      const rr = R + 0.6 + rand() * 2.4;
      const h = (rand() - 0.5) * 3.4;
      dustPos.set([Math.cos(a) * rr, h, Math.sin(a) * rr], i * 3);
    }
    const P = 40;
    const pulsePos = new Float32Array(P * 3);
    for (let i = 0; i < P; i++) {
      const p = pts[Math.floor(rand() * N)];
      pulsePos.set([p.x * 1.01, p.y * 1.01, p.z * 1.01], i * 3);
    }
    return {
      nodes: nodePos,
      colors: nodeCol,
      lines: { pos: new Float32Array(seg), col: new Float32Array(segCol) },
      dust: dustPos,
      pulses: pulsePos,
    };
  }, []);

  const tex = useMemo(() => dotTexture(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.08;
    const tx = state.pointer.y * 0.25;
    const tz = state.pointer.x * 0.12;
    g.rotation.x += (tx - g.rotation.x) * 0.04;
    g.rotation.z += (tz - g.rotation.z) * 0.04;
    if (pulse.current) {
      const m = pulse.current.material as THREE.PointsMaterial;
      m.size = 0.09 + Math.sin(state.clock.elapsedTime * 2.4) * 0.035;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} map={tex} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines.pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[lines.col, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <points ref={pulse}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulses, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.1} map={tex} color="#a5f3fc" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.022} map={tex} color="#94a3b8" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Network />
      </Canvas>
    </div>
  );
}
