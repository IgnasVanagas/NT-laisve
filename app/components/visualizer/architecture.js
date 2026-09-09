import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  apartments,
  getApartmentBounds,
  getApartmentLayout,
} from "../../../data/apartment-layouts";

const palettes = [
  { fabric: "#ded5c5", accent: "#78816a", wood: "#a38260" },
  { fabric: "#e4d9c9", accent: "#b88367", wood: "#967459" },
  { fabric: "#c5c2b4", accent: "#727c79", wood: "#ad8c68" },
];

export function createArchitecture() {
  const geometries = new Map();
  const materials = new Map();
  const textures = new Set();
  const interactive = [];
  const highlights = [];

  function material(color, extra = {}) {
    const key = color + JSON.stringify(extra);
    if (!materials.has(key))
      materials.set(
        key,
        new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...extra }),
      );
    return materials.get(key);
  }
  function geometry(type, dimensions) {
    const key = `${type}:${dimensions.join(",")}`;
    if (!geometries.has(key)) {
      const geo =
        type === "round"
          ? new RoundedBoxGeometry(
              ...dimensions,
              2,
              Math.min(...dimensions) * 0.15,
            )
          : type === "cylinder"
            ? new THREE.CylinderGeometry(...dimensions, 20)
            : type === "sphere"
              ? new THREE.IcosahedronGeometry(dimensions[0], 2)
              : new THREE.BoxGeometry(...dimensions);
      geometries.set(key, geo);
    }
    return geometries.get(key);
  }
  function mesh(parent, dimensions, position, color, type = "box", extra = {}) {
    const node = new THREE.Mesh(
      geometry(type, dimensions),
      typeof color === "string" ? material(color, extra) : color,
    );
    node.position.set(...position);
    node.castShadow = true;
    node.receiveShadow = true;
    parent.add(node);
    return node;
  }
  const box = (parent, size, pos, color, extra) =>
    mesh(parent, size, pos, color, "box", extra);
  const round = (parent, size, pos, color) =>
    mesh(parent, size, pos, color, "round");
  const cylinder = (parent, top, bottom, height, pos, color) =>
    mesh(parent, [top, bottom, height], pos, color, "cylinder");

  function plant(parent, x, z, scale = 1, y = 0) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.scale.setScalar(scale);
    parent.add(group);
    cylinder(group, 0.23, 0.17, 0.36, [0, 0.18, 0], "#b3a490");
    cylinder(group, 0.025, 0.04, 0.9, [0, 0.7, 0], "#726547");
    for (let i = 0; i < 6; i++) {
      const angle = i * 2.4;
      const leaf = mesh(
        group,
        [0.24],
        [Math.sin(angle) * 0.2, 0.9 + (i % 3) * 0.16, Math.cos(angle) * 0.2],
        i % 2 ? "#738568" : "#5e765d",
        "sphere",
      );
      leaf.scale.set(0.7, 1.2, 0.6);
      leaf.rotation.z = Math.sin(angle) * 0.65;
    }
  }

  function tree(parent, x, z, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.scale.setScalar(scale);
    parent.add(group);
    cylinder(group, 1.25, 1.3, 0.15, [0, 0.1, 0], "#acae96");
    cylinder(group, 0.13, 0.2, 3.4, [0, 1.7, 0], "#8a7d63");
    for (let i = 0; i < 14; i++) {
      const a = i * 2.399;
      const r = Math.sqrt(i / 14) * 1.35;
      const leaf = mesh(
        group,
        [0.88],
        [
          Math.cos(a) * r,
          3.35 + Math.sin(i * 3.1) * 0.65 + (1 - r / 2) * 0.4,
          Math.sin(a) * r,
        ],
        ["#7a8869", "#8e9b7d", "#a0a78b", "#697c60"][i % 4],
        "sphere",
      );
      leaf.scale.set(1, 1.15, 0.95);
    }
  }

  function label(parent, text, x, y, z, width = 2.3) {
    const canvas = document.createElement("canvas");
    canvas.width = 384;
    canvas.height = 112;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fffffff0";
    ctx.beginPath();
    ctx.roundRect(8, 8, 368, 96, 48);
    ctx.fill();
    ctx.font = "500 36px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#514d40";
    ctx.fillText(text, 192, 59);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.add(texture);
    const mat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
    materials.set(`label:${text}:${materials.size}`, mat);
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(x, y, z);
    sprite.scale.set(width, (width * 112) / 384, 1);
    sprite.renderOrder = 5;
    parent.add(sprite);
    return sprite;
  }

  function bed(parent, x, z, width, palette, single = false) {
    const w = single ? Math.min(width, 1.05) : Math.min(width, 1.65);
    round(parent, [w + 0.12, 0.28, 2.12], [x, 0.22, z], palette.wood);
    round(parent, [w, 0.23, 2.02], [x, 0.46, z], "#f4eee4");
    round(parent, [w + 0.14, 1.05, 0.14], [x, 0.6, z - 1.02], palette.fabric);
    round(parent, [w + 0.02, 0.12, 1.3], [x, 0.63, z + 0.34], palette.fabric);
    box(parent, [w + 0.03, 0.035, 0.4], [x, 0.708, z + 0.64], palette.accent);
    for (const dx of single ? [0] : [-w / 4, w / 4])
      round(
        parent,
        [w * (single ? 0.7 : 0.41), 0.15, 0.43],
        [x + dx, 0.66, z - 0.64],
        "#fffcf5",
      );
    if (width > 2) {
      cylinder(
        parent,
        0.24,
        0.24,
        0.48,
        [x + w / 2 + 0.35, 0.28, z - 0.7],
        palette.wood,
      );
      cylinder(
        parent,
        0.13,
        0.18,
        0.22,
        [x + w / 2 + 0.35, 0.66, z - 0.7],
        "#e4d6bd",
      );
    }
  }

  function chair(parent, x, z, rotation, palette) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotation;
    parent.add(group);
    round(group, [0.46, 0.12, 0.46], [0, 0.47, 0], palette.fabric);
    round(group, [0.48, 0.44, 0.09], [0, 0.7, -0.21], palette.wood);
    for (const dx of [-0.17, 0.17])
      for (const dz of [-0.17, 0.17])
        box(group, [0.045, 0.43, 0.045], [dx, 0.22, dz], palette.wood);
  }

  function furniture(parent, apartment, roomLabels = false) {
    const layout = getApartmentLayout(apartment);
    const { width: w, depth: d, bedrooms } = layout;
    const p = palettes[layout.palette];
    const root = new THREE.Group();
    parent.add(root);
    // Individually laid oak boards give the cutaway a readable, tactile floor.
    box(root, [w, 0.17, d], [0, 0, 0], "#ac9779");
    const boards = Math.ceil(w / 0.27);
    for (let i = 0; i < boards; i++) {
      const bw = w / boards;
      box(
        root,
        [bw - 0.011, 0.025, d - 0.04],
        [-w / 2 + bw * (i + 0.5), 0.098, 0],
        ["#c7b293", "#c1a889", "#cdb99b", "#d1bca0"][i % 4],
      );
    }
    const wall = "#f0ebe1";
    box(root, [w + 0.16, 2.4, 0.16], [0, 1.25, -d / 2], wall);
    box(root, [0.16, 1.05, d], [-w / 2, 0.56, 0], wall);
    box(root, [0.16, 1.05, d], [w / 2, 0.56, 0], wall);
    // Low front wall preserves the view into the rooms from the default angle.
    box(root, [w, 0.26, 0.14], [0, 0.21, d / 2], wall);
    box(root, [w - 0.2, 0.07, 0.05], [0, 0.18, -d / 2 + 0.1], "#fffaf0");

    const backDepth = Math.min(3.2, d * 0.43);
    const splitZ = -d / 2 + backDepth;
    const bedroomW = w / Math.max(bedrooms, 1);
    if (bedrooms) {
      for (let i = 0; i < bedrooms; i++) {
        const cx = -w / 2 + bedroomW * (i + 0.5);
        if (i)
          box(
            root,
            [0.12, 1.25, backDepth],
            [-w / 2 + bedroomW * i, 0.72, -d / 2 + backDepth / 2],
            wall,
          );
        box(
          root,
          [Math.max(0.4, bedroomW - 0.92), 1.25, 0.12],
          [cx - 0.4, 0.72, splitZ],
          wall,
        );
        bed(root, cx - 0.15, -d / 2 + 1.25, bedroomW - 0.7, p, i > 0);
        box(
          root,
          [Math.min(1.3, bedroomW * 0.38), 2.08, 0.5],
          [
            cx + bedroomW / 2 - Math.min(0.7, bedroomW * 0.2),
            1.15,
            -d / 2 + 0.34,
          ],
          "#d7d1c3",
        );
        if (roomLabels)
          label(
            root,
            i ? "Kambarys" : "Miegamasis",
            cx,
            1.55,
            splitZ - 0.3,
            1.8,
          );
      }
    } else {
      bed(root, w / 2 - 1.2, -d / 2 + 1.32, 2, p);
      box(root, [0.08, 1.4, 2.4], [w / 2 - 2.35, 0.8, -d / 2 + 1.2], p.wood);
    }

    // Bathroom with tiled floor, vanity, mirror, WC and glass shower screen.
    const bathW = Math.min(2, w * 0.25),
      bathD = Math.min(1.6, d * 0.25);
    const bathX = -w / 2 + bathW / 2 + 0.1;
    const bathZ = bedrooms ? splitZ + bathD / 2 + 0.12 : -d / 2 + bathD / 2;
    box(root, [bathW, 0.045, bathD], [bathX, 0.13, bathZ], "#d7d5cd");
    box(root, [0.1, 1.2, bathD], [bathX + bathW / 2, 0.7, bathZ], wall);
    box(
      root,
      [bathW - 0.75, 1.2, 0.1],
      [bathX - 0.37, 0.7, bathZ + bathD / 2],
      wall,
    );
    round(
      root,
      [0.75, 0.48, 0.44],
      [bathX - 0.35, 0.53, bathZ - bathD / 2 + 0.27],
      p.wood,
    );
    round(
      root,
      [0.77, 0.1, 0.46],
      [bathX - 0.35, 0.82, bathZ - bathD / 2 + 0.27],
      "#f7f5ef",
    );
    cylinder(
      root,
      0.17,
      0.17,
      0.08,
      [bathX - 0.35, 0.88, bathZ - bathD / 2 + 0.27],
      "#e4e5e1",
    );
    round(
      root,
      [0.4, 0.35, 0.62],
      [bathX + 0.45, 0.36, bathZ - 0.1],
      "#fbfaf6",
    );
    box(
      root,
      [0.72, 0.04, 0.75],
      [bathX - 0.4, 0.17, bathZ + bathD / 2 - 0.4],
      "#f4f1e9",
    );
    box(
      root,
      [0.035, 1.7, 0.7],
      [bathX, 1.05, bathZ + bathD / 2 - 0.4],
      "#a6bbb2",
      { transparent: true, opacity: 0.28, roughness: 0.1 },
    );

    // Kitchen, continuous stone worktop, appliance fronts and induction hob.
    const kitchenZ = bedrooms ? splitZ + 0.48 : -d / 2 + 0.5;
    const kitchenLeft = -w / 2 + bathW + 0.25;
    const kitchenRight = bedrooms
      ? Math.min(kitchenLeft + 3.1, w / 2 - 0.15)
      : w / 2 - 2.55;
    const kitchenX = (kitchenLeft + kitchenRight) / 2;
    const kitchenW = kitchenRight - kitchenLeft;
    box(root, [kitchenW, 0.8, 0.64], [kitchenX, 0.52, kitchenZ], p.wood);
    box(
      root,
      [kitchenW + 0.06, 0.075, 0.7],
      [kitchenX, 0.96, kitchenZ],
      "#ece6d9",
    );
    for (let i = 0; i < 4; i++)
      box(
        root,
        [0.015, 0.71, 0.018],
        [
          kitchenX - kitchenW / 2 + (kitchenW * (i + 1)) / 5,
          0.54,
          kitchenZ + 0.33,
        ],
        "#8d7459",
      );
    box(
      root,
      [0.62, 0.015, 0.46],
      [kitchenX + kitchenW * 0.22, 1.007, kitchenZ],
      "#303632",
    );
    for (const dx of [-0.15, 0.15])
      for (const dz of [-0.12, 0.12])
        cylinder(
          root,
          0.085,
          0.085,
          0.01,
          [kitchenX + kitchenW * 0.22 + dx, 1.02, kitchenZ + dz],
          "#606561",
        );
    box(
      root,
      [0.49, 0.018, 0.38],
      [kitchenX - kitchenW * 0.27, 1.01, kitchenZ],
      "#9fa79f",
    );
    cylinder(
      root,
      0.02,
      0.02,
      0.25,
      [kitchenX - kitchenW * 0.27, 1.14, kitchenZ - 0.23],
      "#777e73",
    );

    const livingZ = d / 2 - 1.8;
    const sofaX = w / 2 - 1.7;
    round(
      root,
      [2.95, 0.04, 2.9],
      [sofaX - 0.3, 0.15, livingZ - 0.1],
      "#e8e0d2",
    );
    round(root, [2.3, 0.28, 0.86], [sofaX, 0.37, livingZ + 0.7], p.fabric);
    round(root, [2.3, 0.52, 0.18], [sofaX, 0.7, livingZ + 1.05], p.fabric);
    for (const dx of [-1.08, 1.08])
      round(
        root,
        [0.2, 0.43, 0.9],
        [sofaX + dx, 0.55, livingZ + 0.67],
        p.fabric,
      );
    for (const dx of [-0.66, 0, 0.66])
      round(
        root,
        [0.62, 0.13, 0.68],
        [sofaX + dx, 0.57, livingZ + 0.6],
        p.fabric,
      );
    const pillow = round(
      root,
      [0.4, 0.4, 0.16],
      [sofaX - 0.7, 0.86, livingZ + 0.9],
      p.accent,
    );
    pillow.rotation.z = 0.18;
    cylinder(
      root,
      0.52,
      0.5,
      0.08,
      [sofaX - 0.22, 0.47, livingZ - 0.42],
      "#c5b498",
    );
    cylinder(
      root,
      0.2,
      0.24,
      0.3,
      [sofaX - 0.22, 0.28, livingZ - 0.42],
      p.wood,
    );
    box(
      root,
      [0.24, 0.035, 0.32],
      [sofaX - 0.33, 0.53, livingZ - 0.42],
      p.accent,
    );
    cylinder(
      root,
      0.09,
      0.075,
      0.19,
      [sofaX + 0.02, 0.6, livingZ - 0.4],
      "#e8e0cc",
    );

    const diningX = -w / 2 + 1.7;
    const diningZ = d / 2 - 1.12;
    cylinder(root, 0.67, 0.67, 0.09, [diningX, 0.88, diningZ], p.wood);
    cylinder(root, 0.22, 0.34, 0.7, [diningX, 0.49, diningZ], p.wood);
    const chairAngles =
      apartment.rooms > 2 ? [0.25, 0.75, 1.25, 1.75] : [0.5, 1.5];
    for (const fraction of chairAngles) {
      const angle = fraction * Math.PI;
      chair(
        root,
        diningX + Math.sin(angle) * 0.98,
        diningZ + Math.cos(angle) * 0.98,
        angle + Math.PI,
        p,
      );
    }
    cylinder(root, 0.12, 0.15, 0.22, [diningX, 1.02, diningZ], "#a99a7f");
    plant(root, w / 2 - 0.4, d / 2 - 0.5, 0.9);
    if (roomLabels)
      label(root, "Svetainė · virtuvė", 0, 1.55, d / 2 - 0.6, 2.6);
    if (layout.outdoor) {
      const outdoorD = layout.terrace ? 1.7 : 1.15;
      const outdoorW = w * 0.65;
      box(
        root,
        [outdoorW, 0.15, outdoorD],
        [0, -0.02, d / 2 + outdoorD / 2 + 0.1],
        "#bba68a",
      );
      for (let i = 0; i < 12; i++)
        box(
          root,
          [outdoorW - 0.06, 0.02, 0.025],
          [0, 0.065, d / 2 + 0.18 + (i * outdoorD) / 12],
          "#97866d",
        );
      for (let i = 0; i <= 12; i++)
        box(
          root,
          [0.028, 0.88, 0.028],
          [-outdoorW / 2 + (outdoorW * i) / 12, 0.51, d / 2 + outdoorD],
          "#555e55",
        );
      box(
        root,
        [outdoorW + 0.05, 0.045, 0.045],
        [0, 0.97, d / 2 + outdoorD],
        "#555e55",
      );
      plant(root, -outdoorW / 2 + 0.38, d / 2 + outdoorD / 2, 0.75);
      cylinder(
        root,
        0.32,
        0.32,
        0.045,
        [0.5, 0.62, d / 2 + outdoorD / 2],
        "#e0d7c6",
      );
      cylinder(
        root,
        0.05,
        0.14,
        0.5,
        [0.5, 0.35, d / 2 + outdoorD / 2],
        "#6b7365",
      );
    }
    root.userData.layout = layout;
    return root;
  }

  function selection(parent, apartment, width, depth, height, y = 0) {
    const overlay = box(
      parent,
      [width + 0.035, height, depth + 0.035],
      [0, y + height / 2, 0],
      "#d89a4c",
      { transparent: true, opacity: 0, depthWrite: false, roughness: 0.35 },
    );
    // Each volume owns its material so hovering one unit cannot tint another.
    overlay.material = overlay.material.clone();
    materials.set(`selection:${apartment.id}`, overlay.material);
    overlay.castShadow = false;
    overlay.receiveShadow = false;
    overlay.userData.apartment = apartment;
    interactive.push(overlay);
    const edges = new THREE.EdgesGeometry(overlay.geometry);
    geometries.set(`edges:${apartment.id}`, edges);
    const lineMat = new THREE.LineBasicMaterial({
      color: "#c48636",
      transparent: true,
      opacity: 0,
      depthTest: true,
    });
    materials.set(`edge:${apartment.id}`, lineMat);
    const line = new THREE.LineSegments(edges, lineMat);
    line.position.copy(overlay.position);
    parent.add(line);
    highlights.push({ apartment, overlay, line });
  }

  function exterior(root) {
    box(root, [40, 0.32, 23], [0, -0.29, 0], "#d4ccba");
    box(root, [38.7, 0.06, 21.7], [0, -0.1, 0], "#e0dacc");
    for (let i = -19; i < 20; i += 1.4)
      box(root, [0.018, 0.008, 21.5], [i, -0.065, 0], "#c8c1b2");
    for (let i = -10; i < 11; i += 1.4)
      box(root, [38.5, 0.008, 0.018], [0, -0.063, i], "#c8c1b2");
    box(root, [32.55, 0.38, 12.45], [0, 0.15, 0], "#aea796");
    for (const apt of apartments) {
      const b = getApartmentBounds(apt);
      const group = new THREE.Group();
      group.position.set(b.x, (apt.floor - 1) * 3.65 + 0.35, b.z);
      group.userData.apartment = apt;
      root.add(group);
      box(group, [b.width - 0.02, 3.6, b.depth], [0, 1.8, 0], "#dfd8ca");
      const front = b.z > 0 ? 1 : -1;
      const columns = Math.max(2, Math.round(b.width / 2.2));
      for (let i = 0; i < columns; i++) {
        const x = -b.width / 2 + ((i + 0.5) * b.width) / columns;
        const z = front * (b.depth / 2 + 0.04);
        box(group, [1.21, 2.28, 0.13], [x, 1.75, z], "#7a8176");
        box(group, [1.02, 2.12, 0.15], [x, 1.78, z + front * 0.03], "#57706a", {
          roughness: 0.2,
          metalness: 0.35,
        });
        box(group, [0.045, 2.14, 0.18], [x, 1.78, z + front * 0.12], "#46564c");
        box(group, [1.05, 0.04, 0.18], [x, 2.16, z + front * 0.12], "#46564c");
        box(group, [1.48, 0.14, 0.34], [x, 0.57, z], "#eee8dc");
        if (apt.floor === 2) {
          box(group, [1.58, 0.16, 0.26], [x, 3.08, z], "#ede7da");
          box(group, [1.37, 0.32, 0.08], [x, 0.28, z], "#c8c2b5");
        }
        // Recessed warm curtain panels add depth without external textures.
        box(
          group,
          [0.13, 1.99, 0.18],
          [x - 0.42, 1.8, z + front * 0.05],
          "#b6b4a2",
        );
      }
      if (apt.floor === 2 && apt.balcony !== "-") {
        const z = front * (b.depth / 2 + 0.62);
        const bw = Math.min(2.6, b.width * 0.5);
        box(group, [bw, 0.16, 1.18], [0, 0.53, z], "#d5cebf");
        for (let j = 0; j <= 12; j++)
          box(
            group,
            [0.025, 0.95, 0.028],
            [-bw / 2 + (j * bw) / 12, 1.08, z + front * 0.52],
            "#727c6e",
          );
        box(group, [bw, 0.045, 0.055], [0, 1.57, z + front * 0.52], "#727c6e");
        for (const side of [-1, 1])
          box(
            group,
            [0.04, 0.045, 1.08],
            [(side * bw) / 2, 1.57, z],
            "#727c6e",
          );
      }
      selection(group, apt, b.width, b.depth + 0.45, 3.6);
    }
    // End elevations, stone belt courses, cornice and a recessed zinc roof.
    for (const x of [-16.04, 16.04]) {
      for (const y of [2.05, 5.7])
        for (const z of [-3.5, 0, 3.5]) {
          const apartment = apartments.find((apt) => {
            const bounds = getApartmentBounds(apt);
            return (
              apt.floor === (y < 4 ? 1 : 2) &&
              Math.abs(x - bounds.x) <= bounds.width / 2 + 0.1 &&
              z >= bounds.z - bounds.depth / 2 &&
              z <= bounds.z + bounds.depth / 2
            );
          });
          const window = box(root, [0.13, 2.1, 1.18], [x, y, z], "#5d7269", {
            roughness: 0.25,
            metalness: 0.25,
          });
          const sill = box(
            root,
            [0.22, 0.15, 1.4],
            [x, y - 1.13, z],
            "#f0e9dd",
          );
          window.userData.apartment = apartment;
          sill.userData.apartment = apartment;
        }
    }
    for (const [y, width, depth, h] of [
      [0.44, 32.4, 12.4, 0.18],
      [3.94, 32.35, 12.36, 0.18],
      [7.62, 32.5, 12.5, 0.24],
      [7.86, 32.7, 12.7, 0.13],
    ])
      box(root, [width, h, depth], [0, y, 0], "#e6dfd1");
    box(root, [31.9, 0.2, 11.9], [0, 7.96, 0], "#818a80");
    box(root, [30.7, 0.12, 10.7], [0, 8.08, 0], "#9a9c8c");
    for (let x = -15; x <= 15; x += 1)
      box(root, [0.024, 0.028, 10.6], [x, 8.16, 0], "#7d887b");
    for (const z of [-6, 6])
      box(root, [32.2, 0.47, 0.19], [0, 8.16, z], "#dcd7ca");
    for (const x of [-16, 16])
      box(root, [0.19, 0.47, 12], [x, 8.16, 0], "#dcd7ca");
    for (const x of [-10, 0, 10]) {
      const skylight = box(root, [2.3, 0.14, 1.6], [x, 8.55, -1], "#6d8d83", {
        roughness: 0.18,
        metalness: 0.4,
      });
      skylight.rotation.x = 0.4;
      box(root, [2.5, 0.32, 1.8], [x, 8.21, -1], "#c2c0b2");
    }
    box(root, [1.45, 2.7, 0.15], [0, 1.75, 6.15], "#485a4f");
    box(root, [2.45, 0.1, 1.2], [0, 3.3, 6.65], "#777b6c");
    for (const x of [-17.7, 17.7])
      for (const z of [-8.7, 8.7]) tree(root, x, z, 0.83 + (x > 0 ? 0.1 : 0));
    for (const x of [-10, 10]) {
      box(root, [4.5, 0.3, 1.2], [x, 0.1, -8.8], "#a8ad91");
      for (let i = 0; i < 6; i++) plant(root, x - 1.8 + i * 0.7, -8.8, 0.9);
      for (let i = 0; i < 5; i++)
        box(root, [2.8, 0.1, 0.09], [x, 0.5, 8.3 + i * 0.13], "#a69272");
      for (const dx of [-1, 1])
        box(root, [0.1, 0.5, 0.67], [x + dx, 0.2, 8.57], "#606a5b");
    }
  }

  function floor(root, number) {
    box(root, [32.5, 0.26, 13], [0, -0.22, 0], "#c4bba9");
    for (const apt of apartments.filter((a) => a.floor === number)) {
      const b = getApartmentBounds(apt),
        layout = getApartmentLayout(apt);
      const group = new THREE.Group();
      group.position.set(b.x, 0, b.z);
      group.userData.apartment = apt;
      root.add(group);
      const interior = furniture(group, apt);
      interior.scale.set(
        (b.width - 0.3) / layout.width,
        0.75,
        (b.depth - 0.45) / (layout.depth + (layout.outdoor ? 1.8 : 0)),
      );
      if (b.z < 0) interior.rotation.y = Math.PI;
      selection(group, apt, b.width - 0.12, b.depth - 0.12, 1.9);
      label(group, `${apt.number}  ·  ${apt.area} m²`, 0, 2.6, 0, 3.25);
    }
  }

  return {
    interactive,
    highlights,
    build(mode, apartment, floorNumber) {
      const root = new THREE.Group();
      if (mode === "interior" && apartment) furniture(root, apartment, true);
      else if (mode === "floor") floor(root, floorNumber || 2);
      else exterior(root);
      return root;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
