import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/** 生成径向光晕贴图（航线流光 / 发光粒子） */
function createGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(230, 255, 255, 1)')
  gradient.addColorStop(0.22, 'rgba(90, 240, 255, 0.85)')
  gradient.addColorStop(0.55, 'rgba(40, 180, 230, 0.28)')
  gradient.addColorStop(1, 'rgba(20, 120, 180, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/** 确定性伪随机，保证园林场景每次构建一致 */
function createRandom(seed) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

/**
 * 构建 Three.js 园林数字孪生场景，返回清理函数
 */
function initScene(host, anchorsRef, tagElsRef) {
  const width = host.clientWidth || 900
  const height = host.clientHeight || 560

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#03101c')
  scene.fog = new THREE.Fog('#03101c', 150, 400)

  const camera = new THREE.PerspectiveCamera(40, width / height, 1, 1500)
  camera.position.set(82, 74, 108)

  const controls = new OrbitControls(camera, renderer.domElement)
  controls.target.set(0, 3, 0)
  controls.enableDamping = true
  controls.dampingFactor = 0.06
  controls.enablePan = false
  controls.enableZoom = true
  controls.minDistance = 80
  controls.maxDistance = 280
  controls.minPolarAngle = 0.28
  controls.maxPolarAngle = Math.PI * 0.46
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.16
  controls.update()

  /* 宽屏时适当拉近相机，保持场景在画面中的占比 */
  const frameCamera = () => {
    const factor = Math.min(1.06, Math.max(0.8, Math.pow(1.9 / camera.aspect, 0.42)))
    const direction = camera.position.clone().sub(controls.target).normalize()
    camera.position.copy(controls.target).addScaledVector(direction, 124 * factor)
    controls.update()
  }
  frameCamera()

  /* 环境反射 */
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.45
  pmrem.dispose()

  /* 灯光 */
  scene.add(new THREE.HemisphereLight(0x8fe4ff, 0x081521, 0.48))
  const keyLight = new THREE.DirectionalLight(0xd8f4ff, 1.1)
  keyLight.position.set(60, 110, 70)
  scene.add(keyLight)
  const cyanLight = new THREE.PointLight(0x38dcff, 900, 260, 2)
  cyanLight.position.set(-50, 35, -30)
  scene.add(cyanLight)
  const greenLight = new THREE.PointLight(0x35e0a1, 620, 240, 2)
  greenLight.position.set(45, 28, 40)
  scene.add(greenLight)
  const amberLight = new THREE.PointLight(0xffb84d, 360, 200, 2)
  amberLight.position.set(30, 20, -55)
  scene.add(amberLight)

  /* 星尘粒子 */
  const rnd = createRandom(20260910)
  const starCount = 420
  const starPositions = new Float32Array(starCount * 3)
  for (let i = 0; i < starCount; i += 1) {
    starPositions[i * 3] = (rnd() - 0.5) * 380
    starPositions[i * 3 + 1] = rnd() * 95 + 6
    starPositions[i * 3 + 2] = (rnd() - 0.5) * 300
  }
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: 0x5fd8ff,
      size: 1.8,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  )
  scene.add(stars)

  /* 外围数字网格 */
  const grid = new THREE.GridHelper(380, 76, 0x1f7f96, 0x114b5e)
  grid.position.set(0, -2.9, 0)
  grid.material.transparent = true
  grid.material.opacity = 0.16
  grid.material.depthWrite = false
  scene.add(grid)

  /* 园林岛底座 */
  const island = new THREE.Mesh(
    new THREE.CylinderGeometry(56, 58, 3, 64),
    new THREE.MeshStandardMaterial({
      color: 0x061a24,
      metalness: 0.55,
      roughness: 0.42,
      emissive: 0x04202c,
      emissiveIntensity: 0.8,
    }),
  )
  island.position.y = -1.5
  scene.add(island)

  const edgeRing = new THREE.Mesh(
    new THREE.TorusGeometry(56.4, 0.28, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0x3ee6ff, transparent: true, opacity: 0.55 }),
  )
  edgeRing.rotation.x = Math.PI / 2
  edgeRing.position.y = 0.1
  scene.add(edgeRing)

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(29.6, 29.85, 96),
    new THREE.MeshBasicMaterial({
      color: 0x3ee6ff,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    }),
  )
  innerRing.rotation.x = -Math.PI / 2
  innerRing.position.y = 0.07
  scene.add(innerRing)

  /* 生态水景 */
  const makePond = (x, z, radius) => {
    const pond = new THREE.Group()
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 56),
      new THREE.MeshStandardMaterial({
        color: 0x0a4a63,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0x0c7ea8,
        emissiveIntensity: 0.7,
        transparent: true,
        opacity: 0.95,
      }),
    )
    water.rotation.x = -Math.PI / 2
    water.position.y = 0.14
    pond.add(water)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.18, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x5fe6ff, transparent: true, opacity: 0.55 }),
    )
    ring.rotation.x = Math.PI / 2
    ring.position.y = 0.16
    pond.add(ring)

    const ripple = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.52, radius * 0.52 + 0.14, 64),
      new THREE.MeshBasicMaterial({
        color: 0x7ff2ff,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      }),
    )
    ripple.rotation.x = -Math.PI / 2
    ripple.position.y = 0.18
    pond.add(ripple)

    pond.position.set(x, 0, z)
    scene.add(pond)
  }
  makePond(22, -12, 14)
  makePond(-20, 18, 8)

  /* 跨水景观桥 */
  const bridge = new THREE.Group()
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(30, 0.5, 3.2),
    new THREE.MeshStandardMaterial({
      color: 0x0c2a3a,
      metalness: 0.7,
      roughness: 0.3,
      emissive: 0x0f5f78,
      emissiveIntensity: 0.7,
    }),
  )
  deck.position.y = 1.2
  bridge.add(deck)
  ;[-1.65, 1.65].forEach((offset) => {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(30, 0.18, 0.22),
      new THREE.MeshBasicMaterial({ color: 0x3ee6ff, transparent: true, opacity: 0.62 }),
    )
    rail.position.set(0, 1.85, offset)
    bridge.add(rail)
  })
  bridge.position.set(22, 0, -12)
  scene.add(bridge)

  /* 园区主路（发光管带）与流光 */
  const glowTexture = createGlowTexture()
  const sprites = []
  const pathDefs = [
    {
      closed: true,
      pts: [-28, 16, -8, 24, 14, 21, 30, 10, 36, -8, 26, -27, 4, -34, -20, -27, -37, -7],
    },
    { closed: false, pts: [-2, -20, -3, -4, 1, 8, 8, 16] },
    { closed: false, pts: [2, -22, 4, -16, 7, -12, 0, 0] },
  ]
  pathDefs.forEach((def, routeIndex) => {
    const points = []
    for (let i = 0; i < def.pts.length; i += 2) {
      points.push(new THREE.Vector3(def.pts[i], 0.35, def.pts[i + 1]))
    }
    const cleaned = points.filter((p, i) => i === 0 || p.distanceTo(points[i - 1]) > 0.01)
    const curve = new THREE.CatmullRomCurve3(cleaned, def.closed, 'catmullrom', 0.35)
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 120, 0.52, 6, def.closed),
      new THREE.MeshBasicMaterial({
        color: 0x2aa9c4,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )
    scene.add(tube)

    const dotsPerRoute = 3
    for (let i = 0; i < dotsPerRoute; i += 1) {
      const material = new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0x8df4ff,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.95,
      })
      const sprite = new THREE.Sprite(material)
      sprite.scale.set(6.5, 6.5, 1)
      sprite.userData = { curve, offset: i / dotsPerRoute + routeIndex * 0.17, closed: def.closed }
      scene.add(sprite)
      sprites.push(sprite)
    }
  })

  /* 中心花坛 · 主题亭阁 */
  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(8.5, 64),
    new THREE.MeshStandardMaterial({
      color: 0x0b2634,
      metalness: 0.6,
      roughness: 0.35,
      emissive: 0x0b4a5c,
      emissiveIntensity: 0.6,
    }),
  )
  plaza.rotation.x = -Math.PI / 2
  plaza.position.set(0, 0.06, 3)
  scene.add(plaza)

  const plazaRing = new THREE.Mesh(
    new THREE.TorusGeometry(8.5, 0.14, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0x3ee6ff, transparent: true, opacity: 0.58 }),
  )
  plazaRing.rotation.x = Math.PI / 2
  plazaRing.position.set(0, 0.12, 3)
  scene.add(plazaRing)

  const pavilion = new THREE.Group()
  const pillarMaterial = new THREE.MeshStandardMaterial({
    color: 0x14384a,
    metalness: 0.7,
    roughness: 0.3,
    emissive: 0x0c4a5e,
    emissiveIntensity: 0.6,
  })
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 5, 8), pillarMaterial)
    pillar.position.set(Math.cos(angle) * 4.2, 2.6, Math.sin(angle) * 4.2)
    pavilion.add(pillar)
  }
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(5.6, 2.2, 6),
    new THREE.MeshStandardMaterial({
      color: 0x0c2a3a,
      metalness: 0.65,
      roughness: 0.3,
      emissive: 0x0f5f78,
      emissiveIntensity: 0.85,
    }),
  )
  roof.position.y = 6.2
  pavilion.add(roof)

  const roofRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.9, 0.16, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x3ee6ff, transparent: true, opacity: 0.8 }),
  )
  roofRing.rotation.x = Math.PI / 2
  roofRing.position.y = 5.16
  pavilion.add(roofRing)

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.95, 1),
    new THREE.MeshBasicMaterial({ color: 0x66ffe0, transparent: true, opacity: 0.95 }),
  )
  core.position.y = 3.2
  pavilion.add(core)
  pavilion.position.set(0, 0, 3)
  scene.add(pavilion)

  /* 低多边形树木 */
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 2.4, 6)
  const coneGeo = new THREE.ConeGeometry(1.6, 4.4, 7)
  const roundGeo = new THREE.IcosahedronGeometry(1.8, 1)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x263b35, roughness: 0.9 })
  const leafMats = [
    new THREE.MeshStandardMaterial({
      color: 0x1a8f6b,
      emissive: 0x0a5c46,
      emissiveIntensity: 0.8,
      roughness: 0.55,
    }),
    new THREE.MeshStandardMaterial({
      color: 0x23b98c,
      emissive: 0x0d7a5c,
      emissiveIntensity: 0.9,
      roughness: 0.5,
    }),
    new THREE.MeshStandardMaterial({
      color: 0x2b8fd4,
      emissive: 0x0d5f8a,
      emissiveIntensity: 0.75,
      roughness: 0.5,
    }),
  ]
  const exclusionZones = [
    { x: 22, z: -12, r: 15.5 },
    { x: -20, z: 18, r: 9.5 },
    { x: 0, z: 3, r: 9.5 },
    { x: 42, z: 26, r: 8.5 },
    { x: -40, z: -26, r: 8 },
    { x: -38, z: 24, r: 7.5 },
  ]
  let placed = 0
  let attempts = 0
  while (placed < 58 && attempts < 800) {
    attempts += 1
    const radius = Math.sqrt(rnd()) * 48
    const theta = rnd() * Math.PI * 2
    const x = Math.cos(theta) * radius
    const z = Math.sin(theta) * radius
    const blocked = exclusionZones.some((zone) => Math.hypot(x - zone.x, z - zone.z) < zone.r)
    if (blocked) continue

    const scale = 0.8 + rnd() * 0.65
    const tree = new THREE.Group()
    const trunk = new THREE.Mesh(trunkGeo, trunkMat)
    trunk.position.y = 1.2
    tree.add(trunk)

    const isConifer = rnd() > 0.68
    const leaf = new THREE.Mesh(
      isConifer ? coneGeo : roundGeo,
      leafMats[Math.floor(rnd() * leafMats.length)],
    )
    leaf.position.y = isConifer ? 4.6 : 3.8
    leaf.rotation.y = rnd() * Math.PI
    tree.add(leaf)

    tree.position.set(x, 0, z)
    tree.scale.setScalar(scale)
    tree.rotation.y = rnd() * Math.PI * 2
    scene.add(tree)
    placed += 1
  }

  /* 管理房建筑 */
  const makeBuilding = (x, z, w, h, d) => {
    const group = new THREE.Group()
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({
        color: 0x0a2536,
        metalness: 0.65,
        roughness: 0.32,
        emissive: 0x063040,
        emissiveIntensity: 0.7,
      }),
    )
    body.position.y = h / 2
    group.add(body)

    const roofTrim = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.6, 0.3, d + 0.6),
      new THREE.MeshBasicMaterial({ color: 0x3ee6ff, transparent: true, opacity: 0.5 }),
    )
    roofTrim.position.y = h + 0.15
    group.add(roofTrim)

    const windowBand = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.72, 0.32, 0.16),
      new THREE.MeshBasicMaterial({ color: 0x8df4ff, transparent: true, opacity: 0.75 }),
    )
    windowBand.position.set(0, h * 0.62, d / 2 + 0.09)
    group.add(windowBand)

    group.position.set(x, 0, z)
    scene.add(group)
  }
  makeBuilding(42, 26, 12, 5, 8)
  makeBuilding(-40, -26, 10, 4.5, 8)
  makeBuilding(-38, 24, 9, 4, 7)

  /* 后期处理：泛光 */
  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.5, 0.6, 0.58)
  composer.addPass(bloomPass)
  composer.addPass(new OutputPass())

  const clock = new THREE.Clock()
  const projected = new THREE.Vector3()
  let frameId = 0

  const animate = () => {
    frameId = requestAnimationFrame(animate)
    const elapsed = clock.getElapsedTime()

    sprites.forEach((sprite) => {
      const { curve, offset, closed } = sprite.userData
      const t = (elapsed * 0.06 + offset) % 1
      sprite.position.copy(curve.getPointAt(closed ? t : 0.5 - Math.abs(t - 0.5)))
      sprite.position.y += 0.95
      const pulse = 5.2 + Math.sin(elapsed * 3 + offset * 9) * 1.4
      sprite.scale.set(pulse, pulse, 1)
    })

    edgeRing.material.opacity = 0.45 + Math.sin(elapsed * 1.4) * 0.12
    core.rotation.y = elapsed * 0.6

    controls.update()
    composer.render()

    /* 3D 标注投影到屏幕 */
    const w = host.clientWidth
    const h = host.clientHeight
    const anchors = anchorsRef.current || []
    anchors.forEach((tag) => {
      const el = tagElsRef.current.get(tag.id)
      if (!el) return
      projected.set(tag.pos[0], tag.pos[1], tag.pos[2]).project(camera)
      const x = (projected.x * 0.5 + 0.5) * w
      const y = (-projected.y * 0.5 + 0.5) * h
      const visible =
        projected.z < 1 &&
        projected.x > -1 &&
        projected.x < 1 &&
        projected.y > -1 &&
        projected.y < 1
      el.style.transform = `translate(${x}px, ${y}px)`
      el.style.opacity = visible ? '1' : '0'
    })
  }
  animate()

  const observer = new ResizeObserver(() => {
    const w = host.clientWidth
    const h = host.clientHeight
    if (!w || !h) return
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
    composer.setSize(w, h)
    bloomPass.setSize(w, h)
    frameCamera()
  })
  observer.observe(host)

  return () => {
    cancelAnimationFrame(frameId)
    observer.disconnect()
    controls.dispose()
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose()
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((mat) => {
          if (mat.map) mat.map.dispose()
          mat.dispose()
        })
      }
    })
    glowTexture.dispose()
    composer.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}

