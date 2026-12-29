/* three-scene.js — Home hero: B&W portrait with a colour "flashlight" that follows the cursor,
   a red depth layer, drifting dust and a wire ring. Falls back to a plain <img> without WebGL. */
(function (F) {
  var VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
  var FRAG = [
    'uniform sampler2D map;uniform vec2 uMouse;uniform float uReveal;uniform float uAspect;uniform vec3 uTint;uniform float uMode;uniform float uOpacity;uniform float uFull;varying vec2 vUv;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'void main(){vec4 t=texture2D(map,vUv);',
    ' float edge=uReveal*1.3-0.15;float n=(h(floor(vUv*80.0))-0.5)*0.05;float vis=1.0-smoothstep(edge-0.05,edge,vUv.y+n);',
    ' float glow=smoothstep(0.0,0.06,vis)*(1.0-smoothstep(0.06,0.16,vis));',
    ' if(uMode>0.5){gl_FragColor=vec4(uTint,t.a*uOpacity*vis);return;}',
    ' float g=dot(t.rgb,vec3(0.299,0.587,0.114));vec3 bw=vec3(pow(g,0.92)*1.08);',
    ' vec2 d=(vUv-uMouse)*vec2(uAspect,1.0);float k=max(1.0-smoothstep(0.10,0.34,length(d)),uFull);',
    ' vec3 c=mix(bw,t.rgb,k);c+=uTint*glow*1.2;',
    ' ',
    ' gl_FragColor=vec4(c,t.a*vis);}'
  ].join('\n');

  F.three = {
    init: function (host) {
      var ok = false;
      try { var c = document.createElement('canvas'); ok = !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))) && typeof THREE !== 'undefined' && window.PORTRAIT_DATA; } catch (e) {}
      if (!ok) { host.innerHTML = '<img class="hero__fallback" src="assets/images/hero.png" alt="Portrait of Ajmal">'; this.start = function () {}; return; }

      var mobile = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
      var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !mobile, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75)); renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.z = 8.5;

      var tex = new THREE.TextureLoader().load(window.PORTRAIT_DATA); tex.anisotropy = 8;
      var asp = window.PORTRAIT_ASPECT || 0.59;
      function mat(mode, tint, opacity) {
        return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: VERT, fragmentShader: FRAG,
          blending: mode ? THREE.AdditiveBlending : THREE.NormalBlending,
          uniforms: { map: { value: tex }, uMouse: { value: new THREE.Vector2(0.5, 0.7) }, uReveal: { value: 0 }, uAspect: { value: asp }, uTint: { value: new THREE.Color(tint) }, uMode: { value: mode }, uOpacity: { value: opacity }, uFull: { value: 0 } } });
      }
      var main = mat(0, '#e5262d', 1); main.uniforms.uFull.value = 1, back = mat(1, '#e5262d', 0);
      var H = 4.9, W = H * asp, group = new THREE.Group(); scene.add(group);
      var mBack = new THREE.Mesh(new THREE.PlaneGeometry(W, H), back); mBack.scale.setScalar(1.05); mBack.position.z = -0.5;
      var mMain = new THREE.Mesh(new THREE.PlaneGeometry(W, H), main);
      mBack.renderOrder = 1; mMain.renderOrder = 2; group.add(mBack, mMain);

      // wire ring + small octahedron (strategic, not overloaded)
      var ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xe5262d, transparent: true, opacity: 0.7, depthTest: false }));
      ring.position.z = -1.2; ring.renderOrder = -2; ring.visible = false; ring.rotation.x = 1.15; scene.add(ring);
      var oct = new THREE.Mesh(new THREE.OctahedronGeometry(0.28), new THREE.MeshBasicMaterial({ color: 0xf2f0ec, wireframe: true, transparent: true, opacity: 0.55 }));
      oct.position.set(2.5, 1.3, 0.4); oct.renderOrder = -1; scene.add(oct);

      var n = mobile ? 160 : 420, pos = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 12; pos[i * 3 + 1] = (Math.random() - 0.5) * 7; pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1; }
      var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      var dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.03, color: 0xf2f0ec, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true })); scene.add(dust);

      var ptr = { x: 0, y: 0, tx: 0, ty: 0, active: false }, st = { reveal: 0, scroll: 0 }, running = false, visible = true, t0 = performance.now();
      addEventListener('pointermove', function (e) { ptr.active = true; ptr.tx = e.clientX / innerWidth * 2 - 1; ptr.ty = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
      var baseY = 0;
      function resize() {
        var w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h;
        cam.position.z = 8.5; var vh = 2 * 8.5 * Math.tan(Math.PI / 12), vw = vh * cam.aspect; var frac = w < 600 ? 0.7 : w < 1000 ? 0.76 : 0.86; var H2 = Math.min(vh * frac, vw * 0.92 / asp); group.scale.setScalar(H2 / H); group.position.x = 0; baseY = -vh / 2 + H2 / 2 + (w < 600 ? vh * 0.12 : 0); cam.updateProjectionMatrix();
      }
      resize(); addEventListener('resize', resize);
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(host);

      function frame() {
        requestAnimationFrame(frame); if (!running || !visible || document.hidden) return;
        var t = (performance.now() - t0) / 1000;
        if (!ptr.active) { ptr.tx = Math.sin(t * 0.5) * 0.5; ptr.ty = Math.cos(t * 0.4) * 0.2; } // idle sway on touch devices
        ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;
        main.uniforms.uMouse.value.set(0.5 + ptr.x * 0.5, 0.58 + ptr.y * 0.35);
        var full = F.colorMode === 'color' ? 1 : 0; main.uniforms.uFull.value += (full - main.uniforms.uFull.value) * 0.08;
        group.rotation.y = ptr.x * 0.22 + st.scroll * 0.9; group.rotation.x = -ptr.y * 0.1;
        mBack.position.x = -ptr.x * 0.16; mBack.position.y = -ptr.y * 0.08;
        ring.rotation.z = t * 0.12; ring.position.x = ptr.x * 0.4; oct.rotation.x = t * 0.5; oct.rotation.y = t * 0.7; oct.position.y = 1.3 + Math.sin(t) * 0.12;
        dust.rotation.y = t * 0.02 + ptr.x * 0.06;
        main.uniforms.uReveal.value = back.uniforms.uReveal.value = st.reveal;
        group.position.y += ((baseY - st.scroll * 1.2) - group.position.y) * 0.1;
        cam.position.x += (ptr.x * 0.35 - cam.position.x) * 0.05; cam.position.x *= 0.5; cam.lookAt(0, 0, 0);
        renderer.render(scene, cam);
      }
      frame();
      this.start = function () {
        running = true;
        gsap.to(st, { reveal: 1, duration: F.reduced ? 0.01 : 2.2, ease: 'power2.inOut' });
        gsap.fromTo(cam.position, { z: cam.position.z + 2.5 }, { z: cam.position.z, duration: F.reduced ? 0.01 : 2.6, ease: 'power3.out' });
        gsap.to(st, { scroll: 1, ease: 'none', scrollTrigger: { trigger: host.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
      };
      running = false;
    }
  };
})(window.Folio);
