import { Canvas } from '@react-three/fiber'
import { OrbitControls, Center, Environment } from '@react-three/drei'
import { Model } from '@/components/ui/Isla1'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Suspense } from 'react'

function App() {
  return (
    <div className="relative w-screen h-screen">
      <Header />
      <Footer />

      {/* Botón decorativo */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <Button variant="outline" size="lg" className="pointer-events-auto bg-white/10 text-white backdrop-blur-md border-white/20 hover:bg-white/20 hover:text-white">
          Explorar isla
        </Button>
      </div>

      <Canvas camera={{ position: [0, 5, 20], fov: 40, near: 0.1, far: 1000 }} className="w-full h-full">
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Center>
          <Environment
            files="citrus_orchard_road_puresky_2k.exr"
            background
          />
          <Model scale={0.6} />
        </Center>
      </Suspense>
      <OrbitControls makeDefault autoRotate autoRotateSpeed={1.5} />
    </Canvas>
    </div>
  )
}
export default App