/** WebGL 不可用时的 2D 沙盘降级视图 */
function SceneFallback({ tags }) {
  const trees = [
    [352, 300],
    [388, 338],
    [436, 256],
    [560, 232],
    [604, 258],
    [648, 214],
    [756, 244],
    [780, 336],
    [744, 422],
    [622, 434],
    [522, 446],
    [402, 414],
    [330, 382],
    [296, 334],
    [682, 452],
    [458, 304],
    [542, 392],
    [724, 382],
    [420, 362],
    [620, 342],
  ]

  return (
    <div className="scene-wrap scene-fallback">
      <svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="fbGlow" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="rgba(34,140,175,0.35)" />
            <stop offset="100%" stopColor="rgba(4,14,24,0)" />
          </radialGradient>
          <linearGradient id="fbIsland" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b2a3b" />
            <stop offset="100%" stopColor="#051726" />
          </linearGradient>
          <linearGradient id="fbWater" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f6f8f" />
            <stop offset="100%" stopColor="#083446" />
          </linearGradient>
        </defs>

        <rect width="1000" height="560" fill="url(#fbGlow)" />
        <g stroke="rgba(62,230,255,0.1)" strokeWidth="1">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 45} x2="1000" y2={i * 45} />
          ))}
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 48} y1="0" x2={i * 48} y2="560" />
          ))}
        </g>

        {/* 园林岛 */}
        <ellipse
          cx="500"
          cy="330"
          rx="330"
          ry="165"
          fill="url(#fbIsland)"
          stroke="rgba(62,230,255,0.55)"
          strokeWidth="2"
        />
        <ellipse
          className="fb-orbit"
          cx="500"
          cy="330"
          rx="290"
          ry="140"
          fill="none"
          stroke="rgba(62,230,255,0.28)"
          strokeWidth="1.4"
          strokeDasharray="6 12"
        />

        {/* 水景 */}
        <ellipse cx="702" cy="300" rx="95" ry="52" fill="url(#fbWater)" stroke="#5fe6ff" strokeWidth="1.5" />
        <ellipse cx="702" cy="300" rx="56" ry="30" fill="none" stroke="rgba(127,242,255,0.4)" strokeWidth="1" />
        <ellipse cx="362" cy="364" rx="50" ry="27" fill="url(#fbWater)" stroke="#5fe6ff" strokeWidth="1.2" />

        {/* 跨水景观桥 */}
        <rect x="606" y="295" width="192" height="13" rx="6" fill="#0d3144" stroke="#3ee6ff" strokeWidth="1.2" />
        <line x1="606" y1="289" x2="798" y2="289" stroke="rgba(62,230,255,0.7)" strokeWidth="2" />

        {/* 园区主路 */}
        <path
          d="M330 426 C420 466 620 458 758 382 C838 334 822 244 700 200 C560 152 382 186 302 258 C242 312 258 388 330 426 Z"
          fill="none"
          stroke="rgba(42,169,196,0.5)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M480 408 C474 360 478 316 502 286"
          fill="none"
          stroke="rgba(42,169,196,0.5)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* 中心花坛亭阁 */}
        <circle cx="502" cy="290" r="58" fill="rgba(11,38,52,0.9)" stroke="rgba(62,230,255,0.55)" strokeWidth="1.6" />
        <polygon
          points="502,226 556,256 542,308 462,308 448,256"
          fill="#0c2a3a"
          stroke="#3ee6ff"
          strokeWidth="1.6"
        />
        <circle className="fb-core" cx="502" cy="276" r="12" fill="#66ffe0" />
        <line x1="470" y1="308" x2="470" y2="350" stroke="rgba(62,230,255,0.5)" strokeWidth="3" />
        <line x1="534" y1="308" x2="534" y2="350" stroke="rgba(62,230,255,0.5)" strokeWidth="3" />

        {/* 树木 */}
        {trees.map(([x, y], index) => (
          <g key={`tree-${index}`}>
            <rect x={x - 2} y={y + 4} width="4" height="13" fill="#263b35" />
            <circle cx={x} cy={y - 3} r="13" fill={index % 3 === 0 ? '#1a8f6b' : index % 3 === 1 ? '#23b98c' : '#2b8fd4'} opacity="0.88" />
            <circle cx={x} cy={y - 3} r="13" fill="none" stroke="rgba(127,242,255,0.35)" strokeWidth="1" />
          </g>
        ))}

        {/* 管理房 */}
        {[
          [756, 246],
          [290, 220],
          [280, 344],
        ].map(([x, y], index) => (
          <g key={`building-${index}`}>
            <rect x={x - 26} y={y - 14} width="52" height="30" rx="2" fill="#0a2536" stroke="rgba(62,230,255,0.5)" strokeWidth="1.4" />
            <line x1={x - 22} y1={y - 17} x2={x + 22} y2={y - 17} stroke="rgba(62,230,255,0.8)" strokeWidth="2" />
            <rect x={x - 16} y={y - 4} width="32" height="4" fill="rgba(141,244,255,0.75)" />
          </g>
        ))}

        {/* 流光粒子 */}
        <g fill="#8df4ff">
          {[
            [360, 420],
            [520, 452],
            [700, 396],
            [800, 310],
            [712, 208],
            [540, 180],
            [384, 206],
            [292, 296],
            [480, 330],
            [668, 322],
          ].map(([x, y], index) => (
            <circle key={`dot-${index}`} className="fb-dot" cx={x} cy={y} r="3.2" opacity="0.9" />
          ))}
        </g>
      </svg>

      <div className="tags">
        {tags.map((tag) => (
          <div
            key={tag.id}
            className="tag"
            style={{
              left: `${50 + tag.pos[0] * 0.6}%`,
              top: `${58 + tag.pos[2] * 0.5 - tag.pos[1] * 1.1}%`,
              opacity: 1,
              transform: 'translate(0, -50%)',
            }}
          >
            <span className="beacon" />
            <div className="tag-text">
              <b>{tag.name}</b>
              <i>{tag.value}</i>
            </div>
          </div>
        ))}
      </div>

      <div className="hud-frame">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <div className="hud-left">
          <span className="pulse" /> 2D 沙盘预览
        </div>
        <div className="hud-right">DIGITAL TWIN · FALLBACK</div>
      </div>
    </div>
  )
}

