import React, { useEffect, useRef, useMemo } from 'react';
import { useGLTF, useAnimations, Float, MeshDistortMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CharacterModelProps {
    modelUrl: string;
    animations?: string[];
    powerEffect?: 'lightning' | 'repulsor' | 'shield' | 'none';
    suitIndex?: number;
}

const CharacterModel: React.FC<CharacterModelProps> = ({ modelUrl, powerEffect = 'none', suitIndex = 0 }) => {
    const group = useRef<THREE.Group>(null!);

    // Attempt to load GLTF
    let gltf;
    try {
        gltf = useGLTF(modelUrl);
    } catch (e) {
        // Fallback to holographic bust
        return <HolographicBust effect={powerEffect} suitIndex={suitIndex} />;
    }

    const { scene, animations } = gltf;
    const { actions, names } = useAnimations(animations, group);

    useEffect(() => {
        if (names.length > 0) {
            actions[names[0]]?.reset().fadeIn(0.5).play();
        }
    }, [actions, names]);

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={group}>
                <primitive object={scene} scale={1.5} position={[0, -1, 0]} />
                {powerEffect === 'lightning' && <LightningEffect />}
            </group>
        </Float>
    );
};

const HolographicBust = ({ effect, suitIndex }: { effect: string, suitIndex: number }) => {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.y = t * 0.5;
        meshRef.current.position.y = Math.sin(t) * 0.1;
    });

    return (
        <Float speed={5} rotationIntensity={2} floatIntensity={2}>
            <mesh ref={meshRef}>
                <octahedronGeometry args={[1, 0]} />
                <MeshDistortMaterial
                    color={suitIndex === 1 ? "#ffcc00" : "#00ffff"}
                    speed={5}
                    distort={0.5}
                    radius={1}
                    wireframe
                    transparent
                    opacity={0.5}
                />
                <pointLight intensity={2} color={suitIndex === 1 ? "#ffcc00" : "#00ffff"} />
            </mesh>
            {effect === 'lightning' && <LightningEffect />}
        </Float>
    );
};

const LightningEffect = () => {
    const lines = useMemo(() => {
        const items = [];
        for (let i = 0; i < 10; i++) {
            const points = [];
            for (let j = 0; j < 5; j++) {
                points.push(new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2));
            }
            items.push(points);
        }
        return items;
    }, []);

    const lineRefs = useRef<THREE.Group>(null!);

    useFrame(() => {
        if (lineRefs.current) {
            lineRefs.current.children.forEach((child: any) => {
                child.visible = Math.random() > 0.8;
                child.rotation.y += 0.1;
            });
        }
    });

    return (
        <group ref={lineRefs}>
            {lines.map((points, idx) => (
                <line key={idx}>
                    <bufferGeometry attach="geometry">
                        <float32BufferAttribute
                            attach="attributes-position"
                            args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
                        />
                    </bufferGeometry>
                    <lineBasicMaterial attach="material" color="#4deeea" linewidth={2} />
                </line>
            ))}
        </group>
    );
};

export default CharacterModel;

// Preload common placeholder
try {
    useGLTF.preload('/models/placeholder.glb');
} catch (e) { }

