// Tiny hand-written WebGL particle scene (~4 KB) instead of three.js (~150 KB).
// One point cloud re-forms into a shape per section as you scroll:
// AK logo (hero) → </> (experience) → network (projects) → graduation cap (mentoring) → mentor hub (contact).

const VS = `
attribute vec3 a; attribute vec3 b; attribute float r;
uniform float uK, uT, uAspect, uScale, uDpr, uOff;
uniform vec2 uRot;
varying float vD; varying float vR;
mat3 rotY(float t){float s=sin(t),k=cos(t);return mat3(k,0.,-s, 0.,1.,0., s,0.,k);}
mat3 rotX(float t){float s=sin(t),k=cos(t);return mat3(1.,0.,0., 0.,k,s, 0.,-s,k);}
void main(){
  float k = smoothstep(0., 1., uK);
  vec3 p = mix(a, b, k);
  // points burst outward mid-transition, then settle into the next shape
  p += vec3(sin(r * 91.), cos(r * 53.), sin(r * 27. + 1.)) * sin(3.14159 * k) * .45;
  p += .02 * vec3(sin(uT + r * 40.), cos(uT * 1.3 + r * 30.), sin(uT * .7 + r * 20.));
  p = rotX(uRot.y) * rotY(uRot.x) * p; // spin, then tilt like a camera looking down
  float z = p.z + 3.4;
  gl_Position = vec4((p.x * uScale * 2.2) / uAspect + uOff * z, p.y * uScale * 2.2, 0., z);
  gl_PointSize = (1.4 + r * 2.4) * uDpr * 3.4 / z;
  vD = clamp(1.4 - (z - 2.4) * .6, 0., 1.);
  vR = r;
}`

const FS = `
precision mediump float;
uniform float uDim;
uniform vec3 uC1, uC2;
varying float vD; varying float vR;
void main(){
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  float k = smoothstep(.5, .0, d) * (.15 + .85 * vD) * uDim;
  gl_FragColor = vec4(mix(uC1, uC2, vR) * k, k); // premultiplied
}`

// dark: glowing points added onto the page; light: darker points painted over it
const THEMES = {
  dark: { c1: [0.37, 0.92, 0.83], c2: [0.66, 0.55, 0.98], dim: 1 },
  light: { c1: [0.06, 0.46, 0.43], c2: [0.49, 0.23, 0.93], dim: 0.8 },
}

const N = 4000
const TAU = Math.PI * 2

type V3 = [number, number, number]
type Pick = () => V3
type P2 = number[]

const rnd = (a = 1) => (Math.random() * 2 - 1) * a
// roughly gaussian, so small clusters look round rather than boxy
const soft = (a: number) => (Math.random() + Math.random() + Math.random() - 1.5) * a * 0.8
const blob = (c: V3, a: number): V3 => [c[0] + soft(a), c[1] + soft(a), c[2] + soft(a)]
const lerp3 = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]

// picks from several samplers by weight
const parts = (list: [number, Pick][]): Pick => {
  const total = list.reduce((s, [w]) => s + w, 0)
  return () => {
    let x = Math.random() * total
    for (const [w, pick] of list) if ((x -= w) <= 0) return pick()
    return list[0][1]()
  }
}

// points along 2D polylines, with width w and depth d so they read as solid strokes
function strokes(lines: P2[][], w: number, d: number): Pick {
  const segs: [P2, P2, number][] = []
  let total = 0
  for (const l of lines) for (let i = 1; i < l.length; i++) {
    const len = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])
    segs.push([l[i - 1], l[i], len])
    total += len
  }
  return () => {
    let x = Math.random() * total, s = segs[0]
    for (s of segs) if ((x -= s[2]) <= 0) break
    const [p, q] = s, t = Math.random()
    return [p[0] + (q[0] - p[0]) * t + rnd(w), p[1] + (q[1] - p[1]) * t + rnd(w), rnd(d)]
  }
}

