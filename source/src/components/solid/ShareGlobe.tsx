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

    // Lights for Realistic Earth Texture
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffeedd, 1.5);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);

    // Realistic Earth texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.crossOrigin = "Anonymous";
    const earthMap = textureLoader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');

    const geometry = new THREE.SphereGeometry(5, 64, 64);
    const material = new THREE.MeshStandardMaterial({ 
      map: earthMap,
      roughness: 0.8,
      metalness: 0.1
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Atmosphere halo
    const haloGeometry = new THREE.SphereGeometry(5.2, 32, 32);
    const haloMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x8C3F23, // Texas Ranger Sunset Atmospheric Glow
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    scene.add(halo);

    camera.position.z = 15;

    const animate = () => {
      requestAnimationFrame(animate);
      sphere.rotation.y += 0.003;
      sphere.rotation.x = 0.2; // slight tilt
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
