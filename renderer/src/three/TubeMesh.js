import * as THREE from 'three'

export default class TubeMesh {
  constructor(descriptor) {
    this.descriptor = descriptor
    this.group = new THREE.Group()
    this.mesh = this._createMesh(descriptor)
    this.highlight = this._createHighlightMesh(descriptor)
    this.group.add(this.mesh)
    this.group.add(this.highlight)
  }

  _createMesh(desc) {
    const width = desc.width
    const height = desc.height
    const t = Math.min(desc.thickness, Math.min(width, height)/2 - 0.001)
    const shape = new THREE.Shape()
    // outer rectangle (origin bottom-left)
    shape.moveTo(-width/2, -height/2)
    shape.lineTo(width/2, -height/2)
    shape.lineTo(width/2, height/2)
    shape.lineTo(-width/2, height/2)

    const hole = new THREE.Path()
    hole.moveTo(-width/2 + t, -height/2 + t)
    hole.lineTo(width/2 - t, -height/2 + t)
    hole.lineTo(width/2 - t, height/2 - t)
    hole.lineTo(-width/2 + t, height/2 - t)
    shape.holes.push(hole)

    const extrudeSettings = { depth: desc.length, bevelEnabled: false }
    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings)
    // center geometry in z
    geom.translate(0, 0, -desc.length/2)
    geom.computeVertexNormals()
    const mat = new THREE.MeshStandardMaterial({ color: 0x8fb1ff, metalness: 0.3, roughness:0.6 })
    const mesh = new THREE.Mesh(geom, mat)
    return mesh
  }

  _createHighlightMesh(desc) {
    const geo = new THREE.BoxGeometry(1,1,1)
    const mat = new THREE.MeshBasicMaterial({ color: 0xffa500, transparent:true, opacity:0.5 })
    const m = new THREE.Mesh(geo, mat)
    m.visible = false
    return m
  }

  setHighlight(flag) {
    this.highlight.visible = flag
    if (flag) {
      // approximate highlight to bounding box
      const box = new THREE.Box3().setFromObject(this.mesh)
      const size = box.getSize(new THREE.Vector3())
      const c = box.getCenter(new THREE.Vector3())
      this.highlight.position.copy(c)
      this.highlight.scale.copy(size)
    }
  }

  updateFromDescriptor(desc) {
    // if dimensions changed, rebuild mesh
    const dimsSame = JSON.stringify({
      width: this.descriptor.width,
      height: this.descriptor.height,
      thickness: this.descriptor.thickness,
      length: this.descriptor.length,
      type: this.descriptor.type
    }) === JSON.stringify({
      width: desc.width,
      height: desc.height,
      thickness: desc.thickness,
      length: desc.length,
      type: desc.type
    })

    if (!dimsSame) {
      this.group.remove(this.mesh)
      this.mesh.geometry.dispose()
      this.mesh = this._createMesh(desc)
      this.group.add(this.mesh)
    }
    // position & rotation
    if (desc.position) this.group.position.set(desc.position.x||0, desc.position.y||0, desc.position.z||0)
    if (desc.rotation) this.group.rotation.set(
      THREE.MathUtils.degToRad(desc.rotation.x||0),
      THREE.MathUtils.degToRad(desc.rotation.y||0),
      THREE.MathUtils.degToRad(desc.rotation.z||0)
    )

    // angle rotates around Y
    if (typeof desc.angle === 'number') {
      this.group.rotation.y = THREE.MathUtils.degToRad(desc.angle)
    }

    this.descriptor = { ...this.descriptor, ...desc }
  }
}
