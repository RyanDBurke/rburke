import {
  BackSide, Box3, type BufferGeometry, Group, MathUtils, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Vector3,
} from 'three'
import { buildBody, buildEar, buildHead, buildTail } from './buildBean'
import { beanConfig, type BeanConfig } from './config'
import { voxelGeometry, type Voxels } from './voxels'

// Where Bean looks, in radians: `yaw` 0 is straight ahead and turns toward his near side, and a
// positive `pitch` tips his head up.
export type Look = { yaw: number; pitch: number }

export function createBean(config: BeanConfig = beanConfig) {
  const geometries: BufferGeometry[] = []
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, flatShading: true })
  const outline = new MeshBasicMaterial({ color: config.palette['#'], side: BackSide })
  // Push the hull's depth (not its screen position) away from the camera, so it only shows at
  // real silhouettes and where parts overlap, not along every voxel stair-step.
  outline.onBeforeCompile = shader => {
    shader.uniforms.outlinePush = { value: config.scale * config.outlineDepth }
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'uniform float outlinePush;\nvoid main() {')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 pushed = projectionMatrix * vec4(mvPosition.xyz + normalize(mvPosition.xyz) * outlinePush, 1.0);
        gl_Position.z = pushed.z / pushed.w * gl_Position.w;`)
  }

  // Each part is one colored mesh plus a one-voxel-larger inverted hull that draws its outline.
  function part(name: string, voxels: Voxels) {
    const group = new Group(); group.name = name
    const surface = voxelGeometry(voxels, config.palette, config.ambientOcclusion)
    const hull = voxelGeometry(voxels.dilate('#'), config.palette, null)
    geometries.push(surface, hull)
    const mesh = new Mesh(surface, material); mesh.name = `${name}Surface`
    mesh.castShadow = true; mesh.receiveShadow = true
    const edge = new Mesh(hull, outline); edge.name = `${name}Outline`
        group.add(mesh, edge)
    return group
  }

  const dog = new Group(); dog.name = 'BeanVoxelBulldog'
  const body = part('Body', buildBody(config))
  // The head turns around a post through his neck (`head`) and nods around a point inside his skull
  // (`nod`), so looking up or down doesn't swing it off his shoulders.
  const head = new Group(); head.name = 'Head'
  const nod = new Group(); nod.name = 'Nod'
  const skull = part('Skull', buildHead(config))
  nod.position.y = config.head.bottom + 3
  skull.position.y = -nod.position.y
  nod.add(skull)
  head.add(nod)
  const tail = part('Tail', buildTail())
  const earVoxels = buildEar(config), e = config.ears
  for (const side of [-1, 1]) {
    const ear = part(side > 0 ? 'NearEar' : 'FarEar', earVoxels)
    ear.position.set(e.x, config.head.top, side * e.spacing)
    ear.rotation.set(side * MathUtils.degToRad(e.tilt), -side * MathUtils.degToRad(e.flare), 0, 'YXZ')
    skull.add(ear)
  }
  head.position.set(config.head.pivotX, 0, 0)
  tail.position.set(2, 22, 0)
  const yaw = MathUtils.degToRad(config.head.yaw)
  head.rotation.y = -yaw
  dog.add(body, head, tail)

  // Center the dog over the origin with its outlined paws resting on y = 0.
  const bounds = new Box3().setFromObject(body)
  const center = bounds.getCenter(new Vector3())
  dog.position.set(-center.x, -bounds.min.y, -center.z)
  const model = new Group(); model.name = 'Bean'
  model.scale.setScalar(config.scale)
  model.add(dog)

  let headYaw = yaw, headPitch = 0
  function update(elapsed: number, delta: number, look: Look, reducedMotion: boolean) {
    const a = config.animation
    headYaw = reducedMotion ? look.yaw : MathUtils.damp(headYaw, look.yaw, 9, delta)
    headPitch = reducedMotion ? look.pitch : MathUtils.damp(headPitch, look.pitch, 9, delta)
    head.rotation.y = -headYaw
    nod.rotation.z = headPitch
    if (reducedMotion) return
    const breath = Math.sin(elapsed * 2.1)
    body.scale.set(1, 1 + breath * a.breathing * 0.5, 1 + breath * a.breathing)
    head.position.y = breath * a.breathing * 18
    tail.rotation.y = Math.sin(elapsed * a.tailSpeed) * a.tailWag
  }

  return {
    model,
    update,
    dispose() { geometries.forEach(g => g.dispose()); material.dispose(); outline.dispose() },
  }
}
