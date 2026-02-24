import React, { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { useGLTF, useTexture, useAnimations } from '@react-three/drei'
import * as THREE from "three"
import gsap from "gsap"
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Dog = () => {
  gsap.registerPlugin(useGSAP())
  gsap.registerPlugin(ScrollTrigger)

  const model = useGLTF("/models/dog.drc.glb")

  useThree(({ camera, scene, gl }) => {
    camera.position.z = 0.55
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
  })

  const { actions } = useAnimations(model.animations, model.scene)

  useEffect(() => {
    if (actions && actions["Take 001"]) {
      actions["Take 001"].play()
    }
  }, [actions])

  // Load textures
  const normalMap = useTexture("/models/dog_normals.jpg.jpeg")
  normalMap.flipY = false
  normalMap.colorSpace = THREE.SRGBColorSpace

  const [branchMap, branchNormalMap] = useTexture(["/branches_diffuse.jpeg", "/branches_normals.jpeg"])
  branchMap.colorSpace = THREE.SRGBColorSpace
  branchNormalMap.colorSpace = THREE.SRGBColorSpace

  // Load matcap textures
  const [
    mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8, mat9, mat10,
    mat11, mat12, mat13, mat14, mat15, mat16, mat17, mat18, mat19, mat20
  ] = useTexture([
    "/matcap/mat-1.png", "/matcap/mat-2.png", "/matcap/mat-3.png", "/matcap/mat-4.png", "/matcap/mat-5.png",
    "/matcap/mat-6.png", "/matcap/mat-7.png", "/matcap/mat-8.png", "/matcap/mat-9.png", "/matcap/mat-10.png",
    "/matcap/mat-11.png", "/matcap/mat-12.png", "/matcap/mat-13.png", "/matcap/mat-14.png", "/matcap/mat-15.png",
    "/matcap/mat-16.png", "/matcap/mat-17.png", "/matcap/mat-18.png", "/matcap/mat-19.png", "/matcap/mat-20.png"
  ])

  // Set color space for all matcap textures
  const matcaps = [mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8, mat9, mat10, mat11, mat12, mat13, mat14, mat15, mat16, mat17, mat18, mat19, mat20]
  matcaps.forEach(texture => {
    texture.colorSpace = THREE.SRGBColorSpace
  })

  // Material uniforms
  const materialUniforms = useRef({
    uMatcap1: { value: mat19 },
    uMatcap2: { value: mat2 },
    uProgress: { value: 0.5 }
  })

  // Create materials
  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: mat2
  })

  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap
  })

  // Custom shader for matcap transitions
  function onBeforeCompile(shader) {
    shader.uniforms.uMatcapTexture1 = materialUniforms.current.uMatcap1
    shader.uniforms.uMatcapTexture2 = materialUniforms.current.uMatcap2
    shader.uniforms.uProgress = materialUniforms.current.uProgress

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
      uniform sampler2D uMatcapTexture1;
      uniform sampler2D uMatcapTexture2;
      uniform float uProgress;
      void main(){
      `
    )

    shader.fragmentShader = shader.fragmentShader.replace(
      "vec4 matcapColor = texture2D( matcap, uv );",
      `
      vec4 matcapColor1 = texture2D(uMatcapTexture1, uv);
      vec4 matcapColor2 = texture2D(uMatcapTexture2, uv);
      vec4 matcapColor = mix(matcapColor2, matcapColor1, uProgress);
      `
    )
  }

  dogMaterial.onBeforeCompile = onBeforeCompile

  // Apply materials to model
  useEffect(() => {
    if (model.scene) {
      model.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.name.includes("DOG")) {
            child.material = dogMaterial
          } else {
            child.material = branchMaterial
          }
        }
      })
    }
  }, [model.scene, dogMaterial, branchMaterial])

  const dogModel = useRef(model)

  // GSAP scroll animations
  useGSAP(() => {
    if (dogModel.current.scene) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#section-1",
          endTrigger: "#section-3",
          start: "top top",
          end: "bottom bottom",
          markers: true,
          scrub: true
        }
      })
      tl
        .to(dogModel.current.scene.position, {
          z: "-=0.75",
          y: "+=0.1"
        })
        .to(dogModel.current.scene.rotation, {
          x: `+=${Math.PI / 15}`
        })
        .to(dogModel.current.scene.rotation, {
          y: `-=${Math.PI}`,
          x: `+=${Math.PI / 15}`
        }, "third")
        .to(dogModel.current.scene.rotation, {
          x: "-=0.5",
          z: "+=0.6",
          y: "-=0.05"
        }, "third")
    }
  }, [])

  // Mouse hover effects
  useEffect(() => {
    const handleMouseEnter = (matcap) => {
      materialUniforms.current.uMatcap1.value = matcap
      gsap.to(materialUniforms.current.uProgress, {
        value: 1.0,
        duration: 0.3
      })
    }

    const handleMouseLeave = () => {
      materialUniforms.current.uMatcap1.value = mat2
      gsap.to(materialUniforms.current.uProgress, {
        value: 0.5,
        duration: 0.3
      })
    }

    // Add event listeners with error handling
    const addEventListeners = () => {
      const titles = [
        { selector: '.title[img-title="tomorrowland"]', matcap: mat19 },
        { selector: '.title[img-title="navy-pier"]', matcap: mat8 },
        { selector: '.title[img-title="msi-chicago"]', matcap: mat9 },
        { selector: '.title[img-title="phone"]', matcap: mat12 },
        { selector: '.title[img-title="kikk"]', matcap: mat10 },
        { selector: '.title[img-title="kennedy"]', matcap: mat8 },
        { selector: '.title[img-title="opera"]', matcap: mat13 }
      ]

      titles.forEach(({ selector, matcap }) => {
        const element = document.querySelector(selector)
        if (element) {
          element.addEventListener("mouseenter", () => handleMouseEnter(matcap))
          element.addEventListener("mouseleave", handleMouseLeave)
        }
      })
    }

    // Delay to ensure DOM is ready
    const timer = setTimeout(addEventListeners, 100)
    return () => clearTimeout(timer)
  }, [mat2, mat8, mat9, mat10, mat12, mat13, mat19])

  return (
    <>
      {model.scene && (
        <primitive 
          object={model.scene} 
          position={[0.25, -0.6, 0]} 
          rotation={[0, Math.PI / 3.3, 0]} 
        />
      )}
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={1} />
      <ambientLight intensity={0.3} />
    </>
  )
}

export default Dog