import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VIEW_PALETTES = {
  overview: { primary: 0x165b45, accent: 0xd4b062, speed: 0.0028 },
  longevity: { primary: 0x1e6b52, accent: 0x9bd2b9, speed: 0.0034 },
  spatial: { primary: 0x134e3a, accent: 0xe6c373, speed: 0.0032 },
  sanctuary: { primary: 0x1b4d3e, accent: 0xd9b36c, speed: 0.0024 },
};

/**
 * Architectural 60fps Three.js Sculptural Double-Helix DNA.
 * Uses continuous smooth Catmull-Rom tubular ribbons + delicate micro-nodes
 * for an understated luxury gallery aesthetic (never cartoonish or toy-like).
 */
export default function ContinuousDNA({
  activeView = 'overview',
  variant = 'ambient',
  dnaMode = 'baseline',
  className = '',
}) {
  const containerRef = useRef(null);
  const modeRef = useRef({ activeView, dnaMode });

  useEffect(() => {
    modeRef.current = { activeView, dnaMode };
  }, [activeView, dnaMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.z = variant === 'ambient' ? 30 : 23;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xfff5ea, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf6dfb0, 2.2);
    keyLight.position.set(14, 18, 14);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4ea383, 1.6);
    rimLight.position.set(-14, -12, -8);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    if (variant === 'ambient') {
      rootGroup.position.set(7.5, 0, -5);
      rootGroup.rotation.z = -0.28;
    } else {
      rootGroup.rotation.z = -0.18;
    }
    scene.add(rootGroup);

    const helixGroup = new THREE.Group();
    rootGroup.add(helixGroup);

    const palette = VIEW_PALETTES[activeView] || VIEW_PALETTES.overview;

    const emeraldStrandMat = new THREE.MeshStandardMaterial({
      color: palette.primary,
      metalness: 0.45,
      roughness: 0.28,
      transparent: true,
      opacity: variant === 'ambient' ? 0.22 : 0.92,
    });

    const goldStrandMat = new THREE.MeshStandardMaterial({
      color: palette.accent,
      metalness: 0.72,
      roughness: 0.22,
      transparent: true,
      opacity: variant === 'ambient' ? 0.26 : 0.96,
    });

    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf7e3b5,
      metalness: 0.8,
      roughness: 0.18,
      transparent: true,
      opacity: variant === 'ambient' ? 0.28 : 0.95,
    });

    const rungMat = new THREE.LineBasicMaterial({
      color: 0xd4b062,
      transparent: true,
      opacity: variant === 'ambient' ? 0.1 : 0.3,
    });

    const steps = 96;
    const radius = variant === 'ambient' ? 3.8 : 3.35;
    const heightSpread = variant === 'ambient' ? 25 : 17.5;

    const pointsA = [];
    const pointsB = [];

    for (let i = 0; i <= steps; i += 1) {
      const frac = i / steps;
      const t = frac * Math.PI * 4.5;
      const y = frac * heightSpread - heightSpread / 2;
      pointsA.push(new THREE.Vector3(Math.cos(t) * radius, y, Math.sin(t) * radius));
      pointsB.push(new THREE.Vector3(Math.cos(t + Math.PI) * radius, y, Math.sin(t + Math.PI) * radius));
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA);
    const curveB = new THREE.CatmullRomCurve3(pointsB);

    const tubeRadius = variant === 'ambient' ? 0.055 : 0.075;
    const tubeGeoA = new THREE.TubeGeometry(curveA, 140, tubeRadius, 12, false);
    const tubeGeoB = new THREE.TubeGeometry(curveB, 140, tubeRadius, 12, false);

    helixGroup.add(new THREE.Mesh(tubeGeoA, emeraldStrandMat));
    helixGroup.add(new THREE.Mesh(tubeGeoB, goldStrandMat));

    // Delicate architectural base-pair rungs & micro-nodes
    const nodeGeo = new THREE.SphereGeometry(variant === 'ambient' ? 0.075 : 0.105, 14, 14);
    const disposables = [tubeGeoA, tubeGeoB, nodeGeo];
    const pulseNodes = [];

    for (let i = 3; i < steps; i += 4) {
      const pA = pointsA[i];
      const pB = pointsB[i];

      const rungGeo = new THREE.BufferGeometry().setFromPoints([pA, pB]);
      disposables.push(rungGeo);
      helixGroup.add(new THREE.Line(rungGeo, rungMat));

      const mA = new THREE.Mesh(nodeGeo, nodeMat);
      mA.position.copy(pA);
      helixGroup.add(mA);
      pulseNodes.push(mA);

      const mB = new THREE.Mesh(nodeGeo, nodeMat);
      mB.position.copy(pB);
      helixGroup.add(mB);
      pulseNodes.push(mB);
    }

    // Subtle drifting light motes
    const moteCount = variant === 'ambient' ? 18 : 28;
    const motes = [];
    const moteGeo = new THREE.SphereGeometry(0.04, 8, 8);
    disposables.push(moteGeo);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xe6c373,
      transparent: true,
      opacity: variant === 'ambient' ? 0.2 : 0.5,
    });

    for (let j = 0; j < moteCount; j += 1) {
      const mesh = new THREE.Mesh(moteGeo, moteMat);
      const theta = Math.random() * Math.PI * 2;
      const dist = 4.6 + Math.random() * 4.5;
      mesh.position.set(
        dist * Math.cos(theta),
        (Math.random() - 0.5) * 16,
        dist * Math.sin(theta)
      );
      mesh.userData = {
        origY: mesh.position.y,
        speed: 0.45 + Math.random() * 0.65,
        angle: Math.random() * Math.PI * 2,
      };
      rootGroup.add(mesh);
      motes.push(mesh);
    }

    // Minimalist hairline orbital ring on stage variant
    let ringMesh = null;
    if (variant === 'stage') {
      const ringGeo = new THREE.TorusGeometry(6.2, 0.015, 12, 160);
      disposables.push(ringGeo);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xd4b062,
        transparent: true,
        opacity: 0.22,
      });
      ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.4;
      rootGroup.add(ringMesh);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let prevX = 0;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotY = nx * (variant === 'ambient' ? 0.22 : 0.42);
      targetRotX = ny * (variant === 'ambient' ? 0.14 : 0.25);
      if (isDragging && variant === 'stage') {
        dragOffsetY += (e.clientX - prevX) * 0.0065;
        prevX = e.clientX;
      }
    };

    const onPointerDown = (e) => {
      if (variant !== 'stage') return;
      isDragging = true;
      prevX = e.clientX;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    if (variant === 'stage') {
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { activeView: curView, dnaMode: curMode } = modeRef.current;
      const activePalette = VIEW_PALETTES[curView] || VIEW_PALETTES.overview;

      const modeMult = curMode === 'redox' ? 1.55 : curMode === 'circadian' ? 0.85 : 1.0;
      const scrollRatio = window.scrollY * 0.0014;

      if (!reducedMotion) {
        helixGroup.rotation.y += activePalette.speed * modeMult;
        motes.forEach((m) => {
          m.position.y = m.userData.origY + Math.sin(t * m.userData.speed + m.userData.angle) * 0.42;
        });

        if (curMode === 'redox') {
          pulseNodes.forEach((n, idx) => {
            n.scale.setScalar(1 + Math.sin(t * 2.8 - idx * 0.22) * 0.22);
          });
        } else {
          pulseNodes.forEach((n) => n.scale.setScalar(1));
        }

        if (ringMesh) {
          ringMesh.rotation.z += 0.002 * modeMult;
        }
      }

      rootGroup.rotation.y += (targetRotY + dragOffsetY + scrollRatio - rootGroup.rotation.y) * 0.045;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.045;

      emeraldStrandMat.color.lerp(new THREE.Color(activePalette.primary), 0.04);
      const targetAccent = curMode === 'circadian' ? 0xe0a958 : activePalette.accent;
      goldStrandMat.color.lerp(new THREE.Color(targetAccent), 0.04);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (variant === 'stage') {
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);
      }
      disposables.forEach((g) => g.dispose());
      emeraldStrandMat.dispose();
      goldStrandMat.dispose();
      nodeMat.dispose();
      rungMat.dispose();
      moteMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return <div ref={containerRef} className={className} aria-hidden={variant === 'ambient'} />;
}
