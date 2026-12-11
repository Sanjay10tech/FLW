"use client";

import { useEffect, useRef } from "react";

type CubeSeed = { grid: [number, number, number]; entry: [number, number, number]; detach: [number, number, number]; phase: number; animates: boolean };

function createCubeSeeds(): CubeSeed[] {
  const coordinates = [-1.5, -.5, .5, 1.5];
  const seeds: CubeSeed[] = [];
  let index = 0;
  for (const x of coordinates) for (const y of coordinates) for (const z of coordinates) {
    // Chamfer the eight outer corners to give the assembly a more architectural silhouette.
    if (Math.abs(x) === 1.5 && Math.abs(y) === 1.5 && Math.abs(z) === 1.5) continue;
    const angle = index * 2.399963229728653;
    const elevation = Math.sin(index * 1.71) * .8;
    const entry = [Math.cos(angle) * Math.cos(elevation), Math.sin(elevation), Math.sin(angle) * Math.cos(elevation)] as [number, number, number];
    const detach = [Math.sin(angle * .73 + 1.4), Math.cos(angle * .61), Math.cos(angle * .83 - .5)] as [number, number, number];
    const entryLength = Math.hypot(...entry);
    const detachLength = Math.hypot(...detach);
    seeds.push({
      grid: [x, y, z],
      entry: [entry[0] / entryLength, entry[1] / entryLength, entry[2] / entryLength],
      detach: [detach[0] / detachLength, detach[1] / detachLength, detach[2] / detachLength],
      phase: (index * .61803398875) % 1,
      animates: index % 4 === 0,
    });
    index++;
  }
  return seeds;
}

const seeds = createCubeSeeds();

