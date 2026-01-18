import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';

interface CanvasSceneProps {
    children: React.ReactNode;
}

const CanvasScene: React.FC<CanvasSceneProps> = ({ children }) => {
    return (
        <div className="canvas-container" style={{ width: '100%', height: '100%' }}>
            <Canvas shadows camera={{ position: [0, 2, 5], fov: 45 }} style={{ background: '#050505' }}>
                <ambientLight intensity={0.2} />
                <pointLight position={[-5, 5, -5]} intensity={1} color="#e23636" />
                <pointLight position={[5, 12, 10]} intensity={1.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[1024, 1024]} castShadow />
                <Suspense fallback={null}>
                    {children}
                    <Environment preset="night" />
                    <ContactShadows resolution={2048} scale={10} blur={1.5} opacity={0.5} far={10} color="#000000" />
                </Suspense>
                <OrbitControls enablePan={false} minDistance={2} maxDistance={8} />
            </Canvas>
        </div>
    );
};

export default CanvasScene;
