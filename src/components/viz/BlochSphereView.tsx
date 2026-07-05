"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface BlochSphereViewProps {
  title?: string;
  vector?: readonly [number, number, number];
  meshPoints?: Float32Array;
}

export function BlochSphereView({ title = "BlochSphereView", vector }: BlochSphereViewProps) {
  const label = vector ? `d-hat=(${vector.map((v) => v.toFixed(2)).join(", ")})` : "three.js shell";
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    const width = mount.clientWidth || 360;
    const height = mount.clientHeight || 300;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(2.6, 1.8, 2.6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 16),
      new THREE.MeshBasicMaterial({ color: 0x14b8a6, wireframe: true, transparent: true, opacity: 0.35 })
    );
    scene.add(sphere);

    const axes = new THREE.AxesHelper(1.25);
    scene.add(axes);

    const direction = new THREE.Vector3(...(vector ?? [0.4, 0.6, 0.7])).normalize();
    const arrow = new THREE.ArrowHelper(direction, new THREE.Vector3(0, 0, 0), 1.15, 0xf97316, 0.18, 0.09);
    scene.add(arrow);

    let frame = 0;
    const animate = () => {
      sphere.rotation.y += 0.004;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [vector]);

  return (
    <div className="canvas-viz canvas-viz--three">
      <div className="three-mount" ref={mountRef} />
      <div className="canvas-viz__label">
        <strong>{title}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
