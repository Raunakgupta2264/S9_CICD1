import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Shape = ({ position, color, speed, distort, type }) => {
    const mesh = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (mesh.current) {
            mesh.current.rotation.x = Math.sin(time / 4) * 0.2;
            mesh.current.rotation.y = Math.cos(time / 4) * 0.2;
        }
    });

    return (
        <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
            <mesh position={position} ref={mesh}>
                {type === 'sphere' && <sphereGeometry args={[1, 64, 64]} />}
                {type === 'torus' && <torusGeometry args={[0.8, 0.3, 16, 100]} />}
                {type === 'distort' ? (
                    <MeshDistortMaterial
                        color={color}
                        speed={speed}
                        distort={distort}
                        roughness={0.1}
                        metalness={0.9}
                        transparent
                        opacity={0.6}
                    />
                ) : (
                    <MeshWobbleMaterial
                        color={color}
                        speed={speed}
                        factor={0.4}
                        roughness={0.1}
                        metalness={0.9}
                        transparent
                        opacity={0.6}
                    />
                )}
            </mesh>
        </Float>
    );
};

const StoryBackground = () => {
    return (
        <div className="story-bg-container" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: -1,
            pointerEvents: 'none',
            background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)',
            overflow: 'hidden'
        }}>
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} intensity={1.5} />
                <pointLight position={[-10, -10, -10]} color="#3b82f6" intensity={1} />
                <spotLight position={[5, 5, 5]} angle={0.15} penumbra={1} intensity={2} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Shape position={[-4, 2, -2]} color="#3b82f6" speed={1} distort={0.3} type="sphere" />
                <Shape position={[5, -2, -3]} color="#8b5cf6" speed={1.5} distort={0.4} type="torus" />
                <Shape position={[-6, -3, -5]} color="#6366f1" speed={0.8} distort={0.2} type="distort" />
                <Shape position={[7, 4, -4]} color="#ec4899" speed={1.2} distort={0.5} type="sphere" />
                <Shape position={[0, -5, -6]} color="#f59e0b" speed={1.1} distort={0.3} type="torus" />
            </Canvas>
        </div>
    );
};

export default StoryBackground;
