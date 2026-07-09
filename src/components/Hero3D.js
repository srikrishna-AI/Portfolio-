"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Hero3D() {
  const mountRef = useRef(null);
  const [isLowMotion, setIsLowMotion] = useState(false);
  const [webGlSupported, setWebGlSupported] = useState(true);

  useEffect(() => {
    // Check user preference for reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsLowMotion(mediaQuery.matches);
    
    const handleMotionChange = (e) => {
      setIsLowMotion(e.matches);
    };
    
    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    // Return early if user prefers reduced motion or WebGL is not supported
    if (isLowMotion) return;

    const currentMount = mountRef.current;
    if (!currentMount) return;

    let width = currentMount.clientWidth;
    let height = currentMount.clientHeight;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 120;
    camera.position.y = 45;
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      currentMount.appendChild(renderer.domElement);
    } catch (e) {
      console.warn("WebGL not supported by browser", e);
      setWebGlSupported(false);
      return;
    }

    // Grid details for particles
    const particleCount = 1800;
    const columns = 60;
    const rows = 30;
    const spacingX = 4.5;
    const spacingY = 4.5;
    
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color("#06b6d4");
    const colorIndigo = new THREE.Color("#6366f1");

    // Initialize particles coordinates and colors
    let index = 0;
    for (let i = 0; i < columns; i++) {
      for (let j = 0; j < rows; j++) {
        // Center the grid around origin
        const x = (i - columns / 2) * spacingX;
        const z = (j - rows / 2) * spacingY;
        const y = 0;

        positions[index * 3] = x;
        positions[index * 3 + 1] = y;
        positions[index * 3 + 2] = z;

        // Blend cyan and indigo colors based on positions
        const ratio = i / columns;
        const mixedColor = colorCyan.clone().lerp(colorIndigo, ratio);
        colors[index * 3] = mixedColor.r;
        colors[index * 3 + 1] = mixedColor.g;
        colors[index * 3 + 2] = mixedColor.b;

        index++;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom Particle Canvas texture (perfect circle instead of square pixel)
    const createCanvasTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.5, "rgba(255, 255, 255, 0.4)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvas);
    };

    const material = new THREE.PointsMaterial({
      size: 1.4,
      map: createCanvasTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Track mouse coordinates
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      // Scale mouse coordinates to [-1, 1] relative to window center
      targetMouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      targetMouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      
      // Interpolate mouse movement for smooth lagging effect
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Rotate scene slightly based on mouse
      particles.rotation.y = elapsedTime * 0.03 + mouseX * 0.08;
      particles.rotation.x = mouseY * 0.04;

      // Update positions of the particle grid using formula
      const positionAttr = geometry.attributes.position;
      const posArray = positionAttr.array;

      let idx = 0;
      for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
          const x = (i - columns / 2) * spacingX;
          const z = (j - rows / 2) * spacingY;
          
          // Wavy ripple calculated with time + distance + mouse influence
          const distFromCenter = Math.sqrt(x * x + z * z);
          const ripple = Math.sin(distFromCenter * 0.08 - elapsedTime * 1.5) * 5.0;
          const noise = Math.cos(x * 0.1 + elapsedTime) * Math.sin(z * 0.1 + elapsedTime) * 2.0;
          
          // Influence of mouse proximity
          const mouseDist = Math.sqrt(
            Math.pow(x - mouseX * 60, 2) + Math.pow(z - mouseY * 30, 2)
          );
          const mousePush = Math.exp(-mouseDist * 0.06) * 12.0;

          // Write new height (Y coordinate)
          posArray[idx * 3 + 1] = ripple + noise + mousePush - 8;

          idx++;
        }
      }

      positionAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      width = mountRef.current.clientWidth;
      height = mountRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [isLowMotion]);

  // Fallback layout if reduced motion or WebGL is not supported
  if (isLowMotion || !webGlSupported) {
    return (
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent-cyan/10 via-zinc-950/20 to-zinc-950" />
    );
  }

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 z-0 opacity-80 pointer-events-none overflow-hidden" 
      style={{ minHeight: "100%" }}
    />
  );
}
