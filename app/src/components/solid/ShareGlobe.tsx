import { onMount } from 'solid-js';
import * as THREE from 'three';

export default function ShareGlobe() {
  let container: HTMLDivElement | undefined;

  onMount(() => {
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Create wireframe globe
    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x4f46e5, 
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Add glowing core
    const coreGeometry = new THREE.SphereGeometry(4.8, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x818cf8,
      transparent: true,
      opacity: 0.1
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    camera.position.z = 15;

    const animate = () => {
      requestAnimationFrame(animate);
      sphere.rotation.y += 0.005;
      sphere.rotation.x += 0.002;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);
  });

  return (
    <div class="relative w-full aspect-square max-w-sm mx-auto group">
      <div class="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full transition-opacity opacity-50 group-hover:opacity-80"></div>
      <div ref={container} class="w-full h-full relative z-10 cursor-pointer" title="Planet Happiness: Global Support Visualization" />
    </div>
  );
}
