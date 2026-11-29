import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { weddingData } from '../data/weddingInfo';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const LoveStory3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const milestones = weddingData.milestones10Years;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1B090D');
    scene.fog = new THREE.FogExp2('#1B090D', 0.045);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 5.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Ambient + Warm Champagne Point Lights
    const ambient = new THREE.AmbientLight('#FAF6F2', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.PointLight('#E5D1B0', 2.2, 25);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#D95368', 1.8, 25);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // 10-Year Curved 3D Ribbon Path
    const nodePositions = milestones.map((_, idx) => {
      const x = (idx - (milestones.length - 1) / 2) * 3.1;
      const y = Math.sin(idx * 1.15) * 0.55;
      const z = -Math.abs(idx - 2) * 0.4;
      return new THREE.Vector3(x, y, z);
    });

    const curve = new THREE.CatmullRomCurve3(nodePositions);
    const tubeGeo = new THREE.TubeGeometry(curve, 90, 0.028, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: '#C8A97E',
      emissive: '#7B111E',
      emissiveIntensity: 0.45,
      metalness: 0.75,
      roughness: 0.25,
    });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(tubeMesh);

    // Floating Starfield Particles
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 22;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#F5D6B8',
      size: 0.055,
      transparent: true,
      opacity: 0.75,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 3D Photo Cards + Glowing Rings for Each Milestone
    const textureLoader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    const cardGroups: THREE.Group[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [tubeGeo, starGeo];
    const materialsToDispose: THREE.Material[] = [tubeMat, starMat];

    milestones.forEach((m, idx) => {
      const group = new THREE.Group();
      group.position.copy(nodePositions[idx]);

      // Outer Champagne Frame
      const frameGeo = new THREE.BoxGeometry(1.62, 2.12, 0.06);
      const frameMat = new THREE.MeshStandardMaterial({
        color: '#C8A97E',
        metalness: 0.7,
        roughness: 0.3,
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      group.add(frameMesh);

      // Photo Plane
      const tex = textureLoader.load(m.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.push(tex);

      const photoGeo = new THREE.PlaneGeometry(1.48, 1.98);
      const photoMat = new THREE.MeshBasicMaterial({ map: tex });
      const photoMesh = new THREE.Mesh(photoGeo, photoMat);
      photoMesh.position.z = 0.036;
      group.add(photoMesh);

      // Glowing Orbit Ring
      const ringGeo = new THREE.TorusGeometry(1.28, 0.015, 12, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#F5B7B7',
        transparent: true,
        opacity: 0.35,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.4;
      group.add(ringMesh);

      geometriesToDispose.push(frameGeo, photoGeo, ringGeo);
      materialsToDispose.push(frameMat, photoMat, ringMat);

      scene.add(group);
      cardGroups.push(group);
    });

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const targetCamPos = new THREE.Vector3();
    const lookAtPos = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = activeIndexRef.current;
      const focusNode = nodePositions[idx];

      // Smoothly move camera toward focused milestone + pointer drag offset
      targetCamPos.set(
        focusNode.x + dragOffsetRef.current.x * 1.4,
        focusNode.y + 0.2 + dragOffsetRef.current.y * 0.9,
        focusNode.z + 4.0
      );
      camera.position.lerp(targetCamPos, 0.07);

      lookAtPos.set(focusNode.x, focusNode.y, focusNode.z);
      camera.lookAt(lookAtPos);

      // Gently float cards & highlight active card
      cardGroups.forEach((grp, i) => {
        const isActive = i === idx;
        const targetScale = isActive ? 1.08 : 0.78;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        grp.position.y = nodePositions[i].y + Math.sin(t * 1.4 + i) * 0.06;
        grp.rotation.y = isActive
          ? Math.sin(t * 0.7) * 0.08 + dragOffsetRef.current.x * 0.25
          : (i < idx ? 0.22 : -0.22);
      });

      stars.rotation.y = t * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [milestones]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = (e.clientX - lastPointerRef.current.x) / 160;
    const dy = (e.clientY - lastPointerRef.current.y) / 160;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragOffsetRef.current = {
      x: Math.max(-1, Math.min(1, dragOffsetRef.current.x - dx)),
      y: Math.max(-0.8, Math.min(0.8, dragOffsetRef.current.y + dy)),
    };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    dragOffsetRef.current = { x: 0, y: 0 };
  };

  const current = milestones[activeIndex];

  return (
    <section className="py-10 px-4 bg-[#1B090D] text-[#FAF6F2]">
      <div className="text-center mb-5">
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.28em] uppercase text-[#E5D1B0]">
          <Sparkles className="w-3.5 h-3.5" />
          3D Interactive Journey
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#FAF6F2] mt-1">
          10 Years Love Story
        </h2>
        <p className="text-[11px] text-[#F5B7B7]/80 mt-1">
          Chạm &amp; kéo để xoay không gian 3D hoặc chọn từng cột mốc
        </p>
      </div>

      {/* Three.js Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="w-full h-[290px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#C8A97E]/30 cursor-grab active:cursor-grabbing touch-none shadow-inner"
      />

      {/* Year Selector Pills */}
      <div className="flex items-center justify-center gap-1.5 mt-4 flex-wrap">
        {milestones.map((m, idx) => (
          <button
            key={m.year}
            onClick={() => setActiveIndex(idx)}
            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all ${
              idx === activeIndex
                ? 'bg-[#C8A97E] text-[#1B090D] shadow-md scale-105'
                : 'bg-white/10 text-[#FAF6F2]/75 hover:bg-white/20'
            }`}
          >
            {m.year}
          </button>
        ))}
      </div>

      {/* Active Milestone Caption Card */}
      <div className="mt-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center justify-between gap-3">
        <button
          onClick={() => setActiveIndex((prev) => (prev - 1 + milestones.length) % milestones.length)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 shrink-0"
          aria-label="Cột mốc trước"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center min-w-0">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#E5D1B0]">
            {current.year} · {current.subtitle}
          </p>
          <h3 className="font-editorial text-xl text-white font-semibold mt-0.5">
            {current.title}
          </h3>
          <p className="text-xs text-[#FAF6F2]/80 mt-1 leading-relaxed">{current.description}</p>
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev + 1) % milestones.length)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 shrink-0"
          aria-label="Cột mốc tiếp"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
