"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createArchitecture } from "./architecture";

function SceneCanvas({
  sceneRef,
  mode,
  apartment,
  floor,
  selectionMode,
  hovered,
  selected,
  onHover,
  onSelect,
  onReady,
  onAngleChange,
}) {
  const host = useRef(null);
  const engine = useRef(null);
  const props = useRef({});
  props.current = {
    mode,
    apartment,
    floor,
    selectionMode,
    hovered,
    selected,
    onHover,
    onSelect,
    onReady,
    onAngleChange,
  };
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  useImperativeHandle(
    sceneRef,
    () => ({
      preset: (name) => engine.current?.preset(name),
      zoom: (factor) => engine.current?.zoom(factor),
      rotate: (direction) => engine.current?.rotate(direction),
    }),
    [],
  );

  useEffect(() => {
    const container = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setError(true);
      return;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-25, 25, 20, -20, 0.1, 400);
    camera.position.set(32, 25, 40);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    const canvas = renderer.domElement;
    canvas.setAttribute(
      "aria-label",
      "Interaktyvus 3D modelis. Rodyklėmis sukite, + ir − keiskite mastelį, Home atkurkite vaizdą. Pasirinkimui naudokite šalia esančius mygtukus.",
    );
    canvas.setAttribute("role", "img");
    canvas.tabIndex = 0;
    container.appendChild(canvas);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.09;
    controls.enablePan = false;
    controls.minPolarAngle = 0.035;
    controls.maxPolarAngle = Math.PI / 2.03;
    controls.minZoom = 0.65;
    controls.maxZoom = 3.5;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.8;
    // Page scrolling remains available; zoom has explicit controls and touch pinch.
    controls.enableZoom = true;
    controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
    const hemi = new THREE.HemisphereLight("#fff9e9", "#a1a993", 2.1);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight("#fff0d4", 3.5);
    sun.position.set(-20, 35, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, {
      left: -32,
      right: 32,
      top: 30,
      bottom: -30,
      near: 1,
      far: 100,
    });
    sun.shadow.normalBias = 0.045;
    sun.shadow.bias = -0.00015;
    sun.shadow.radius = 4;
    scene.add(sun);
    const fill = new THREE.DirectionalLight("#e1e9e2", 0.8);
    fill.position.set(15, 10, -20);
    scene.add(fill);
    const groundGeo = new THREE.PlaneGeometry(250, 250);
    const groundMat = new THREE.ShadowMaterial({
      color: "#655f4e",
      opacity: 0.17,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.48;
    ground.receiveShadow = true;
    scene.add(ground);

    let architecture,
      model,
      frame = 0,
      disposed = false,
      visible = true;
    let transition = null,
      activePointer = null,
      lastHover = "";
    const activePointers = new Set();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let modelBounds = new THREE.Box3();
    const target = new THREE.Vector3();

    function render() {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      if (transition) {
        camera.position.lerp(transition.position, reducedMotion ? 1 : 0.12);
        controls.target.lerp(transition.target, reducedMotion ? 1 : 0.12);
        camera.zoom = THREE.MathUtils.lerp(
          camera.zoom,
          transition.zoom,
          reducedMotion ? 1 : 0.12,
        );
        camera.updateProjectionMatrix();
        if (
          camera.position.distanceTo(transition.position) < 0.025 &&
          Math.abs(camera.zoom - transition.zoom) < 0.002
        )
          transition = null;
      }
      const changed = controls.update();
      renderer.render(scene, camera);
      if (transition || changed) invalidate();
    }
    function invalidate() {
      if (!frame && !disposed && visible && !document.hidden)
        frame = requestAnimationFrame(render);
    }
    function fit() {
      const width = container.clientWidth || 800,
        height = container.clientHeight || 600;
      renderer.setSize(width, height);
      const aspect = width / height;
      camera.updateMatrixWorld();
      const projected = new THREE.Box3();
      for (const x of [modelBounds.min.x, modelBounds.max.x])
        for (const y of [modelBounds.min.y, modelBounds.max.y])
          for (const z of [modelBounds.min.z, modelBounds.max.z])
            projected.expandByPoint(
              new THREE.Vector3(x, y, z).applyMatrix4(
                camera.matrixWorldInverse,
              ),
            );
      const size = projected.getSize(new THREE.Vector3());
      const half = Math.max(size.y, size.x / aspect) * 0.64;
      camera.left = -half * aspect;
      camera.right = half * aspect;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
      invalidate();
    }
    function preset(name, immediate = false) {
      const interior = props.current.mode === "interior";
      const floorView = props.current.mode === "floor";
      const offsets = {
        perspective: interior
          ? [28, 34, 38]
          : floorView
            ? [18, 40, 38]
            : [28, 23, 42],
        front: [0, interior || floorView ? 32 : 9, 52],
        courtyard: floorView ? [-18, 40, -38] : [-28, 24, -42],
        top: [0, 58, 0.1],
      };
      const position = new THREE.Vector3(
        ...(offsets[name] || offsets.perspective),
      ).add(target);
      if (immediate || reducedMotion) {
        transition = null;
        camera.position.copy(position);
        controls.target.copy(target);
        camera.zoom = 1;
        controls.update();
        fit();
      } else {
        // Fit the destination view before animating towards it.
        const old = camera.position.clone();
        camera.position.copy(position);
        camera.lookAt(target);
        fit();
        camera.position.copy(old);
        transition = { position, target: target.clone(), zoom: 1 };
        invalidate();
      }
      canvas.dataset.angle = name;
      props.current.onAngleChange?.(name);
    }
    function highlight() {
      const { hovered: hover, selected: selection } = props.current;
      let lit = 0;
      architecture?.highlights.forEach(({ apartment: apt, overlay, line }) => {
        const isHover = hover?.id
          ? hover.id === apt.id
          : hover?.floor === apt.floor;
        const isSelected = selection?.id
          ? selection.id === apt.id
          : selection?.floor === apt.floor;
        overlay.material.opacity = isHover ? 0.34 : isSelected ? 0.18 : 0;
        overlay.material.emissive.set(isHover ? "#efb760" : "#d49346");
        overlay.material.emissiveIntensity = isHover ? 0.75 : 0.3;
        line.material.opacity = isHover ? 1 : isSelected ? 0.7 : 0;
        if (isHover || isSelected) lit++;
      });
      canvas.dataset.highlighted = String(lit);
      canvas.dataset.hovered =
        hover?.id || (hover?.floor ? `floor-${hover.floor}` : "");
      invalidate();
    }
    function build() {
      if (model) scene.remove(model);
      architecture?.dispose();
      architecture = createArchitecture();
      model = architecture.build(
        props.current.mode,
        props.current.apartment,
        props.current.floor,
      );
      scene.add(model);
      modelBounds.setFromObject(model);
      modelBounds.getCenter(target);
      if (props.current.mode === "building") target.y = 3.3;
      preset("perspective", true);
      highlight();
      canvas.dataset.mode = props.current.mode;
      canvas.dataset.apartment = props.current.apartment?.id || "";
      canvas.dataset.ready = "true";
      setReady(true);
      props.current.onReady?.();
    }
    function pick(event) {
      if (!architecture || props.current.mode === "interior") return null;
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      // Decorative edge lines have a generous raycasting tolerance. Only solid
      // meshes define a selectable surface, so rooflines cannot catch a click
      // intended for the facade and hovering stays stable after highlighting.
      const hit = raycaster
        .intersectObject(model, true)
        .find((intersection) => intersection.object.isMesh);
      if (!hit) return null;
      let node = hit.object;
      while (node && !node.userData.apartment) node = node.parent;
      const apt = node?.userData.apartment;
      if (!apt) return null;
      return props.current.mode === "building" &&
        props.current.selectionMode === "floor"
        ? { floor: apt.floor }
        : { id: apt.id, floor: apt.floor };
    }
    function clearHover() {
      lastHover = "";
      props.current.onHover?.(null);
    }
    function move(event) {
      if (activePointer) {
        if (
          Math.hypot(
            event.clientX - activePointer.x,
            event.clientY - activePointer.y,
          ) > 5
        ) {
          if (!activePointer.dragged) manualAngle();
          activePointer.dragged = true;
          clearHover();
        }
        if (activePointer.dragged) return;
      }
      const hit = pick(event);
      const key = hit?.id || String(hit?.floor || "");
      if (key !== lastHover) {
        lastHover = key;
        props.current.onHover?.(hit);
      }
    }
    function down(event) {
      activePointers.add(event.pointerId);
      activePointer = {
        x: event.clientX,
        y: event.clientY,
        id: event.pointerId,
        dragged: activePointers.size > 1,
      };
      transition = null;
    }
    function up(event) {
      if (activePointer?.id === event.pointerId && !activePointer.dragged) {
        const hit = pick(event);
        if (hit) props.current.onSelect?.(hit);
      }
      activePointers.delete(event.pointerId);
      activePointer = null;
      lastHover = "";
    }
    function cancel() {
      activePointers.clear();
      activePointer = null;
      clearHover();
    }
    function wheel(event) {
      event.stopImmediatePropagation();
    }
    function zoom(factor) {
      transition = null;
      camera.zoom = THREE.MathUtils.clamp(
        camera.zoom * factor,
        controls.minZoom,
        controls.maxZoom,
      );
      camera.updateProjectionMatrix();
      invalidate();
    }
    function rotate(direction) {
      manualAngle();
      const relative = camera.position.clone().sub(controls.target);
      relative.applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        (direction * Math.PI) / 8,
      );
      transition = {
        position: relative.add(controls.target),
        target: controls.target.clone(),
        zoom: camera.zoom,
      };
      invalidate();
    }
    function manualAngle() {
      canvas.dataset.angle = "custom";
      props.current.onAngleChange?.("custom");
    }
    function keydown(event) {
      if (
        [
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "+",
          "=",
          "-",
          "Home",
        ].includes(event.key)
      )
        event.preventDefault();
      if (event.key === "ArrowLeft") rotate(-1);
      if (event.key === "ArrowRight") rotate(1);
      if (["+", "=", "ArrowUp"].includes(event.key)) zoom(1.15);
      if (["-", "ArrowDown"].includes(event.key)) zoom(1 / 1.15);
      if (event.key === "Home") preset("perspective");
    }
    function contextLost(event) {
      event.preventDefault();
      setError(true);
    }
    function contextRestored() {
      setError(false);
      invalidate();
    }
    const resize = new ResizeObserver(() => {
      if (model) fit();
    });
    resize.observe(container);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) invalidate();
    });
    visibility.observe(container);
    const resume = () => {
      if (!document.hidden) invalidate();
    };
    document.addEventListener("visibilitychange", resume);
    controls.addEventListener("change", invalidate);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointerleave", clearHover);
    canvas.addEventListener("pointercancel", cancel);
    canvas.addEventListener("wheel", wheel, { capture: true });
    canvas.addEventListener("keydown", keydown);
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", contextRestored);
    engine.current = { build, highlight, preset, zoom, rotate };
    build();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", resume);
      controls.dispose();
      architecture?.dispose();
      groundGeo.dispose();
      groundMat.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointerleave", clearHover);
      canvas.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("keydown", keydown);
      canvas.removeEventListener("wheel", wheel, { capture: true });
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", contextRestored);
      container.removeChild(canvas);
      engine.current = null;
    };
  }, []);

  const previousBuild = useRef(
    `${mode}:${mode === "interior" ? apartment?.id : ""}:${mode === "floor" ? floor : ""}`,
  );
  useEffect(() => {
    const key = `${mode}:${mode === "interior" ? apartment?.id : ""}:${mode === "floor" ? floor : ""}`;
    if (previousBuild.current !== key) {
      previousBuild.current = key;
      engine.current?.build();
    }
  }, [mode, apartment?.id, floor]);
  useEffect(() => {
    engine.current?.highlight();
  }, [hovered, selected]);

  return (
    <div className="scene-canvas" ref={host}>
      {!ready && !error && (
        <div className="scene-loading">
          <span className="scene-loading-ring" />
          <span>Ruošiama jūsų naujų namų erdvė</span>
          <small>Kraunamas 3D modelis</small>
        </div>
      )}
      {error && (
        <div className="scene-fallback" role="status">
          <img
            src={
              mode === "interior"
                ? "/uploads/apartment.png"
                : "/uploads/33a_u.jpg"
            }
            alt="Projekto vizualizacija"
          />
          <p>
            3D vaizdas šioje naršyklėje nepasiekiamas. Apartamentus galite
            rinktis sąraše.
          </p>
        </div>
      )}
    </div>
  );
}

export default SceneCanvas;
