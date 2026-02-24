import React from 'react'

const TestCube = () => {
  return (
    <>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={1} />
      <ambientLight intensity={0.3} />
    </>
  )
}

export default TestCube