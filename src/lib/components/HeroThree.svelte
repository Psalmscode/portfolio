<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let container;
  let renderer, scene, camera, mesh, wireMesh, animId;
  let mouseX = 0, mouseY = 0;

  onMount(async () => {
    if (!browser) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const THREE = await import('three');

    const w = container.offsetWidth;
    const h = container.offsetHeight;

    // Scene
    scene    = new THREE.Scene();
    camera   = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.z = 4;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Icosahedron base
    const geo     = new THREE.IcosahedronGeometry(1.3, 1);
    const mat     = new THREE.MeshStandardMaterial({
      color:       0x00dc82,
      emissive:    0x00dc82,
      emissiveIntensity: 0.08,
      metalness:   0.6,
      roughness:   0.3,
      transparent: true,
      opacity:     0.18,
      wireframe:   false,
    });
    mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Wireframe overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color:       0x00dc82,
      wireframe:   true,
      transparent: true,
      opacity:     0.35,
    });
    wireMesh = new THREE.Mesh(geo, wireMat);
    wireMesh.scale.setScalar(1.01);
    scene.add(wireMesh);

    // Outer shell
    const outerGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color:       0x00dc82,
      wireframe:   true,
      transparent: true,
      opacity:     0.08,
    });
    scene.add(new THREE.Mesh(outerGeo, outerMat));

    // Lighting
    const ambient = new THREE.AmbientLight(0x00dc82, 0.4);
    scene.add(ambient);
    const point = new THREE.PointLight(0x00dc82, 2, 10);
    point.position.set(3, 3, 3);
    scene.add(point);
    const point2 = new THREE.PointLight(0xffffff, 0.5, 10);
    point2.position.set(-3, -2, 2);
    scene.add(point2);

    // Mouse
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
      mouseY = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Resize
    const onResize = () => {
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Animate
    let t = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.008;
      mesh.rotation.x     += (mouseY * 0.3 - mesh.rotation.x)     * 0.04;
      mesh.rotation.y     += (mouseX * 0.3 - mesh.rotation.y)     * 0.04 + 0.004;
      wireMesh.rotation.x  = mesh.rotation.x;
      wireMesh.rotation.y  = mesh.rotation.y;
      // Breathing scale
      const s = 1 + Math.sin(t) * 0.04;
      mesh.scale.setScalar(s);
      wireMesh.scale.setScalar(s * 1.01);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  });

  onDestroy(() => {
    if (!browser) return;
    if (animId) if (typeof cancelAnimationFrame !== "undefined" && animId) cancelAnimationFrame(animId);
    if (renderer) renderer.dispose();
  });
</script>

<div class="three-wrap" bind:this={container} aria-hidden="true"></div>

<style>
  .three-wrap {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .three-wrap :global(canvas) {
    display: block;
    width: 100% !important;
    height: 100% !important;
  }
  @media (prefers-reduced-motion: reduce) { .three-wrap { display: none; } }
  @media (max-width: 768px) { .three-wrap { opacity: 0.5; } }
</style>
