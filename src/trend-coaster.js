/* <trend-coaster> — three.js first-person / orbit ride along a financial trend line.
   Deterministic: every frame is a pure function of time, so host seeks render exactly. */
(() => {
  if (window.__trendCoaster) return;
  window.__trendCoaster = true;
  const THREE_URL = 'https://unpkg.com/three@0.160.0/build/three.module.js';

  // [value, lateral drift] — scripted market story: grind up, blow-off top, crash, base, rally
  const SERIES = [
    [18, 0], [22, 2], [20, 5], [27, 3], [24, -2], [33, -5], [30, -3], [41, 1],
    [37, 6], [48, 9], [44, 5], [58, 0], [52, -6], [67, -9], [61, -5], [78, 2],
    [70, 7], [86, 4], [74, -3], [52, -10], [34, -6], [20, 2], [12, 8], [17, 5],
    [11, -1], [15, -7], [24, -5], [19, 1], [31, 6], [26, 3], [42, -2], [36, -7],
    [55, -4], [48, 2], [70, 7], [62, 3], [88, -2], [80, -7], [108, -3], [99, 3],
    [126, 6], [118, 1], [150, -4]
  ];

  // camera plan (seconds, fractions of duration)
  const PLAN = [
    { at: 0.000, to: 0.235, kind: 'fp' },
    { at: 0.235, to: 0.375, kind: 'orbit' },
    { at: 0.375, to: 0.645, kind: 'fp' },
    { at: 0.645, to: 0.790, kind: 'wide' },
    { at: 0.790, to: 1.000, kind: 'fp' }
  ];
  const LABELS = [
    [0.00, 'Accumulation'], [0.235, 'Momentum'], [0.375, 'Distribution'],
    [0.46, 'Drawdown'], [0.645, 'Capitulation'], [0.79, 'Recovery']
  ];
  // progress-along-track keyframes (t/dur → u)
  const PU_T = [0, 0.16, 0.31, 0.42, 0.468, 0.545, 0.645, 0.79, 0.88, 1.0];
  const PU_U = [0, 0.19, 0.30, 0.40, 0.585, 0.625, 0.68, 0.77, 0.87, 1.0];

  function mono(xs, ys) {
    const n = xs.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const k = 3 / Math.sqrt(s); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; }
    }
    return x => {
      if (x <= xs[0]) return ys[0];
      if (x >= xs[n - 1]) return ys[n - 1];
      let i = 0; while (x > xs[i + 1]) i++;
      const h = xs[i + 1] - xs[i], s = (x - xs[i]) / h, s2 = s * s, s3 = s2 * s;
      return (2 * s3 - 3 * s2 + 1) * ys[i] + (s3 - 2 * s2 + s) * h * m[i] +
        (-2 * s3 + 3 * s2) * ys[i + 1] + (s3 - s2) * h * m[i + 1];
    };
  }
  const smooth = x => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
  const uAt = mono(PU_T, PU_U);

  class TrendCoaster extends HTMLElement {
    connectedCallback() {
      if (this._boot) return;
      this._boot = true;
      this.dur = parseFloat(this.getAttribute('duration')) || 24;
      this.accent = this.getAttribute('accent') || '#9184d9';
      this.upHex = this.getAttribute('upcolor') || '#63c295';
      this.downHex = this.getAttribute('downcolor') || '#d96b6b';
      this.steady = this.getAttribute('steady') != null ? parseFloat(this.getAttribute('steady')) : 0.8;
      this.t = 0; this.playing = true;
      this.style.cssText = 'position:relative;display:block;width:100%;height:100%;overflow:hidden;background:#12141f;cursor:pointer';
      this._hud();
      if (this.getAttribute('readout') === 'false') Array.from(this.children).forEach(c => { if (c.tagName === 'DIV') c.style.display = 'none'; });
      this.addEventListener('click', () => { this.playing = !this.playing; this._last = 0; });
      this._start();
    }

    _hud() {
      const mk = (css, html) => { const d = document.createElement('div'); d.style.cssText = css; d.innerHTML = html || ''; this.appendChild(d); return d; };
      const box = mk('position:absolute;left:3.2%;top:7%;pointer-events:none;font-family:Inter,system-ui,sans-serif');
      box.innerHTML =
        '<div style="font-size:0.69em;letter-spacing:.22em;text-transform:uppercase;color:#8d8fa6">NCT Composite</div>' +
        '<div data-v style="margin-top:0.38em;font-size:3.4em;line-height:1;font-weight:500;color:#e9e9ed;font-variant-numeric:tabular-nums">0.00</div>' +
        '<div data-d style="margin-top:0.5em;font-size:0.88em;letter-spacing:.04em;color:' + this.accent + ';font-variant-numeric:tabular-nums">+0.0%</div>';
      this._val = box.querySelector('[data-v]'); this._delta = box.querySelector('[data-d]');
      const foot = mk('position:absolute;left:3.2%;right:3.2%;bottom:6%;pointer-events:none;font-family:Inter,system-ui,sans-serif;display:flex;align-items:center;gap:18px');
      foot.innerHTML =
        '<div data-p style="font-size:0.75em;letter-spacing:.2em;text-transform:uppercase;color:#a9a7c4;white-space:nowrap">Accumulation</div>' +
        '<div style="flex:1;height:1px;background:linear-gradient(90deg,rgba(233,233,237,.03),rgba(233,233,237,.16),rgba(233,233,237,.03));position:relative">' +
        '<div data-bar style="position:absolute;left:0;top:-1px;height:3px;width:0%;background:' + this.accent + ';box-shadow:0 0 12px ' + this.accent + '"></div></div>' +
        '<div data-c style="font-size:0.69em;letter-spacing:.18em;color:#6f7189;font-variant-numeric:tabular-nums">00:00</div>';
      this._phase = foot.querySelector('[data-p]'); this._bar = foot.querySelector('[data-bar]'); this._clock = foot.querySelector('[data-c]');
    }

    async _start() {
      const THREE = await import(THREE_URL);
      this.THREE = THREE;
      const acc = new THREE.Color(this.accent);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x12141f);
      scene.fog = new THREE.Fog(0x12141f, 220, 1100);
      const cam = new THREE.PerspectiveCamera(55, 16 / 9, 0.4, 4000);
      const rn = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: false });
      rn.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      rn.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
      this.insertBefore(rn.domElement, this.firstChild);
      this.scene = scene; this.cam = cam; this.rn = rn;

      // ---- track curve from the series
      const pts = SERIES.map((s, i) => new THREE.Vector3(i * 9, s[0] * 0.62, s[1] * 1.15));
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
      this.curve = curve;
      const box = new THREE.Box3().setFromPoints(curve.getPoints(400));
      this.box = box;
      const floorY = box.min.y - 10;

      const railGeoFor = off => {
        const N = 700, fr = curve.computeFrenetFrames(N, false), out = [];
        for (let i = 0; i <= N; i++) {
          const p = curve.getPointAt(i / N).clone();
          out.push(p.add(fr.binormals[Math.min(i, N - 1)].clone().multiplyScalar(off)));
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(out), 700, 0.055, 6, false);
      };

      // slope lookup: 0 = steep descent, 1 = steep incline
      const SN2 = 1024, data = new Uint8Array(SN2 * 4);
      for (let i = 0; i < SN2; i++) {
        const u = i / (SN2 - 1), e = 0.0018;
        const a = curve.getPoint(Math.max(0, u - e)), b = curve.getPoint(Math.min(1, u + e));
        const slope = (b.y - a.y) / Math.max(0.001, b.distanceTo(a));
        const v = Math.round(255 * Math.min(1, Math.max(0, slope * 1.9 * 0.5 + 0.5)));
        data[i * 4] = v; data[i * 4 + 1] = v; data[i * 4 + 2] = v; data[i * 4 + 3] = 255;
      }
      const slopeTex = new THREE.DataTexture(data, SN2, 1, THREE.RGBAFormat);
      slopeTex.minFilter = slopeTex.magFilter = THREE.LinearFilter;
      slopeTex.wrapS = slopeTex.wrapT = THREE.ClampToEdgeWrapping;
      slopeTex.needsUpdate = true;
      this.slopeAt = u => (data[Math.round(Math.min(1, Math.max(0, u)) * (SN2 - 1)) * 4] / 255 - 0.5) * 2;
      const UP = new THREE.Color(this.upHex), DOWN = new THREE.Color(this.downHex);
      this.UP = UP; this.DOWN = DOWN;

      const trackV = 'varying vec2 vUv;varying vec3 vN;void main(){vUv=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
      const glowV = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
      const trackMat = new THREE.ShaderMaterial({
        uniforms: { uProg: { value: 0 }, uUp: { value: UP }, uDown: { value: DOWN }, uSlope: { value: slopeTex } },
        vertexShader: trackV,
        fragmentShader: 'uniform float uProg;uniform vec3 uUp,uDown;uniform sampler2D uSlope;varying vec2 vUv;varying vec3 vN;void main(){' +
          'float behind=step(vUv.x,uProg);float head=smoothstep(0.016,0.0,uProg-vUv.x)*behind;' +
          'float s=texture2D(uSlope,vec2(vUv.x,0.5)).r;' +
          'vec3 tint=mix(uDown,uUp,smoothstep(0.33,0.67,s));' +
          'vec3 c=mix(tint*0.30,tint,behind);' +
          'float d=0.42+0.58*max(0.0,dot(vN,normalize(vec3(0.35,0.85,0.4))));' +
          'float rim=pow(1.0-abs(vN.z),3.0)*0.35;' +
          'c=c*d+tint*rim+vec3(1.0)*head*0.3;gl_FragColor=vec4(c,1.0);}'
      });
      this.trackMat = trackMat;
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 900, 0.17, 18, false), trackMat));

      const glowMat = new THREE.ShaderMaterial({
        uniforms: { uProg: { value: 0 }, uUp: { value: UP }, uDown: { value: DOWN }, uSlope: { value: slopeTex } },
        vertexShader: glowV, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
        fragmentShader: 'uniform float uProg;uniform vec3 uUp,uDown;uniform sampler2D uSlope;varying vec2 vUv;void main(){' +
          'float behind=step(vUv.x,uProg);float head=smoothstep(0.10,0.0,uProg-vUv.x)*behind;' +
          'float s=texture2D(uSlope,vec2(vUv.x,0.5)).r;' +
          'vec3 tint=mix(uDown,uUp,smoothstep(0.33,0.67,s));' +
          'float a=(0.08+0.5*head)*behind+0.03;gl_FragColor=vec4(tint*(0.9+head),a);}'
      });
      this.glowMat = glowMat;
      this.glowMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 700, 0.5, 16, false), glowMat);
      scene.add(this.glowMesh);

      const railMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x6b66a0) });
      scene.add(new THREE.Mesh(railGeoFor(0.62), railMat));
      scene.add(new THREE.Mesh(railGeoFor(-0.62), railMat));

      // sleepers
      const SN = 420, fr = curve.computeFrenetFrames(SN, false);
      const sleeper = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.06, 0.22),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(0x4d4a78) }), SN);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < SN; i++) {
        const u = i / SN, p = curve.getPointAt(u);
        const b = new THREE.Matrix4().makeBasis(fr.binormals[i], fr.normals[i], fr.tangents[i]);
        q.setFromRotationMatrix(b);
        sleeper.setMatrixAt(i, m4.compose(p, q, sc));
      }
      scene.add(sleeper);

      // support posts down to the floor
      const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 1, 0.1),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(0x262a3f) }), 120);
      for (let i = 0; i < 120; i++) {
        const p = curve.getPointAt(i / 120), h = p.y - floorY;
        posts.setMatrixAt(i, m4.compose(new THREE.Vector3(p.x, floorY + h / 2, p.z), new THREE.Quaternion(), new THREE.Vector3(1, h, 1)));
      }
      scene.add(posts);

      // ground grid + horizon glow
      const grid = new THREE.GridHelper(1200, 120, 0x2a2e45, 0x1d2033);
      grid.position.set(box.max.x / 2, floorY, 0);
      grid.material.transparent = true; grid.material.opacity = 0.5;
      scene.add(grid);

      // stars
      const sg = new THREE.BufferGeometry(), sp = [];
      for (let i = 0; i < 1400; i++) {
        const r = 500 + Math.random() * 700, a = Math.random() * Math.PI * 2, e = (Math.random() - 0.2) * 1.1;
        sp.push(Math.cos(a) * r * Math.cos(e) + box.max.x / 2, Math.abs(Math.sin(e)) * r * 0.8 + 40, Math.sin(a) * r * Math.cos(e));
      }
      sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
      scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x9ea0c8, size: 1.6, sizeAttenuation: true, transparent: true, opacity: 0.55 })));

      // the car
      const car = new THREE.Group();
      car.add(new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), new THREE.MeshBasicMaterial({ color: 0xf0eefb })));
      const halo = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 16),
        new THREE.MeshBasicMaterial({ color: acc, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
      car.add(halo);
      scene.add(car);
      this.car = car;

      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const pl = new THREE.PointLight(acc, 60, 90); car.add(pl);
      void acc;

      this._ro = new ResizeObserver(() => this._size()); this._ro.observe(this);
      this._size();
      this._loop = this._loop.bind(this);
      this._last = 0;
      requestAnimationFrame(this._loop);
    }

    _size() {
      if (!this.rn) return;
      const w = this.clientWidth || 1280, h = this.clientHeight || 720;
      this.rn.setSize(w, h, false);
      this.style.fontSize = (w / 1600 * 16).toFixed(2) + 'px';
      this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
      this.draw();
    }

    seek(time) {
      this.playing = false;
      this.t = Math.max(0, Math.min(this.dur, time));
      this.draw();
    }

    _loop(ms) {
      requestAnimationFrame(this._loop);
      if (!this.rn) return;
      const now = ms / 1000;
      const dt = this._last ? Math.min(0.05, now - this._last) : 0;
      this._last = now;
      if (!this.playing) return;
      this.t = (this.t + dt) % this.dur;
      this.draw();
    }

    // camera state for one plan entry
    _state(kind, p, tn) {
      const T = this.THREE, C = this.curve, u = p;
      const pos = new T.Vector3(), tgt = new T.Vector3(), up = new T.Vector3(0, 1, 0);
      const here = C.getPointAt(u);
      if (kind === 'fp') {
        const tan = C.getTangentAt(u);
        const back = C.getPointAt(Math.max(0, u - 0.0035));
        pos.copy(back).add(new T.Vector3(0, 1.55, 0));
        tgt.set(0, 0, 0);
        for (const d of [0.014, 0.022, 0.032, 0.046]) tgt.add(C.getPointAt(Math.min(1, u + d)));
        tgt.multiplyScalar(0.25).add(new T.Vector3(0, -0.15, 0));
        const t2 = C.getTangentAt(Math.min(1, u + 0.012));
        const dz = t2.clone().sub(tan);
        const right = new T.Vector3().crossVectors(tan, new T.Vector3(0, 1, 0)).normalize();
        const bank = 0.75 * (1 - Math.min(1, Math.max(0, this.steady)));
        const roll = Math.max(-bank, Math.min(bank, dz.dot(right) * -22 * bank));
        up.set(0, 1, 0).applyAxisAngle(tan, roll);
      } else if (kind === 'orbit') {
        const th = tn * Math.PI * 2.05 + 0.6;
        const r = 15 + 2.5 * Math.sin(tn * Math.PI);
        pos.set(here.x + Math.cos(th) * r, here.y + 5.5, here.z + Math.sin(th) * r);
        tgt.copy(here);
      } else {
        const c = new T.Vector3((this.box.min.x + this.box.max.x) / 2, (this.box.min.y + this.box.max.y) / 2, 0);
        const th = 0.55 + tn * 1.2, r = 250 - 55 * tn;
        pos.set(c.x + Math.cos(th) * r * 0.55, c.y + 72 - 26 * tn, c.z + Math.sin(th) * r);
        tgt.copy(c).lerp(here, 0.2);
      }
      return { pos, tgt, up };
    }

    draw() {
      if (!this.rn) return;
      const T = this.THREE, tn = this.t / this.dur, u = Math.max(0, Math.min(1, uAt(tn)));
      const FADE = 0.045;
      let i = PLAN.findIndex(s => tn >= s.at && tn < s.to);
      if (i < 0) i = PLAN.length - 1;
      const seg = PLAN[i];
      const local = (tn - seg.at) / (seg.to - seg.at);
      let st = this._state(seg.kind, u, local);
      if (i > 0 && tn - seg.at < FADE) {
        const prev = PLAN[i - 1];
        const ps = this._state(prev.kind, u, 1 + (tn - seg.at) / (prev.to - prev.at));
        const w = smooth((tn - seg.at) / FADE);
        st = {
          pos: ps.pos.clone().lerp(st.pos, w),
          tgt: ps.tgt.clone().lerp(st.tgt, w),
          up: ps.up.clone().lerp(st.up, w).normalize()
        };
      }
      this.cam.position.copy(st.pos);
      this.cam.up.copy(st.up);
      this.cam.lookAt(st.tgt);

      const here = this.curve.getPointAt(u);
      this.car.position.copy(here);
      this.car.visible = seg.kind !== 'fp';
      if (this.glowMesh) this.glowMesh.visible = seg.kind !== 'fp';
      const sl = this.slopeAt(this.curve.getUtoTmapping(u)), rising = sl >= 0;
      const tint = rising ? this.UP : this.DOWN;
      this.car.children[1].material.color.copy(tint);
      this.car.children[2].color.copy(tint);
      const prog = this.curve.getUtoTmapping(u);
      this.trackMat.uniforms.uProg.value = prog;
      this.glowMat.uniforms.uProg.value = prog;
      this.rn.render(this.scene, this.cam);

      // HUD
      const y0 = this.box.min.y, y1 = this.box.max.y;
      const val = 68 + (here.y - y0) / (y1 - y0) * 372;
      const start = 68 + (this.curve.getPointAt(0).y - y0) / (y1 - y0) * 372;
      const d = (val / start - 1) * 100;
      this._val.textContent = val.toFixed(2);
      this._delta.textContent = (d >= 0 ? '+' : '') + d.toFixed(1) + '%';
      const hex = sl >= 0 ? this.upHex : this.downHex;
      this._delta.style.color = hex;
      this._bar.style.background = hex;
      this._bar.style.boxShadow = '0 0 12px ' + hex;
      let lab = LABELS[0][1];
      for (const l of LABELS) if (tn >= l[0]) lab = l[1];
      this._phase.textContent = lab;
      this._bar.style.width = (tn * 100).toFixed(1) + '%';
      const s = Math.floor(this.t);
      this._clock.textContent = '00:' + String(s).padStart(2, '0');
      this.setAttribute('data-screen-label', '00:' + String(s).padStart(2, '0'));
    }
  }
  TrendCoaster.observedAttributes = ['upcolor', 'downcolor', 'steady', 'duration', 'readout'];
  TrendCoaster.prototype.attributeChangedCallback = function (name, prev, val) {
    if (val == null || val === 'undefined' || !this._boot) return;
    if (name === 'upcolor') { this.upHex = val; if (this.UP) this.UP.set(val); }
    if (name === 'downcolor') { this.downHex = val; if (this.DOWN) this.DOWN.set(val); }
    if (name === 'steady') this.steady = parseFloat(val);
    if (name === 'duration') this.dur = parseFloat(val) || 24;
    if (name === 'readout') {
      const on = val !== 'false' && val !== '0';
      Array.from(this.children).forEach(c => { if (c.tagName === 'DIV') c.style.display = on ? '' : 'none'; });
    }
    if (this.rn) this.draw();
  };
  customElements.define('trend-coaster', TrendCoaster);
})();
