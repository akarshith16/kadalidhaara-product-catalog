import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport Three.js WebGL ambient & scroll-reactive 3D scene
 * featuring woven-fibre torus geometry, botanical emerald forms, and floating natural particles.
 */
const ThreeScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Warm botanical lighting
    const ambientLight = new THREE.AmbientLight(0xfaf8f2, 1.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfff5e4, 1.8);
    dirLight.position.set(6, 8, 8);
    scene.add(dirLight);

    const rimLight = new THREE.PointLight(0x2e5a36, 2.2, 30);
    rimLight.position.set(-6, -4, 6);
    scene.add(rimLight);

    // Main sculpted group (moves with scroll & mouse)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(3.2, 0.2, -2);
    scene.add(sculptureGroup);

    // Golden Banana-Fibre Woven Torus Knot (wireframe + solid hybrid)
    const knotGeo = new THREE.TorusKnotGeometry(2.1, 0.48, 140, 24, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xc4923b,
      roughness: 0.38,
      metalness: 0.15,
      transparent: true,
      opacity: 0.22,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2e5a36,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireMesh = new THREE.Mesh(knotGeo, wireMat);
    wireMesh.scale.setScalar(1.03);
    sculptureGroup.add(wireMesh);

    // Floating Botanical Emerald Rings & Polyhedra
    const floaters = [];
    const icoGeo = new THREE.IcosahedronGeometry(0.42, 0);
    const ringGeo = new THREE.TorusGeometry(0.65, 0.08, 12, 36);

    const emeraldMat = new THREE.MeshStandardMaterial({
      color: 0x2e5a36,
      roughness: 0.4,
      metalness: 0.1,
      transparent: true,
      opacity: 0.26,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc4923b,
      roughness: 0.35,
      metalness: 0.2,
      transparent: true,
      opacity: 0.28,
    });

    const positions = [
      [-4.8, 2.6, -3],
      [-5.5, -2.2, -2],
      [4.5, -2.8, -1.5],
      [0.2, 3.4, -4],
      [-2.2, -3.2, -3.5],
      [5.2, 2.9, -4.5],
    ];

    positions.forEach((pos, idx) => {
      const mesh = new THREE.Mesh(
        idx % 2 === 0 ? icoGeo : ringGeo,
        idx % 2 === 0 ? emeraldMat : goldMat
      );
      mesh.position.set(...pos);
      mesh.userData = {
        baseY: pos[1],
        speed: 0.4 + idx * 0.12,
        offset: idx * 1.1,
      };
      scene.add(mesh);
      floaters.push(mesh);
    });

    // Organic Natural Fibre Particle Field
    const particleCount = 180;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 22;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x2e5a36,
      size: 0.055,
      transparent: true,
      opacity: 0.32,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Track scroll & mouse smoothly
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentScroll += (targetScroll - currentScroll) * 0.06;
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, currentScroll / maxScroll);

      if (!prefersReduced) {
        sculptureGroup.rotation.y = elapsed * 0.14 + scrollRatio * Math.PI * 1.6;
        sculptureGroup.rotation.x = Math.sin(elapsed * 0.2) * 0.15 + scrollRatio * 0.8;
        sculptureGroup.position.x = 3.2 - scrollRatio * 6.4;
        sculptureGroup.position.y = 0.2 - Math.sin(scrollRatio * Math.PI) * 1.2;

        floaters.forEach((m) => {
          m.rotation.x = elapsed * 0.25 * m.userData.speed;
          m.rotation.y = elapsed * 0.3 * m.userData.speed + scrollRatio * 2;
          m.position.y = m.userData.baseY + Math.sin(elapsed * m.userData.speed + m.userData.offset) * 0.35;
        });

        particles.rotation.y = elapsed * 0.02 + scrollRatio * 0.4;
        particles.position.y = scrollRatio * 2.5;
      }

      camera.position.x = currentMouseX * 0.6;
      camera.position.y = -currentMouseY * 0.45;
      camera.lookAt(0, 0, -2);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      wireMat.dispose();
      icoGeo.dispose();
      ringGeo.dispose();
      emeraldMat.dispose();
      goldMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="three-webgl-canvas" aria-hidden="true" />;
};

export default ThreeScene;