/** A pointer-transparent WebGL layer. It renders only while the hero is visible. */
export function HeroCubeScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const hero = host?.closest<HTMLElement>("#home");
    if (!host || !hero) return;

    let disposed = false;
    let visible = false;
    let pageVisible = !document.hidden;
    let contextAvailable = true;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let threeModule: typeof import("three") | undefined;
    let activeSeeds = seeds;
    let scratch: {
      transform: import("three").Object3D;
      point: import("three").Vector3;
      entry: import("three").Vector3;
      detach: import("three").Vector3;
      base: import("three").Vector3;
      evolving: import("three").Vector3;
      target: import("three").Vector3;
      startFar: import("three").Vector3;
      detachPoint: import("three").Vector3;
      float: import("three").Vector3;
      start: import("three").Vector3;
      bend: import("three").Vector3;
      end: import("three").Vector3;
      p1: import("three").Vector3;
      p2: import("three").Vector3;
      localPositions: import("three").Vector3[];
      quaternion: import("three").Quaternion;
      emerald: import("three").Color;
      lime: import("three").Color;
      cyan: import("three").Color;
      current: import("three").Color;
    } | undefined;
    let frame = 0;
    let elapsed = 0;
    let previousFrame = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothedX = 0;
    let smoothedY = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let intersectionObserver: IntersectionObserver | undefined;
    let scene: import("three").Scene | undefined;
    let camera: import("three").PerspectiveCamera | undefined;
    let assembly: import("three").Group | undefined;
    let cubes: import("three").InstancedMesh | undefined;
    let edgeLines: import("three").LineSegments | undefined;
    let neighborLines: import("three").LineSegments | undefined;
    let pathParticles: import("three").Points | undefined;
    let ambientParticles: import("three").Points | undefined;
    let cubeGeometry: import("three").BoxGeometry | undefined;
    let edgeGeometry: import("three").BufferGeometry | undefined;
    let neighborGeometry: import("three").BufferGeometry | undefined;
    let particleGeometry: import("three").BufferGeometry | undefined;
    let ambientGeometry: import("three").BufferGeometry | undefined;
    let cubeMaterial: import("three").MeshPhysicalMaterial | undefined;
    let edgeMaterial: import("three").LineBasicMaterial | undefined;
    let neighborMaterial: import("three").LineBasicMaterial | undefined;
    let particleMaterial: import("three").PointsMaterial | undefined;
    let ambientMaterial: import("three").PointsMaterial | undefined;
    let releaseRenderer: (() => void) | undefined;

    const syncLoop = () => {
      if (!renderer || !scene || !camera || disposed) return;
      if (!contextAvailable) return;
      if (!visible || !pageVisible) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previousFrame = 0;
        host.dataset.motionState = "paused";
        return;
      }
      if (reducedMotion) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previousFrame = 0;
        host.dataset.motionState = "reduced";
        renderFrame(0, true);
        return;
      }
      if (!frame) {
        previousFrame = 0;
        host.dataset.motionState = "running";
        frame = requestAnimationFrame(draw);
      }
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || !visible || !pageVisible || reducedMotion) return;
      if (previousFrame) elapsed += Math.min((now - previousFrame) / 1000, .05);
      previousFrame = now;
      renderFrame(elapsed);
      frame = requestAnimationFrame(draw);
    };

    const renderFrame = (time: number, staticFrame = false) => {
      if (!renderer || !scene || !camera || !assembly || !cubes || !edgeLines || !neighborLines || !pathParticles || !ambientParticles) return;
      const THREE = threeModule;
      if (!THREE || !scratch) return;
      const timeSample = staticFrame ? 0 : Math.floor(performance.now() / 500);
      if (host.dataset.frame !== String(timeSample)) host.dataset.frame = String(timeSample);
      smoothedX += (pointerX - smoothedX) * .035;
      smoothedY += (pointerY - smoothedY) * .035;
      assembly.rotation.x = Math.sin(time * .19) * .13 + smoothedY * .025;
      assembly.rotation.y = time * .075 + smoothedX * .035;
      assembly.rotation.z = Math.sin(time * .12) * .035;

      const { transform, point, entry, detach, base, evolving, target, startFar, detachPoint, float, start, bend, end, p1, p2, localPositions, quaternion, emerald, lime, cyan, current } = scratch;
      const edgeAttribute = edgeLines.geometry.getAttribute("position") as import("three").BufferAttribute;
      const edgeColorAttribute = edgeLines.geometry.getAttribute("color") as import("three").BufferAttribute;
      const edgeVertices = edgeLines.userData.vertices as import("three").BufferAttribute;
      const linkAttribute = neighborLines.geometry.getAttribute("position") as import("three").BufferAttribute;
      const linkColorAttribute = neighborLines.geometry.getAttribute("color") as import("three").BufferAttribute;
      const links = neighborLines.userData.links as [number, number][];
      const morph = .5 + .5 * Math.sin(time * .105);
      for (let i = 0; i < activeSeeds.length; i++) {
        const seed = activeSeeds[i];
        const [gx, gy, gz] = seed.grid;
        const shear = Math.sin(time * .23 + gy * .8 + gx * .24);
        base.set(gx * .88, gy * .88, gz * .88);
        evolving.set((gx + gz * .2 * shear) * .83, (gy + Math.sin(gx + gz + time * .16) * .13) * .86, (gz - gx * .18 * shear) * .83);
        target.copy(base).lerp(evolving, morph * .72 + .14);
        const phase = staticFrame || !seed.animates ? .3 : (time * .06 + seed.phase) % 1;
        entry.set(...seed.entry);
        detach.set(...seed.detach);
        startFar.copy(target).addScaledVector(entry, 2.75);
        detachPoint.copy(target).addScaledVector(detach, 1.65);
        const position = localPositions[i];
        let scale: number;
        if (phase < .23) {
          const u = phase / .23;
          const ease = u * u * (3 - 2 * u);
          position.copy(startFar).lerp(target, ease);
          scale = .34 + .66 * ease;
        } else if (phase < .5) {
          position.copy(target);
          scale = 1;
        } else if (phase < .66) {
          const u = (phase - .5) / .16;
          const ease = u * u * (3 - 2 * u);
          position.copy(target).lerp(detachPoint, ease);
          scale = 1 - .17 * ease;
        } else if (phase < .8) {
          const u = (phase - .66) / .14;
          float.set(Math.sin(time * .9 + i) * .12 * u, Math.cos(time * .7 + i * .4) * .12 * u, Math.sin(time * .8 + i * .3) * .12 * u);
          position.copy(detachPoint).add(float);
          scale = .83 + Math.sin(time * 1.3 + i) * .035;
        } else {
          const u = (phase - .8) / .2;
          const ease = u * u * (3 - 2 * u);
          position.copy(detachPoint).lerp(startFar, ease);
          scale = .83 - .49 * ease;
        }
        // Keep modules aligned like a single architectural lattice; depth and rotation
        // come from the shared assembly, while selected cubes detach and reconnect.
        quaternion.identity();
        transform.position.copy(position);
        transform.quaternion.copy(quaternion);
        transform.scale.setScalar(scale);
        transform.updateMatrix();
        cubes.setMatrixAt(i, transform.matrix);
        const pulse = .64 + .36 * (.5 + .5 * Math.sin(time * 2.2 + i * .73));
        current.copy(emerald).lerp(lime, .16 + pulse * .38);
        if (i % 13 === 0) current.lerp(cyan, .3);
        cubes.setColorAt(i, current);

        const vertexCount = edgeVertices.count;
        const edgeOffset = i * vertexCount;
        for (let v = 0; v < vertexCount; v++) {
          point.fromBufferAttribute(edgeVertices, v).multiplyScalar(scale).applyQuaternion(quaternion).add(position);
          const write = (edgeOffset + v) * 3;
          edgeAttribute.array[write] = point.x;
          edgeAttribute.array[write + 1] = point.y;
          edgeAttribute.array[write + 2] = point.z;
          const edgePulse = .34 + .66 * (.5 + .5 * Math.sin(time * 2.8 - i * .24 + v * .09));
          edgeColorAttribute.setXYZ(edgeOffset + v, current.r * edgePulse, current.g * edgePulse, current.b * edgePulse);
        }
      }
      cubes.instanceMatrix.needsUpdate = true;
      if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;
      edgeAttribute.needsUpdate = true;
      edgeColorAttribute.needsUpdate = true;
      edgeLines.geometry.computeBoundingSphere();

      for (let i = 0; i < links.length; i++) {
        const [a, b] = links[i];
        p1.copy(localPositions[a]);
        p2.copy(localPositions[b]);
        const offset = i * 2;
        linkAttribute.setXYZ(offset, p1.x, p1.y, p1.z);
        linkAttribute.setXYZ(offset + 1, p2.x, p2.y, p2.z);
        const distance = p1.distanceTo(p2);
        const connected = 1 - Math.max(0, Math.min(1, (distance - 1.16) / 1.25));
        const glow = connected * (.42 + .58 * (.5 + .5 * Math.sin(time * 2.1 + i * .8)));
        linkColorAttribute.setXYZ(offset, .04 * glow, .95 * glow, .27 * glow);
        linkColorAttribute.setXYZ(offset + 1, .04 * glow, .95 * glow, .27 * glow);
      }
      linkAttribute.needsUpdate = true;
      linkColorAttribute.needsUpdate = true;
      neighborLines.geometry.computeBoundingSphere();

      const particleAttribute = pathParticles.geometry.getAttribute("position") as import("three").BufferAttribute;
      const particleCount = particleAttribute.count;
      for (let i = 0; i < particleCount; i++) {
        const seed = activeSeeds[(i * 5 + 3) % activeSeeds.length];
        const u = (time * (.13 + (i % 4) * .018) + seed.phase) % 1;
        const [gx, gy, gz] = seed.grid;
        start.set(-2.8, gy * .55 + Math.sin(time * .2 + i) * .16, gz * .5);
        end.set(gx * .65, gy * .65, gz * .65);
        bend.set((start.x + end.x) * .5, Math.sin(i * 2.1) * .58, (start.z + end.z) * .5);
        point.copy(start).lerp(bend, u);
        float.copy(bend).lerp(end, u);
        point.lerp(float, u);
        particleAttribute.setXYZ(i, point.x, point.y, point.z);
      }
      particleAttribute.needsUpdate = true;
      pathParticles.geometry.computeBoundingSphere();

      const ambientAttribute = ambientParticles.geometry.getAttribute("position") as import("three").BufferAttribute;
      const ambientBase = ambientParticles.userData.base as Float32Array;
      for (let i = 0; i < ambientAttribute.count; i++) {
        const x = ambientBase[i * 3];
        const y = ambientBase[i * 3 + 1];
        const z = ambientBase[i * 3 + 2];
        ambientAttribute.setXYZ(i, x + Math.sin(time * .18 + i) * .12, y + Math.cos(time * .16 + i * .7) * .14, z + Math.sin(time * .13 + i * .4) * .1);
      }
      ambientAttribute.needsUpdate = true;

      camera.position.x += ((window.innerWidth < 768 ? .35 : .1) + smoothedX * .08 - camera.position.x) * .018;
      camera.position.y += (smoothedY * .06 - camera.position.y) * .018;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const resize = () => {
      if (!renderer || !camera) return;
      width = Math.max(host.clientWidth, 1);
      height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.x = width < 768 ? .35 : .1;
      camera.updateProjectionMatrix();
      if (reducedMotion && visible) renderFrame(0, true);
    };

    const pointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      pointerY = Math.max(-1, Math.min(1, -(((event.clientY - rect.top) / rect.height) * 2 - 1)));
    };
    const pointerLeave = () => { pointerX = 0; pointerY = 0; };
    const visibilityChange = () => { pageVisible = !document.hidden; syncLoop(); };
    const motionChange = (event: MediaQueryListEvent) => { reducedMotion = event.matches; syncLoop(); };

    const boot = async () => {
      try {
        const THREE = await import("three");
        threeModule = THREE;
        if (disposed) return;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(38, 1, .1, 60);
        camera.position.set(.1, 0, 12.6);
        const isSmall = window.matchMedia("(max-width: 767px)").matches;
        const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
        const cores = navigator.hardwareConcurrency ?? 8;
        const lowPower = isSmall || memory <= 4 || cores <= 4;
        activeSeeds = lowPower ? seeds.filter((_, i) => i % 2 === 0) : seeds;
        scratch = {
          transform: new THREE.Object3D(),
          point: new THREE.Vector3(), entry: new THREE.Vector3(), detach: new THREE.Vector3(),
          base: new THREE.Vector3(), evolving: new THREE.Vector3(), target: new THREE.Vector3(),
          startFar: new THREE.Vector3(), detachPoint: new THREE.Vector3(), float: new THREE.Vector3(),
          start: new THREE.Vector3(), bend: new THREE.Vector3(), end: new THREE.Vector3(), p1: new THREE.Vector3(), p2: new THREE.Vector3(),
          localPositions: activeSeeds.map(() => new THREE.Vector3()), quaternion: new THREE.Quaternion(),
          emerald: new THREE.Color("#11b86c"), lime: new THREE.Color("#a1ff58"), cyan: new THREE.Color("#52e5d0"), current: new THREE.Color(),
        };
        const cap = isSmall ? 1 : lowPower ? 1.1 : 1.5;
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !lowPower, powerPreference: lowPower ? "low-power" : "high-performance", depth: true, stencil: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
        renderer.setSize(Math.max(host.clientWidth, 1), Math.max(host.clientHeight, 1), false);
        renderer.setClearColor(0x00080b, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        renderer.domElement.setAttribute("aria-hidden", "true");
        renderer.domElement.className = "hero-cube-canvas";
        host.appendChild(renderer.domElement);
        host.dataset.state = "ready";
        scene.add(new THREE.AmbientLight(0x4bff9d, .48));
        const keyLight = new THREE.PointLight(0x39ff91, 18, 12);
        keyLight.position.set(-1, 3, 4);
        scene.add(keyLight);
        const cyanLight = new THREE.PointLight(0x42d9d0, 8, 8);
        cyanLight.position.set(2, -2, -2);
        scene.add(cyanLight);

        assembly = new THREE.Group();
        assembly.position.set(isSmall ? 0 : 2.45, isSmall ? .1 : .05, 0);
        assembly.scale.setScalar(isSmall ? .68 : 1);
        scene.add(assembly);
        cubeGeometry = new THREE.BoxGeometry(.72, .72, .72);
        cubeMaterial = new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x0b5834, emissiveIntensity: .72, roughness: .34, metalness: .18, transparent: true, opacity: isSmall ? .17 : .24, depthWrite: false, side: THREE.DoubleSide, vertexColors: true });
        cubes = new THREE.InstancedMesh(cubeGeometry, cubeMaterial, activeSeeds.length);
        cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        assembly.add(cubes);

        edgeGeometry = new THREE.BufferGeometry();
        const sourceEdges = new THREE.EdgesGeometry(cubeGeometry).getAttribute("position") as import("three").BufferAttribute;
        const edgePositions = new Float32Array(activeSeeds.length * sourceEdges.count * 3);
        const edgeColors = new Float32Array(edgePositions.length);
        edgeGeometry.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3).setUsage(THREE.DynamicDrawUsage));
        edgeGeometry.setAttribute("color", new THREE.BufferAttribute(edgeColors, 3).setUsage(THREE.DynamicDrawUsage));
        edgeLines = new THREE.LineSegments(edgeGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: isSmall ? .36 : .48, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
        edgeLines.userData.vertices = sourceEdges;
        edgeLines.userData.source = edgePositions;
        assembly.add(edgeLines);

        const indexByGrid = new Map<string, number>();
        activeSeeds.forEach((seed, i) => indexByGrid.set(seed.grid.join(","), i));
        const links: [number, number][] = [];
        activeSeeds.forEach((seed, i) => {
          for (const axis of [0, 1, 2]) {
            const neighbor = [...seed.grid];
            neighbor[axis] += 1;
            const j = indexByGrid.get(neighbor.join(","));
            if (j !== undefined) links.push([i, j]);
          }
        });
        neighborGeometry = new THREE.BufferGeometry();
        neighborGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(links.length * 6), 3).setUsage(THREE.DynamicDrawUsage));
        neighborGeometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(links.length * 6), 3).setUsage(THREE.DynamicDrawUsage));
        neighborLines = new THREE.LineSegments(neighborGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .58, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
        neighborLines.userData.links = links;
        assembly.add(neighborLines);

        const movingCount = isSmall ? 11 : lowPower ? 17 : 27;
        particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(movingCount * 3), 3).setUsage(THREE.DynamicDrawUsage));
        particleMaterial = new THREE.PointsMaterial({ color: 0xa4ffc4, size: isSmall ? .038 : .046, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
        pathParticles = new THREE.Points(particleGeometry, particleMaterial);
        assembly.add(pathParticles);

        const ambientCount = isSmall ? 18 : lowPower ? 26 : 42;
        const ambientBase = new Float32Array(ambientCount * 3);
        for (let i = 0; i < ambientCount; i++) {
          const angle = i * 2.399963229728653;
          const radius = 2.3 + (i % 7) * .32;
          ambientBase[i * 3] = Math.cos(angle) * radius;
          ambientBase[i * 3 + 1] = Math.sin(angle * .83) * 2.2;
          ambientBase[i * 3 + 2] = Math.sin(angle) * radius * .48;
        }
        ambientGeometry = new THREE.BufferGeometry();
        ambientGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(ambientBase.length), 3).setUsage(THREE.DynamicDrawUsage));
        ambientMaterial = new THREE.PointsMaterial({ color: 0x55dca0, size: isSmall ? .018 : .025, transparent: true, opacity: .42, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
        ambientParticles = new THREE.Points(ambientGeometry, ambientMaterial);
        ambientParticles.userData.base = ambientBase;
        assembly.add(ambientParticles);

        const contextLost = (event: Event) => { event.preventDefault(); contextAvailable = false; host.dataset.state = "fallback"; host.dataset.motionState = "paused"; visible = false; syncLoop(); };
        const contextRestored = () => { contextAvailable = true; host.dataset.state = "ready"; visible = hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < window.innerHeight; syncLoop(); };
        renderer.domElement.addEventListener("webglcontextlost", contextLost);
        renderer.domElement.addEventListener("webglcontextrestored", contextRestored);
        releaseRenderer = () => {
          renderer?.domElement.removeEventListener("webglcontextlost", contextLost);
          renderer?.domElement.removeEventListener("webglcontextrestored", contextRestored);
        };

        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();
        hero.addEventListener("pointermove", pointerMove, { passive: true });
        hero.addEventListener("pointerleave", pointerLeave, { passive: true });
        document.addEventListener("visibilitychange", visibilityChange);
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        motionQuery.addEventListener("change", motionChange);
        const cleanupMotion = () => motionQuery.removeEventListener("change", motionChange);
        const startObserve = () => {
          if ("IntersectionObserver" in window) {
            intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncLoop(); }, { threshold: .01 });
            intersectionObserver.observe(hero);
          } else { visible = true; syncLoop(); }
        };
        startObserve();

        const originalDispose = releaseRenderer;
        releaseRenderer = () => { originalDispose?.(); cleanupMotion(); };
      } catch {
        if (!disposed) host.dataset.state = "fallback";
      }
    };

    void boot();
    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      hero.removeEventListener("pointermove", pointerMove);
      hero.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", visibilityChange);
      releaseRenderer?.();
      cubes?.dispose();
      cubeGeometry?.dispose();
      edgeGeometry?.dispose();
      neighborGeometry?.dispose();
      particleGeometry?.dispose();
      ambientGeometry?.dispose();
      cubeMaterial?.dispose();
      (edgeLines?.material as import("three").Material | undefined)?.dispose();
      (neighborLines?.material as import("three").Material | undefined)?.dispose();
      particleMaterial?.dispose();
      ambientMaterial?.dispose();
      renderer?.dispose();
      host.replaceChildren();
    };
  }, []);

  return <div ref={hostRef} className="hero-cube-scene" aria-hidden="true" data-state="loading" />;
}
