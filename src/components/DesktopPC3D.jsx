import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function DesktopPC3D({ onProgress, onLoaded }) {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const onProgressRef = useRef(onProgress);
  const onLoadedRef = useRef(onLoaded);
  onProgressRef.current = onProgress;
  onLoadedRef.current = onLoaded;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4.5, 2.0, 5.0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio & Rim Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x18181b, 1.2);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xffffff, 1.8, 25);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    // Interactive OrbitControls (drag to rotate 3D PC)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.85;
    controls.minPolarAngle = Math.PI / 3.4;
    controls.maxPolarAngle = Math.PI / 2.05;

    let modelGroup = null;
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, loaded, total) => {
      if (total > 0 && onProgressRef.current) {
        onProgressRef.current(Math.min(99, Math.round((loaded / total) * 100)));
      }
    };
    manager.onLoad = () => {
      if (onProgressRef.current) onProgressRef.current(100);
      setLoading(false);
      if (onLoadedRef.current) onLoadedRef.current();
    };
    manager.onError = () => {
      if (onLoadedRef.current) onLoadedRef.current();
    };

    const loader = new GLTFLoader(manager);
    loader.load(
      '/desktop_pc/scene.gltf',
      (gltf) => {
        const model = gltf.scene;

        // Auto-center and normalize scale so it fits cleanly in the Hero
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 5.9;
        const scaleFactor = targetSize / maxDim;

        model.scale.setScalar(scaleFactor);
        model.position.set(
          -center.x * scaleFactor,
          -center.y * scaleFactor - 0.15,
          -center.z * scaleFactor
        );

        modelGroup = new THREE.Group();
        modelGroup.add(model);
        modelGroup.rotation.y = -0.35;
        scene.add(modelGroup);
      },
      undefined,
      () => {
        setError(true);
        setLoading(false);
        if (onLoadedRef.current) onLoadedRef.current();
      }
    );

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (modelGroup) {
        modelGroup.position.y = Math.sin(t * 1.3) * 0.08;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full lg:w-[126%] lg:-ml-[13%] h-[440px] sm:h-[560px] lg:h-[680px] flex items-center justify-center">
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Drag to rotate 3D setup"
      />

      {loading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="border border-white/40 bg-black/40 backdrop-blur-sm px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white">
            Loading 3D Rig...
          </span>
        </div>
      )}

      {error && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="border border-white/40 bg-black/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white">
            3D Model Unavailable
          </span>
        </div>
      )}

      {!loading && !error && (
        <span className="pointer-events-none absolute bottom-2 right-2 font-mono text-[10px] uppercase tracking-widest text-white/65">
          Drag to rotate 3D ↻
        </span>
      )}
    </div>
  );
}
