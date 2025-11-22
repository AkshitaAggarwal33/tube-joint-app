import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three-stdlib'
import TubeMesh from '../three/TubeMesh'

export default function ThreeScene({ tubes, onUpdateTube, selectedId, setSelectedId }) {
  const mountRef = useRef()
  const stateRef = useRef({ scene:null, camera:null, renderer:null, controls:null, objects: {} })

  useEffect(()=>{
    const width = mountRef.current.clientWidth
    const height = mountRef.current.clientHeight

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x111111)
    const camera = new THREE.PerspectiveCamera(60, width/height, 0.1, 10000)
    camera.position.set(400, 300, 500)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    mountRef.current.appendChild(renderer.domElement)

    const grid = new THREE.GridHelper(1000, 50, 0x222222, 0x111111)
    scene.add(grid)

    // lights
    const dir = new THREE.DirectionalLight(0xffffff, 0.8)
    dir.position.set(300, 400, 200)
    scene.add(dir)
    scene.add(new THREE.AmbientLight(0x666666))

    // controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    stateRef.current = { scene, camera, renderer, controls, objects: {} }

    let frameId
    const animate = () => {
      controls.update()
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }
    animate()

    // handle resize
    const onResize = () => {
      const w = mountRef.current.clientWidth
      const h = mountRef.current.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w/h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      mountRef.current.removeChild(renderer.domElement)
    }

  }, [])

  // manage tubes: add/remove/update
  useEffect(()=>{
    const { scene, objects } = stateRef.current
    if (!scene) return

    // remove meshes not in tubes
    const ids = tubes.map(t=>t.id)
    Object.keys(objects).forEach(id => {
      if (!ids.includes(id)) {
        scene.remove(objects[id].group)
        delete objects[id]
      }
    })

    // add or update
    tubes.forEach((t, idx) => {
      if (!objects[t.id]) {
        // instantiate new TubeMesh and attach group
        const mesh = new TubeMesh(t)
        scene.add(mesh.group)
        mesh.group.position.set((idx - tubes.length/2)*220, 0, 0) // place spaced initially
        mesh.group.userData.tubeId = t.id
        objects[t.id] = { mesh, group: mesh.group }
        // make clickable
        mesh.group.traverse(child => { child.userData.tubeId = t.id })
      } else {
        objects[t.id].mesh.updateFromDescriptor(t)
      }
    })

    // simple intersection detection and highlight
    const all = Object.values(objects)
    all.forEach(o => o.mesh.setHighlight(false))
    for (let i=0;i<all.length;i++){
      for (let j=i+1;j<all.length;j++){
        const a = all[i].mesh
        const b = all[j].mesh
        // uses bounding boxes for simple intersection
        a.group.updateMatrixWorld()
        b.group.updateMatrixWorld()
        const boxA = new THREE.Box3().setFromObject(a.group)
        const boxB = new THREE.Box3().setFromObject(b.group)
        if (boxA.intersectsBox(boxB)) {
          a.setHighlight(true)
          b.setHighlight(true)
        }
      }
    }

    // add simple drag controls: click to select, drag on screen -> move in plane
    const renderer = stateRef.current.renderer
    const camera = stateRef.current.camera
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()
    let dragging = null
    let plane = new THREE.Plane(new THREE.Vector3(0,1,0), 0) // ground plane y=0
    let offset = new THREE.Vector3()

    const onPointerDown = (e) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(scene.children, true)
      const hit = intersects.find(i=>i.object.userData && i.object.userData.tubeId)
      if (hit) {
        const id = hit.object.userData.tubeId
        setSelectedId(id)
        dragging = objects[id]
        // compute offset between intersection point and group's position
        const intersectPoint = hit.point
        offset.copy(intersectPoint).sub(dragging.group.position)
      } else {
        setSelectedId(null)
      }
    }

    const onPointerMove = (e) => {
      if (!dragging) return
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(mouse, camera)
      // intersect with ground plane
      const pos = new THREE.Vector3()
      raycaster.ray.intersectPlane(plane, pos)
      if (pos) {
        const newPos = pos.sub(offset)
        dragging.group.position.copy(newPos)
        // update descriptor's position (world coords)
        onUpdateTube(dragging.group.userData.tubeId, {
          position: { x: newPos.x, y: newPos.y, z: newPos.z }
        })
      }
    }

    const onPointerUp = () => { dragging = null }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)

    return () => {
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }

  }, [tubes, onUpdateTube, setSelectedId])

  return <div ref={mountRef} style={{ width:'100%', height:'100%' }} />
}
