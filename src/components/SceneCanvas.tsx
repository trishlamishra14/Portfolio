'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    // Particles
    const N = window.innerWidth < 768 ? 900 : 1500;
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    const palette = [
      new THREE.Color(0xa855f7),
      new THREE.Color(0xec4899),
      new THREE.Color(0x22d3ee),
    ];
    for (let i = 0; i < N; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
      const c = palette[Math.floor(Math.random() * 3)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pGeom, pMat);
    scene.add(points);

    // Floating wireframe shapes
    const shapes: THREE.Mesh[] = [];
    const shapeCount = window.innerWidth < 768 ? 6 : 10;
    const geometries = [
      new THREE.IcosahedronGeometry(0.4, 0),
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.TetrahedronGeometry(0.5, 0),
      new THREE.TorusGeometry(0.3, 0.08, 8, 16),
    ];
    for (let i = 0; i < shapeCount; i++) {
      const g = geometries[Math.floor(Math.random() * geometries.length)];
      const color = palette[Math.floor(Math.random() * 3)];
      const m = new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12 - 4
      );
      mesh.userData.spinX = (Math.random() - 0.5) * 0.012;
      mesh.userData.spinY = (Math.random() - 0.5) * 0.012;
      mesh.userData.float = Math.random() * Math.PI * 2;
      scene.add(mesh);
      shapes.push(mesh);
    }

    // Grid floor
    const gridSize = 30;
    const gridDiv = 30;
    const verts: number[] = [];
    for (let i = 0; i <= gridDiv; i++) {
      const t = (i / gridDiv) * gridSize - gridSize / 2;
      verts.push(-gridSize / 2, -4, t, gridSize / 2, -4, t);
      verts.push(t, -4, -gridSize / 2, t, -4, gridSize / 2);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.12,
    });
    const grid = new THREE.LineSegments(gridGeo, gridMat);
    scene.add(grid);

    let pX = 0, pY = 0, cX = 0, cY = 0;
    const onMove = (e: MouseEvent) => {
      pX = e.clientX / window.innerWidth - 0.5;
      pY = e.clientY / window.innerHeight - 0.5;
    };
    document.addEventListener('mousemove', onMove);

    let scrollY = 0, targetScroll = 0;
    const onScroll = () => {
      targetScroll =
        window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      scrollY += (targetScroll - scrollY) * 0.08;
      cX += (pX - cX) * 0.06;
      cY += (pY - cY) * 0.06;

      points.rotation.y = t * 0.02 + cX * 0.4;
      points.rotation.x = cY * 0.3;

      camera.position.y = -scrollY * 1.2;
      camera.rotation.x = scrollY * 0.15;

      shapes.forEach((s) => {
        s.rotation.x += s.userData.spinX;
        s.rotation.y += s.userData.spinY;
        s.position.y += Math.sin(t + s.userData.float) * 0.003;
      });

      gridMat.opacity = 0.12 + Math.sin(t * 0.8) * 0.05;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      pGeom.dispose();
      pMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      shapes.forEach((s) => {
        s.geometry.dispose();
        (s.material as THREE.Material).dispose();
      });
    };
  }, []);

  return <canvas id="scene-canvas" ref={canvasRef} aria-hidden="true" />;
}
