"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AmbientGoldShader({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: {
        value: new THREE.Vector2(container.clientWidth, container.clientHeight),
      },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float u_time;
        uniform vec2 u_resolution;
        varying vec2 vUv;

        void main() {
          vec2 st = vUv;
          float wave1 = sin(st.x * 4.5 + u_time * 0.45) * 0.5 + 0.5;
          float wave2 = cos(st.y * 3.5 - u_time * 0.35 + st.x * 2.0) * 0.5 + 0.5;
          float blend = smoothstep(0.2, 0.9, wave1 * wave2);

          vec3 navy = vec3(0.075, 0.125, 0.208);
          vec3 deepNavy = vec3(0.047, 0.082, 0.141);
          vec3 gold = vec3(0.620, 0.471, 0.208);

          vec3 color = mix(deepNavy, navy, st.y);
          color = mix(color, gold, blend * 0.28);

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const resize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      uniforms.u_resolution.value.set(w, h);
    };

    resize();
    container.appendChild(renderer.domElement);
    window.addEventListener("resize", resize);

    let rafId = 0;
    const start = performance.now();
    const animate = () => {
      uniforms.u_time.value = (performance.now() - start) / 1000;
      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      material.dispose();
      mesh.geometry.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
