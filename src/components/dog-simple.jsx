import React from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import * as THREE from "three"

const DogSimple = () => {
  const model = useGLTF("/models/dog.drc.glb")
  
  // Load a single matcap texture for testing
  const matcapTexture = useTexture("/matcap/mat-2.png")
  matcapTexture.colorSpace = THREE.SRGBColorSpace

  // Simple material without custom shaders
  const simpleMaterial = new THREE.MeshMatcapMaterial({
    matcap: matcapTexture
  })

  // Apply material to all meshes
  if (model.scene) {
    model.scene.traverse((child) => {
      if (child.isMesh) {
        child.material = simpleMaterial
      }
    })
  }

  return (
    <>
      {model.scene && (
        <primitive object={model.scene} position={[0, -0.6, 0]} rotation={[0, Math.PI / 4, 0]} />
      )}
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={1} />
      <ambientLight intensity={0.3} />
    </>
  )
}

export default DogSimple