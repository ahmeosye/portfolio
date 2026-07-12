"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/anim";

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uEnergy;
  uniform float uSize;
  uniform float uPR;
  attribute float aRand;
  varying float vRand;
  varying float vFade;
  void main() {
    vRand = aRand;
    vec3 p = position;
    float w = sin(uTime * 0.5 + aRand * 17.0) * 0.5
            + sin(uTime * 0.28 + p.y * 2.2 + aRand * 9.0) * 0.5;
    p += normalize(position) * w * (0.10 + uEnergy * 0.38);
    p *= 1.0 + uScroll * 1.7;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.55 + aRand * 1.0) * (1.0 + uEnergy * 0.7);
    gl_PointSize = size * uPR * (9.0 / -mv.z);
    vFade = 1.0 - uScroll;
  }
`;

const FRAG = /* glsl */ `
  uniform float uEnergy;
  varying float vRand;
  varying float vFade;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float a = smoothstep(0.5, 0.12, d);
    vec3 bone = vec3(0.86, 0.85, 0.81);
    vec3 cobalt = vec3(0.30, 0.41, 1.0);
    float accent = step(1.0 - (0.09 + uEnergy * 0.22), vRand);
    vec3 col = mix(bone, cobalt, accent);
    float alpha = a * (0.22 + vRand * 0.5) * vFade;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function HeroCanvas({ introDone }: { introDone: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const wrap = wrapRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // WebGL unavailable — the CSS fallback grid stays
    }

    const small = window.innerWidth < 768;
    const COUNT = small ? 2400 : 5600;
    const R = 2.3;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 40);
    camera.position.z = 7.2;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
    wrap.appendChild(renderer.domElement);

    // fibonacci-distributed shell with radial jitter
    const positions = new Float32Array(COUNT * 3);
    const rands = new Float32Array(COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const jitter = 0.72 + Math.random() * 0.34;
      positions[i * 3] = Math.cos(th) * rad * R * jitter;
      positions[i * 3 + 1] = y * R * jitter;
      positions[i * 3 + 2] = Math.sin(th) * rad * R * jitter;
      rands[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uEnergy: { value: 0 },
      uSize: { value: small ? 2.4 : 2.9 },
      uPR: { value: dpr },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);

    // sparse connective tissue between nearby particles
    const makeLines = (max: number, color: number, opacity: number) => {
      const verts: number[] = [];
      let tries = 0;
      while (verts.length / 6 < max && tries < max * 60) {
        tries++;
        const a = (Math.random() * COUNT) | 0;
        const b = (Math.random() * COUNT) | 0;
        const dx = positions[a * 3] - positions[b * 3];
        const dy = positions[a * 3 + 1] - positions[b * 3 + 1];
        const dz = positions[a * 3 + 2] - positions[b * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < 0.6) {
          verts.push(
            positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2],
            positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]
          );
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      return new THREE.LineSegments(g, m);
    };
    const linesBone = makeLines(small ? 120 : 260, 0xf1efe8, 0.05);
    const linesCobalt = makeLines(small ? 20 : 42, 0x4d68ff, 0.2);

    const group = new THREE.Group();
    group.add(points, linesBone, linesCobalt);
    group.position.x = small ? 0 : 1.7;
    group.position.y = small ? 1.2 : 0.2;
    scene.add(group);

    // sizing
    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // pointer parallax
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // device orientation (mobile)
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      mouse.x = Math.max(-1, Math.min(1, e.gamma / 30));
      mouse.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };
    window.addEventListener("deviceorientation", onOrient);

    // hovering the rotating discipline line energizes the field
    const onEnergy = (e: Event) => {
      const on = (e as CustomEvent).detail?.on;
      gsap.to(uniforms.uEnergy, { value: on ? 1 : 0, duration: 0.9, ease: "power2.out" });
    };
    window.addEventListener("hero-energy", onEnergy);

    // scroll dispersion
    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
      onUpdate: (self) => {
        uniforms.uScroll.value = self.progress;
      },
    });

    // render loop, paused when offscreen or tab hidden
    let running = true;
    let raf = 0;
    let baseY = 0;
    let parY = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      baseY += 0.0014;
      parY += (mouse.x * 0.2 - parY) * 0.035;
      group.rotation.y = baseY + parY;
      group.rotation.x += (mouse.y * 0.16 - group.rotation.x) * 0.035;
      group.rotation.z += (mouse.x * 0.06 - group.rotation.z) * 0.03;
      camera.position.x += (mouse.x * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    tick();

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      st.kill();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onOrient);
      window.removeEventListener("hero-energy", onEnergy);
      geo.dispose();
      mat.dispose();
      linesBone.geometry.dispose();
      (linesBone.material as THREE.Material).dispose();
      linesCobalt.geometry.dispose();
      (linesCobalt.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  // fade the field in once the preloader lifts
  useEffect(() => {
    if (!introDone) return;
    gsap.to(wrapRef.current, { autoAlpha: 1, duration: 1.8, ease: "power2.out", delay: 0.2 });
  }, [introDone]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="absolute inset-0 opacity-0"
      style={{ visibility: "hidden" }}
    />
  );
}
