/* bg-scene.js — fixed 3D background on EVERY page: a field of wire solids and dust.
   The camera flies forward as you scroll and tilts with the mouse. Lightweight on mobile; static if reduced-motion / no WebGL. */
(function (F) {
  F.bg = {
    init: function () {
      var host = document.getElementById('bg3d'); if (!host || typeof THREE === 'undefined') return;
      var ok = false; try { var c = document.createElement('canvas'); ok = !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) {}
      if (!ok) return;
      var mobile = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
      var r = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
      r.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1 : 1.5)); r.setClearColor(0x000000, 0); host.appendChild(r.domElement);
      var scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x050505, 8, 70);
      var cam = new THREE.PerspectiveCamera(60, 1, 0.1, 120); cam.position.z = 6;

      var geos = [new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.TorusGeometry(1, 0.28, 8, 20), new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.TetrahedronGeometry(1.2, 0)];
      var edges = geos.map(function (g) { return new THREE.EdgesGeometry(g); });
      var red = new THREE.LineBasicMaterial({ color: 0xe10b1f, transparent: true, opacity: 0.55 }), white = new THREE.LineBasicMaterial({ color: 0xf4f3ef, transparent: true, opacity: 0.22 });
      var N = mobile ? 26 : 56, items = [];
      for (var i = 0; i < N; i++) {
        var m = new THREE.LineSegments(edges[i % edges.length], i % 4 === 0 ? red : white);
        var side = Math.random() < 0.5 ? -1 : 1;
        m.position.set(side * (2.8 + Math.random() * 7), (Math.random() - 0.5) * 9, 6 - 9 - Math.random() * 108);
        m.scale.setScalar(0.5 + Math.random() * 1.6);
        m.userData = { sx: (Math.random() - 0.5) * 0.4, sy: (Math.random() - 0.5) * 0.5, f: Math.random() * 6 };
        scene.add(m); items.push(m);
      }
      var n = mobile ? 300 : 900, pos = new Float32Array(n * 3);
      for (var k = 0; k < n; k++) { pos[k * 3] = (Math.random() - 0.5) * 36; pos[k * 3 + 1] = (Math.random() - 0.5) * 20; pos[k * 3 + 2] = -Math.random() * 115; }
      var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.045, color: 0xf4f3ef, transparent: true, opacity: 0.5, depthWrite: false })));

      var ptr = { x: 0, y: 0, tx: 0, ty: 0 }, prog = 0, tprog = 0, t0 = performance.now();
      addEventListener('pointermove', function (e) { ptr.tx = e.clientX / innerWidth * 2 - 1; ptr.ty = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
      function resize() { var w = innerWidth, h = innerHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      resize(); addEventListener('resize', resize);
      function frame() {
        var t = (performance.now() - t0) / 1000;
        var max = Math.max(1, document.documentElement.scrollHeight - innerHeight); tprog = window.scrollY / max;
        prog += (tprog - prog) * 0.06; ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
        cam.position.z = 6 - prog * 100 - (F.reduced ? 0 : t * 0.4); cam.position.x = ptr.x * 1.2; cam.position.y = ptr.y * 0.7;
        cam.rotation.z = Math.sin(prog * 8) * 0.06; cam.rotation.y = -ptr.x * 0.06; cam.rotation.x = ptr.y * 0.04;
        for (var i = 0; i < items.length; i++) { var m = items[i], d = m.userData; m.rotation.x += d.sx * 0.01; m.rotation.y += d.sy * 0.01; m.position.y += Math.sin(t + d.f) * 0.002; var dd = cam.position.z - m.position.z; if (dd < 9) m.position.z -= 112; else if (dd > 121) m.position.z += 112; }
        r.render(scene, cam);
      }
      if (F.reduced) { frame(); return; }
      var vis = true; new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(host);
      (function loop() { requestAnimationFrame(loop); if (vis && !document.hidden) frame(); })();
    }
  };
})(window.Folio);
