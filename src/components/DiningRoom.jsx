import React, { useEffect, useRef, useState } from "react";
import * as T from "three";

export default function DiningRoom({ items, select, close }) {
  const host = useRef(),
    state = useRef(),
    [supported, enable] = useState(false),
    [error, fail] = useState("");
  const latest = useRef(select);
  latest.current = select;
  useEffect(() => {
    const box = host.current;
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true });
    } catch {
      fail("WebGL unavailable. Use the standard view.");
      return;
    }
    renderer.xr.enabled = true;
    renderer.xr.setReferenceSpaceType("local");
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    box.appendChild(renderer.domElement);
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(68, 1, 0.02, 40);
    scene.background = new T.Color(0x162138);
    scene.add(new T.HemisphereLight(0xffedd9, 0x7886af, 1.6));
    function mesh(geometry, color, x, y, z) {
      const obj = new T.Mesh(geometry, new T.MeshStandardMaterial({ color }));
      obj.position.set(x, y, z);
      scene.add(obj);
      return obj;
    }
    function cube(x, y, z, w, h, d, c) {
      return mesh(new T.BoxGeometry(w, h, d), c, x, y, z);
    }
    function cylinder(x, y, z, r, h, c) {
      return mesh(new T.CylinderGeometry(r, r, h, 32), c, x, y, z);
    }
    cube(0, -1.55, 0, 14, 0.1, 14, 0x412e38);
    cube(0, 2.7, 0, 14, 0.1, 14, 0x292033);
    for (const s of [-1, 1]) {
      cube(s * 6, 0, 0, 0.1, 6, 14, 0x234154);
      cube(0, 0, s * 6, 14, 6, 0.1, 0x234154);
      for (let x = -5; x <= 5; x += 2) {
        cube(x, 0.55, s * 5.91, 1.65, 2, 0.08, 0x08152d);
        cube(x, 0.55, s * 5.84, 0.05, 2, 0.08, 0xb68959);
        cube(x, 0.55, s * 5.84, 1.65, 0.05, 0.08, 0xb68959);
      }
      for (const z of [-4, -1, 2, 4]) {
        const x = s * 3;
        cylinder(x, -0.69, z, 0.75, 0.09, 0xb5764e);
        cylinder(x, -1.12, z, 0.08, 0.8, 0x302533);
        for (const side of [-1, 1]) {
          cylinder(x + side * 0.38, -0.63, z, 0.19, 0.025, 0xffeed8);
          cube(x + side * 0.98, -1, z, 0.52, 0.14, 0.52, 0x12777d);
          cube(x + side * 1.2, -0.94, z, 0.1, 1.1, 0.52, 0x12777d);
        }
        cylinder(x, 2, z, 0.015, 1.4, 0x161c2f);
        const lamp = mesh(
          new T.ConeGeometry(0.41, 0.38, 24),
          0xffc278,
          x,
          1.36,
          z,
        );
        lamp.material.emissive.setHex(0xc77937);
        const light = new T.PointLight(0xffb463, 7, 6);
        light.position.set(x, 1.12, z);
        scene.add(light);
      }
    }
    cylinder(0, -0.85, -1, 1, 0.08, 0x955538);
    cylinder(0, -0.79, -0.82, 0.32, 0.04, 0xf4eadb);
    cylinder(0.55, -0.68, -1, 0.085, 0.26, 0x54bacc);
    const targets = [];
    function label(i) {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 144;
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      const obj = new T.Mesh(
        new T.PlaneGeometry(2, 0.24),
        new T.MeshBasicMaterial({ map }),
      );
      obj.position.set(0, 0.59 - i * 0.285, -2.05);
      obj.userData.index = i;
      scene.add(obj);
      targets.push(obj);
    }
    for (let i = 0; i < 5; i++) label(i);
    function paint(items) {
      targets.forEach((m, i) => {
        const str = items[i];
        m.visible = !!str;
        if (!str) return;
        const map = m.material.map,
          ctx = map.image.getContext("2d");
        ctx.fillStyle = i === 0 ? "#0c192e" : i === 4 ? "#50384c" : "#115365";
        ctx.fillRect(0, 0, 1200, 144);
        ctx.fillStyle = i === 0 ? "#85ffe4" : "#fff";
        ctx.font = "bold 52px Arial";
        ctx.textAlign = "center";
        ctx.fillText(str, 600, 90, 1130);
        map.needsUpdate = true;
      });
    }
    const ray = new T.Raycaster();
    function hit() {
      return ray.intersectObjects(
        targets.filter((m) => m.visible),
        false,
      )[0]?.object;
    }
    function choose() {
      const m = hit();
      if (m) latest.current(m.userData.index);
    }
    function pointer(e) {
      const r = renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - r.left)) / r.width - 1,
          y: 1 - (2 * (e.clientY - r.top)) / r.height,
        },
        camera,
      );
      choose();
    }
    renderer.domElement.addEventListener("click", pointer);
    for (let i = 0; i < 2; i++) {
      const hand = renderer.xr.getController(i);
      scene.add(hand);
      const laser = new T.Line(
        new T.BufferGeometry().setFromPoints([
          new T.Vector3(),
          new T.Vector3(0, 0, -3),
        ]),
        new T.LineBasicMaterial({ color: 0x60ffdd }),
      );
      hand.add(laser);
      hand.addEventListener("select", () => {
        ray.setFromXRController(hand);
        choose();
      });
    }
    const resize = new ResizeObserver(() => {
      if (renderer.xr.isPresenting) return;
      const w = box.clientWidth,
        h = box.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.fov = Math.max(
        68,
        (2 * Math.atan(0.55 / camera.aspect) * 180) / Math.PI,
      );
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resize.observe(box);
    renderer.setAnimationLoop(() => renderer.render(scene, camera));
    state.current = { renderer, paint };
    navigator.xr
      ?.isSessionSupported("immersive-vr")
      .then(enable)
      .catch(() => enable(false));
    return () => {
      state.current = null;
      resize.disconnect();
      renderer.xr
        .getSession()
        ?.end()
        .catch(() => {});
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  useEffect(() => state.current?.paint(items), [items]);
  async function enter() {
    let session;
    try {
      session = await navigator.xr.requestSession("immersive-vr");
      await state.current.renderer.xr.setSession(session);
    } catch {
      await session?.end().catch(() => {});
      fail("Could not enter VR. Check your headset and browser permission.");
    }
  }
  return (
    <>
      <div
        ref={host}
        style={{ position: "absolute", inset: 0, cursor: "pointer" }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 8,
          left: 8,
          right: 8,
          background: "#071222df",
          padding: 10,
          fontSize: 12,
        }}
      >
        <button className="text-link-button" onClick={close}>
          Standard view
        </button>{" "}
        ·{" "}
        {supported ? (
          <button className="btn btn-primary" onClick={enter}>
            Enter VR
          </button>
        ) : (
          "3D preview · No immersive session detected"
        )}{" "}
        {error}
      </div>
    </>
  );
}
