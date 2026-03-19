import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center, Environment } from '@react-three/drei'
import { Model } from '@/components/ui/Isla1'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Suspense } from 'react'

function App() {
  return (
    <div className="relative w-screen h-screen">
      <Header />
      <Footer />

      <Canvas camera={{ position: [0, 3, 12], fov: 45, near: 0.1, far: 1000 }} className="w-full h-full">
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Center>
          <Environment
            files="citrus_orchard_road_puresky_2k.exr"
            background // Esto hace que se vea de fondo, no solo que ilumine
          />
          <Model />
        </Center>
      </Suspense>
      <OrbitControls makeDefault autoRotate autoRotateSpeed={1.5} />
    </Canvas>
    </div>
  )
}
export default App