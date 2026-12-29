import {
  AmbientLight, Box3, DirectionalLight, MathUtils, PCFShadowMap, PerspectiveCamera, Scene, SRGBColorSpace,
  Vector3, WebGLRenderer,
} from 'three'
import { beanConfig } from './config'
import { createBean, type Look } from './createBean'

// Draws Bean in `host`, his head following the cursor anywhere on the page. On a phone he looks
// toward the last tap.
export function setupBeanScene(host: HTMLElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true') // the host describes him
  host.appendChild(canvas)

  const scene = new Scene()
  const { model, update, dispose: disposeModel } = createBean()
  scene.add(model)
  scene.add(new AmbientLight(0xffffff, 1.9))
  const key = new DirectionalLight(0xffffff, 2.2)
  key.position.set(3, 10, 8)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 7, bottom: -7, near: 0.1, far: 30 })
  key.shadow.normalBias = 0.025
  key.shadow.radius = 3
  scene.add(key)

  // The same view as the picture that stands in while this loads (public/images/bean-3d.webp).
  const camera = new PerspectiveCamera(26, 1, 0.1, 100)
  const center = new Box3().setFromObject(model).getCenter(new Vector3())
  const facing = MathUtils.degToRad(beanConfig.viewAngle)
  camera.position.set(center.x + Math.cos(facing) * 9.3, center.y + 1.7, center.z + Math.sin(facing) * 9.3)
  camera.lookAt(center.x, center.y - 0.02, center.z)

  // The cursor's last spot on screen, or nothing once it leaves the page.
  let cursor: { x: number; y: number } | undefined
  const look: Look = { yaw: facing, pitch: 0 }
  const maxYaw = MathUtils.degToRad(beanConfig.look.yaw), maxPitch = MathUtils.degToRad(beanConfig.look.pitch)
  // Worked out every frame, since scrolling moves Bean under a cursor that's holding still. The
  // 260 and 420 are how far in front of the screen, in pixels, he imagines the cursor to be.
  function aim() {
    let right = 0, up = 0
    if (cursor) {
      const box = host.getBoundingClientRect()
      right = Math.atan2(cursor.x - (box.left + box.width * 0.63), 260)
      up = Math.atan2(box.top + box.height * 0.36 - cursor.y, 420)
    }
    look.yaw = facing - MathUtils.clamp(right, -maxYaw, maxYaw)
    look.pitch = MathUtils.clamp(up, -maxPitch, maxPitch)
  }
  function onPointer(event: PointerEvent) { cursor = { x: event.clientX, y: event.clientY } }
  // Lifting a finger counts as leaving too, but he keeps looking where it was.
  function onLeave(event: PointerEvent) { if (event.pointerType !== 'touch') cursor = undefined }
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('pointerdown', onPointer, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0, last = 0, elapsed = 0, onScreen = false
  function draw(delta: number) {
    elapsed += delta
    aim()
    update(elapsed, delta, look, motion.matches)
    renderer.render(scene, camera)
  }
  function tick(now: number) {
    draw(Math.min((now - last) / 1000, 0.05))
    last = now
    frame = requestAnimationFrame(tick)
  }
  // Runs only while he's on screen and the tab is showing.
  function wake() {
    cancelAnimationFrame(frame)
    if (!onScreen || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function resize() {
    const width = host.clientWidth, height = host.clientHeight
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    draw(0) // resizing clears the canvas
  }
  resize()
  const resizing = new ResizeObserver(resize)
  resizing.observe(host)
  const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; wake() })
  visibility.observe(host)
  document.addEventListener('visibilitychange', wake)

  return {
    dispose() {
      cancelAnimationFrame(frame)
      resizing.disconnect()
      visibility.disconnect()
      document.removeEventListener('visibilitychange', wake)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      disposeModel()
      key.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
