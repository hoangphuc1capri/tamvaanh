import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { weddingData } from '../data/weddingInfo';
import { ChevronLeft, ChevronRight, Sparkles, Compass } from 'lucide-react';

export const LoveStory3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const chapters = weddingData.loveChapters;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1B090D');
    scene.fog = new THREE.FogExp2('#1B090D', 0.055);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm Editorial Lighting
    const ambient = new THREE.AmbientLight('#FAF6F2', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.PointLight('#E5D1B0', 2.4, 25);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#D95368', 2.0, 25);
    rimLight.position.set(-4, -1.5, 4);
    scene.add(rimLight);

    // Orbital Carousel Group
    const carouselGroup = new THREE.Group();
    scene.add(carouselGroup);

    const radius = 3.1;
    const angleStep = (Math.PI * 2) / chapters.length;

    // Twin Champagne Orbital Halo Rings
    const outerHaloGeo = new THREE.TorusGeometry(radius + 0.35, 0.014, 16, 100);
    const outerHaloMat = new THREE.MeshStandardMaterial({
      color: '#C8A97E',
      emissive: '#7B111E',
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.25,
    });
    const outerHalo = new THREE.Mesh(outerHaloGeo, outerHaloMat);
    outerHalo.rotation.x = Math.PI / 2;
    outerHalo.position.y = -1.22;
    carouselGroup.add(outerHalo);

    const innerHaloGeo = new THREE.TorusGeometry(radius - 0.5, 0.008, 12, 80);
    const innerHaloMat = new THREE.MeshBasicMaterial({
      color: '#F5B7B7',
      transparent: true,
      opacity: 0.28,
    });
    const innerHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat);
    innerHalo.rotation.x = Math.PI / 2;
    innerHalo.position.y = 1.28;
    carouselGroup.add(innerHalo);

    // Floating Starlight Dust
    const starCount = 300;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#F5D6B8',
      size: 0.05,
      transparent: true,
      opacity: 0.72,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Framed 3D Portrait Cards Arranged Around the Orbit
    const textureLoader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = [];
    const cardGroups: THREE.Group[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [outerHaloGeo, innerHaloGeo, starGeo];
    const materialsToDispose: THREE.Material[] = [outerHaloMat, innerHaloMat, starMat];

    chapters.forEach((chapter, idx) => {
      const group = new THREE.Group();
      const angle = idx * angleStep;

      group.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
      group.rotation.y = angle;

      // Champagne Gold Outer Frame
      const frameGeo = new THREE.BoxGeometry(1.66, 2.18, 0.06);
      const frameMat = new THREE.MeshStandardMaterial({
        color: '#C8A97E',
        metalness: 0.72,
        roughness: 0.28,
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      group.add(frameMesh);

      // Matte Ivory Inner Bezel
      const bezelGeo = new THREE.PlaneGeometry(1.56, 2.08);
      const bezelMat = new THREE.MeshBasicMaterial({ color: '#FAF6F2' });
      const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
      bezelMesh.position.z = 0.032;
      group.add(bezelMesh);

      // Photo Plane
      const tex = textureLoader.load(chapter.image);
      tex.colorSpace = THREE.SRGBColorSpace;
      textures.push(tex);

      const photoGeo = new THREE.PlaneGeometry(1.46, 1.98);
      const photoMat = new THREE.MeshBasicMaterial({ map: tex });
      const photoMesh = new THREE.Mesh(photoGeo, photoMat);
      photoMesh.position.z = 0.036;
      group.add(photoMesh);

      geometriesToDispose.push(frameGeo, bezelGeo, photoGeo);
      materialsToDispose.push(frameMat, bezelMat, photoMat);

      carouselGroup.add(group);
      cardGroups.push(group);
    });

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    let currentAngle = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = activeIndexRef.current;

      // Shortest angular interpolation to bring active card to front (z = +radius)
      const targetAngle = -idx * angleStep + dragOffsetRef.current.x * 0.55;
      let delta = targetAngle - currentAngle;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      currentAngle += delta * 0.08;

      carouselGroup.rotation.y = currentAngle;
      carouselGroup.rotation.x = THREE.MathUtils.lerp(
        carouselGroup.rotation.x,
        dragOffsetRef.current.y * 0.22,
        0.08
      );

      // Subtle floating motion & scale emphasis on active card
      cardGroups.forEach((grp, i) => {
        const isActive = i === idx;
        const targetScale = isActive ? 1.1 : 0.84;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        grp.position.y = Math.sin(t * 1.4 + i * 1.1) * 0.06;
      });

      stars.rotation.y = t * 0.025;
      stars.rotation.x = Math.sin(t * 0.2) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.position.z = w >= 640 ? 5.6 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();

    // Native non-passive touch events to prevent browser back-navigation gesture
    const handleNativeTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        isDraggingRef.current = true;
        lastPointerRef.current = { x: touch.clientX, y: touch.clientY };
      }
    };

    const handleNativeTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || e.touches.length === 0) return;
      // Prevent browser edge-swipe back navigation in iOS Safari & In-App WebViews (Zalo/Messenger)
      if (e.cancelable) {
        e.preventDefault();
      }
      const touch = e.touches[0];
      const dx = (touch.clientX - lastPointerRef.current.x) / 140;
      const dy = (touch.clientY - lastPointerRef.current.y) / 140;
      lastPointerRef.current = { x: touch.clientX, y: touch.clientY };
      dragOffsetRef.current = {
        x: Math.max(-1.2, Math.min(1.2, dragOffsetRef.current.x + dx)),
        y: Math.max(-0.8, Math.min(0.8, dragOffsetRef.current.y + dy)),
      };
    };

    const handleNativeTouchEnd = () => {
      if (isDraggingRef.current) {
        if (dragOffsetRef.current.x > 0.3) {
          setActiveIndex((prev) => (prev - 1 + chapters.length) % chapters.length);
        } else if (dragOffsetRef.current.x < -0.3) {
          setActiveIndex((prev) => (prev + 1) % chapters.length);
        }
      }
      isDraggingRef.current = false;
      dragOffsetRef.current = { x: 0, y: 0 };
    };

    container.addEventListener('touchstart', handleNativeTouchStart, { passive: true });
    container.addEventListener('touchmove', handleNativeTouchMove, { passive: false });
    container.addEventListener('touchend', handleNativeTouchEnd, { passive: true });
    container.addEventListener('touchcancel', handleNativeTouchEnd, { passive: true });

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('touchstart', handleNativeTouchStart);
      container.removeEventListener('touchmove', handleNativeTouchMove);
      container.removeEventListener('touchend', handleNativeTouchEnd);
      container.removeEventListener('touchcancel', handleNativeTouchEnd);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [chapters]);

  // Pointer events for desktop mouse dragging
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return; // Handled by native touch listeners
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !isDraggingRef.current) return;
    const dx = (e.clientX - lastPointerRef.current.x) / 140;
    const dy = (e.clientY - lastPointerRef.current.y) / 140;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragOffsetRef.current = {
      x: Math.max(-1.2, Math.min(1.2, dragOffsetRef.current.x + dx)),
      y: Math.max(-0.8, Math.min(0.8, dragOffsetRef.current.y + dy)),
    };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    if (isDraggingRef.current) {
      if (dragOffsetRef.current.x > 0.3) {
        setActiveIndex((prev) => (prev - 1 + chapters.length) % chapters.length);
      } else if (dragOffsetRef.current.x < -0.3) {
        setActiveIndex((prev) => (prev + 1) % chapters.length);
      }
    }
    isDraggingRef.current = false;
    dragOffsetRef.current = { x: 0, y: 0 };
  };

  const current = chapters[activeIndex];

  return (
    <section id="story-3d" className="py-10 px-4 bg-[#1B090D] text-[#FAF6F2]">
      <div className="text-center mb-5">
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.28em] uppercase text-[#E5D1B0]">
          <Sparkles className="w-3.5 h-3.5" />
          3D Interactive Gallery
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#FAF6F2] mt-1">
          Our Love Chapters
        </h2>
        <p className="text-[11px] text-[#F5B7B7]/80 mt-1 inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-[#E5D1B0]" />
          <span>Chạm nút mũi tên hoặc chọn từng chương để chuyển ảnh</span>
        </p>
      </div>

      {/* Three.js Orbital Canvas with Direct Touch-Safe Controls */}
      <div className="relative w-full rounded-2xl overflow-hidden border border-[#C8A97E]/30 shadow-inner">
        {/* Canvas */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-full h-[290px] sm:h-[320px] cursor-grab active:cursor-grabbing select-none"
          style={{ overscrollBehaviorX: 'none', touchAction: 'pan-y' }}
        />

        {/* Floating Tap Buttons for safe one-touch navigation (prevents edge-swipe exit) */}
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev - 1 + chapters.length) % chapters.length)}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[#FAF6F2] hover:bg-[#7B111E] hover:border-[#C8A97E] active:scale-95 flex items-center justify-center transition-all shadow-md"
          aria-label="Xem chương trước"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % chapters.length)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[#FAF6F2] hover:bg-[#7B111E] hover:border-[#C8A97E] active:scale-95 flex items-center justify-center transition-all shadow-md"
          aria-label="Xem chương tiếp theo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Chapter counter badge */}
        <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#E5D1B0] pointer-events-none select-none">
          {activeIndex + 1} / {chapters.length}
        </div>
      </div>

      {/* Chapter Selector Pills */}
      <div className="flex items-center justify-center gap-1.5 mt-4 flex-wrap">
        {chapters.map((chapter, idx) => (
          <button
            key={chapter.tag}
            onClick={() => setActiveIndex(idx)}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider transition-all ${
              idx === activeIndex
                ? 'bg-[#C8A97E] text-[#1B090D] shadow-md scale-105'
                : 'bg-white/10 text-[#FAF6F2]/75 hover:bg-white/20'
            }`}
          >
            {chapter.tag}
          </button>
        ))}
      </div>

      {/* Active Chapter Caption Card */}
      <div className="mt-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center justify-between gap-3">
        <button
          onClick={() => setActiveIndex((prev) => (prev - 1 + chapters.length) % chapters.length)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 shrink-0"
          aria-label="Chương trước"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center min-w-0">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#E5D1B0]">
            {current.tag} · {current.subtitle}
          </p>
          <h3 className="font-editorial text-xl text-white font-semibold mt-0.5">
            {current.title}
          </h3>
          <p className="text-xs text-[#FAF6F2]/80 mt-1 leading-relaxed">{current.description}</p>
        </div>

        <button
          onClick={() => setActiveIndex((prev) => (prev + 1) % chapters.length)}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 shrink-0"
          aria-label="Chương tiếp theo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