const inPoly = (x: number, y: number, poly: P2[]) => {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

// ── shapes, all roughly within -1..1 ──

// AK monogram: same outline as the nav logo (1024px artwork), extruded
function logo(): Pick {
  const fit = (pts: number[][]) => pts.map(([x, y]) => [(x - 511) / 400, -(y - 512) / 400])
  const aOuter = fit([[378, 185], [524, 474], [422, 578], [266, 578], [228, 660], [136, 660]])
  const aHole = fit([[379, 355], [308, 498], [449, 498]])
  const slash = fit([[808, 220], [200, 790], [200, 840], [277, 840]])
  const k = fit([[768, 318], [880, 318], [640, 574], [886, 822], [763, 822], [552, 610], [552, 822], [456, 822], [456, 645]])
  const d = 0.1
  const close = (p: P2[]) => [...p, p[0]]
  const edges = strokes([aOuter, aHole, slash, k].map(close), 0.008, d)
  const filled = (x: number, y: number) =>
    (inPoly(x, y, aOuter) && !inPoly(x, y, aHole)) || inPoly(x, y, slash) || inPoly(x, y, k)
  const face: Pick = () => {
    for (;;) {
      const x = rnd(0.95), y = rnd(0.85)
      if (filled(x, y)) return [x, y, Math.random() < 0.5 ? -d : d]
    }
  }
  return parts([[0.55, edges], [0.45, face]])
}

// </>
const brackets = () => strokes([
  [[-0.42, 0.42], [-0.92, 0], [-0.42, -0.42]],
  [[0.16, 0.62], [-0.16, -0.62]],
  [[0.42, 0.42], [0.92, 0], [0.42, -0.42]],
], 0.045, 0.1)

// a small graph of connected systems
function network(): Pick {
  const nodes: V3[] = Array.from({ length: 16 }, () => {
    const u = rnd(), th = Math.random() * TAU, s = Math.sqrt(1 - u * u), r = 0.45 + Math.random() * 0.5
    return [Math.cos(th) * s * r, u * r * 0.85, Math.sin(th) * s * r]
  })
  const dist = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
  const edges: [V3, V3][] = []
  // link every node to its two nearest neighbours
  nodes.forEach((p, i) => {
    const near = nodes.map((q, j) => [dist(p, q), j]).filter(([, j]) => j !== i).sort((x, y) => x[0] - y[0])
    for (const [, j] of near.slice(0, 2)) edges.push([p, nodes[j]])
  })
  return parts([
    [0.35, () => blob(nodes[(Math.random() * nodes.length) | 0], 0.05)],
    [0.65, () => { const [p, q] = edges[(Math.random() * edges.length) | 0]; return blob(lerp3(p, q, Math.random()), 0.01) }],
  ])
}

// graduation cap: diamond board, skull band, button and tassel
function cap(): Pick {
  const top = 0.34, s = 0.68
  // board point for (u, v) in -s..s: a square turned 45° so it reads as a diamond
  const board = (u: number, v: number): V3 => [(u - v) * Math.SQRT1_2, top, (u + v) * Math.SQRT1_2]
  const corners = [board(s, -s), board(s, s), board(-s, s), board(-s, -s)]
  const corner = corners[0]
  const ring = (y: number, jitter: number): V3 => {
    const th = Math.random() * TAU
    return [Math.cos(th) * 0.48, y + rnd(jitter), Math.sin(th) * 0.48]
  }
  return parts([
    [0.26, () => { const p = board(rnd(s), rnd(s)); p[1] += rnd(0.02); return p }],
    [0.16, () => { const i = (Math.random() * 4) | 0; return blob(lerp3(corners[i], corners[(i + 1) % 4], Math.random()), 0.012) }],
    [0.22, () => ring(-0.26 + Math.random() * 0.58, 0)],
    [0.08, () => ring(-0.26, 0.012)],
    [0.03, () => blob([0, top + 0.03, 0], 0.035)],
    [0.1, () => blob(lerp3([0, top + 0.03, 0], corner, Math.random()), 0.01)],
    [0.1, () => blob(lerp3(corner, [corner[0], -0.28, 0], Math.random()), 0.01)],
    [0.07, () => {
      const t = Math.random(), th = Math.random() * TAU
      return [corner[0] + Math.cos(th) * 0.07 * t, -0.28 - t * 0.2, Math.sin(th) * 0.07 * t]
    }],
  ])
}

// mentor hub: one bright centre linked out to many
function hub(): Pick {
  const golden = Math.PI * (3 - Math.sqrt(5))
  const sats: V3[] = Array.from({ length: 28 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 28, r = Math.sqrt(1 - y * y), th = golden * i
    return [Math.cos(th) * r * 0.95, y * 0.85, Math.sin(th) * r * 0.95]
  })
  const any = () => sats[(Math.random() * sats.length) | 0]
  return parts([
    [0.15, () => blob([0, 0, 0], 0.14)],
    [0.25, () => blob(any(), 0.035)],
    [0.45, () => blob(lerp3([0, 0, 0], any(), Math.pow(Math.random(), 0.8)), 0.008)],
    [0.15, () => { const p = any(); return blob([p[0] * 1.15, p[1] * 1.15, p[2] * 1.15], 0.2) }],
  ])
}

// flat shapes sway instead of spinning, so they're never seen mirrored from behind;
// tilt < 0 looks down onto a shape (the cap's board), > 0 looks up at it
const SHAPES: { make: () => Pick; flat: number; tilt: number }[] = [
  { make: logo, flat: 1, tilt: 0.05 },
  { make: brackets, flat: 1, tilt: 0.05 },
  { make: network, flat: 0, tilt: 0.3 },
  { make: cap, flat: 0, tilt: -0.5 },
  { make: hub, flat: 0, tilt: 0.25 },
]

export function startScene(canvas: HTMLCanvasElement, anchorSelectors: string[]) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' })
  if (!gl) return

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)

  const upload = (arr: Float32Array) => {
    const buf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW)
    return buf
  }
  const buffers = SHAPES.map(({ make }) => {
    const pick = make(), arr = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) arr.set(pick(), i * 3)
    return upload(arr)
  })
  const rnds = new Float32Array(N)
  for (let i = 0; i < N; i++) rnds[i] = Math.random()
  const rBuf = upload(rnds)

  const locA = gl.getAttribLocation(prog, 'a'), locB = gl.getAttribLocation(prog, 'b'), locR = gl.getAttribLocation(prog, 'r')
  const attach = (loc: number, buf: WebGLBuffer, size: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
  }
  attach(locR, rBuf, 1)
  let bound = -1 // which pair of shapes is attached to a/b

  const u = (n: string) => gl.getUniformLocation(prog, n)
  const U = {
    k: u('uK'), t: u('uT'), aspect: u('uAspect'), scale: u('uScale'), dpr: u('uDpr'),
    off: u('uOff'), rot: u('uRot'), dim: u('uDim'), c1: u('uC1'), c2: u('uC2'),
  }

  gl.enable(gl.BLEND)
  gl.clearColor(0, 0, 0, 0)

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, dpr = 1
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.75)
    w = innerWidth
    h = innerHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
  }
  resize()
  addEventListener('resize', resize)

  const ptr = { x: 0, y: 0 }, rot = { x: 0, y: 0.1 }
  addEventListener('pointermove', (e) => {
    ptr.x = (e.clientX / w - 0.5) * 0.8
    ptr.y = (e.clientY / h - 0.5) * 0.5
  }, { passive: true })

  // shape i holds through its section, then morphs over the last 35% before the next one
  const anchors = anchorSelectors.map((s) => document.querySelector(s)).filter((el): el is Element => !!el)
  const scrollTarget = () => {
    const y = scrollY + h * 0.6
    const stops = [0, ...anchors.map((el) => el.getBoundingClientRect().top + scrollY)]
    let i = 0
    while (i < stops.length - 1 && y >= stops[i + 1]) i++
    if (i === stops.length - 1) return i
    const f = (y - stops[i]) / (stops[i + 1] - stops[i])
    return i + Math.min(1, Math.max(0, (f - 0.65) / 0.35))
  }

  let morph = 0, spin = 0, running = true, last = performance.now()
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden
    last = performance.now()
    if (running) requestAnimationFrame(frame)
  })

  const t0 = performance.now()
  function frame(now: number) {
    if (!running) return
    const t = reduce ? 0 : (now - t0) / 1000
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now

    const target = Math.min(scrollTarget(), SHAPES.length - 1)
    morph = reduce ? target : morph + (target - morph) * 0.06
    const seg = Math.min(Math.floor(morph), SHAPES.length - 2), k = morph - seg
    if (seg !== bound) {
      attach(locA, buffers[seg], 3)
      attach(locB, buffers[seg + 1], 3)
      bound = seg
    }

    const between = (key: 'flat' | 'tilt') => SHAPES[seg][key] + (SHAPES[seg + 1][key] - SHAPES[seg][key]) * Math.min(1, k)
    const flat = between('flat')
    if (!reduce) {
      spin += dt * 0.15 * (1 - flat)
      spin += (Math.round(spin / TAU) * TAU - spin) * 0.04 * flat // face front again
    }
    const ease = reduce ? 1 : 0.05
    rot.x += (ptr.x + spin + Math.sin(t * 0.6) * 0.35 * flat - rot.x) * ease
    rot.y += (ptr.y + between('tilt') - rot.y) * ease

    const wide = w >= 1024
    const heroP = Math.min(1, scrollY / h)
    const light = document.documentElement.dataset.theme === 'light'
    const th = light ? THEMES.light : THEMES.dark

    gl!.clear(gl!.COLOR_BUFFER_BIT)
    gl!.blendFunc(gl!.ONE, light ? gl!.ONE_MINUS_SRC_ALPHA : gl!.ONE)
    gl!.uniform3fv(U.c1, th.c1)
    gl!.uniform3fv(U.c2, th.c2)
    gl!.uniform1f(U.k, k)
    gl!.uniform1f(U.t, t)
    gl!.uniform1f(U.aspect, w / h)
    gl!.uniform1f(U.scale, wide ? 1 : Math.min(1, (w / h) * 1.25))
    gl!.uniform1f(U.dpr, dpr)
    gl!.uniform1f(U.off, wide ? 0.42 * (1 - heroP * 0.4) : 0)
    gl!.uniform2f(U.rot, rot.x, rot.y)
    // on narrow screens the shape sits behind the text, so keep it quieter
    gl!.uniform1f(U.dim, th.dim * (wide ? 1 : 0.5) * (1 - heroP * 0.55))
    gl!.drawArrays(gl!.POINTS, 0, N)
    if (!reduce) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  if (reduce) {
    addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true })
    addEventListener('themechange', () => requestAnimationFrame(frame))
  }
}