export default function SceneViewer({ tags }) {
  const hostRef = useRef(null)
  const anchorsRef = useRef(tags)
  const tagElsRef = useRef(new Map())
  const [webglFailed, setWebglFailed] = useState(false)
  anchorsRef.current = tags

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let cleanup = null
    try {
      cleanup = initScene(host, anchorsRef, tagElsRef)
    } catch (error) {
      console.warn('数字孪生场景 WebGL 初始化失败，切换 2D 沙盘预览：', error)
      setWebglFailed(true)
    }
    return () => {
      if (cleanup) cleanup()
    }
  }, [])

  if (webglFailed) {
    return <SceneFallback tags={tags} />
  }

  return (
    <div className="scene-wrap">
      <div ref={hostRef} className="scene-host" />

      {/* 3D 空间标注 */}
      <div className="tags">
        {tags.map((tag) => (
          <div
            key={tag.id}
            className="tag"
            ref={(el) => {
              if (el) tagElsRef.current.set(tag.id, el)
              else tagElsRef.current.delete(tag.id)
            }}
          >
            <span className="beacon" />
            <div className="tag-text">
              <b>{tag.name}</b>
              <i>{tag.value}</i>
            </div>
          </div>
        ))}
      </div>

      {/* HUD 装饰 */}
      <div className="hud-frame">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <div className="hud-left">
          <span className="pulse" /> REALTIME DIGITAL TWIN
        </div>
        <div className="hud-right">WEBGL · THREE.JS</div>
      </div>
    </div>
  )
}
