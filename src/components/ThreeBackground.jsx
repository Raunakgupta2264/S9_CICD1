import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Sparkles, Float, useGLTF, useAnimations, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Loading spinner component for 3D asset loading
const LoadingSpinner = () => (
    <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
    }}>
        <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid rgba(255, 255, 255, 0.1)',
            borderTop: '3px solid #e91e63',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
        }} />
        <style>{`
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `}</style>
        <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
            Loading experience...
        </span>
    </div>
);

const Character = () => {
    const group = useRef();
    const { scene, animations } = useGLTF('https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb');
    const { actions } = useAnimations(animations, group);
    const [arrived, setArrived] = useState(false);

    useEffect(() => {
        // Start with Running animation
        const runAction = actions['Running'];
        const waveAction = actions['Wave'];
        const idleAction = actions['Idle'];

        if (runAction) {
            runAction.reset().fadeIn(0.5).play();
        }

        return () => {
            actions['Running']?.fadeOut(0.5);
            actions['Wave']?.fadeOut(0.5);
            actions['Idle']?.fadeOut(0.5);
        };
    }, [actions]);

    useFrame((state, delta) => {
        if (group.current) {
            // Move character from left (-10) to target (-4)
            if (group.current.position.x < -3.5) {
                group.current.position.x += 3.5 * delta; // Speed
                group.current.rotation.y = Math.PI / 2; // Face right while running
            } else if (!arrived) {
                // Once arrived
                setArrived(true);
                group.current.rotation.y = Math.PI / 5; // Face camera

                // Switch animation to Wave then Idle
                const run = actions['Running'];
                const wave = actions['Wave'];
                const idle = actions['Idle'];

                if (run && wave && idle) {
                    run.fadeOut(0.5);
                    wave.reset().fadeIn(0.5).play();

                    // After wave finishes (approx 2-3s), switch to Idle
                    setTimeout(() => {
                        wave.fadeOut(0.5);
                        idle.reset().fadeIn(0.5).play();
                    }, 3000);
                }
            }
        }
    });

    return (
        <group ref={group} position={[-10, -2, 2]} scale={[0.8, 0.8, 0.8]} dispose={null}>
            <primitive object={scene} />
        </group>
    );
};

const AnimatedSphere = () => {
    const sphereRef = useRef();

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (sphereRef.current) {
            sphereRef.current.rotation.x = t * 0.2;
            sphereRef.current.rotation.y = t * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <Sphere ref={sphereRef} args={[1, 100, 200]} scale={2.4} position={[2, 0, -2]}>
                <MeshDistortMaterial
                    color="#e91e63"
                    attach="material"
                    distort={0.4}
                    speed={1.5}
                    roughness={0.2}
                    metalness={0.8}
                />
            </Sphere>
        </Float>
    );
};

const ThreeBackground = () => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            // Deep pink/purple gradient background
            background: 'linear-gradient(to bottom right, #3f0928, #1a0515)'
        }}>
            {isLoading && <LoadingSpinner />}
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60 }}
                onCreated={() => setIsLoading(false)}
            >
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.8} color="#e91e63" />
                <directionalLight position={[0, 5, 5]} intensity={1} shadow-mapSize-width={1024} />

                {/* Pink Sparkles/Stars */}
                <Sparkles
                    count={200}
                    scale={12}
                    size={4}
                    speed={0.4}
                    opacity={0.7}
                    color="#ff80ab"
                />

                <AnimatedSphere />
                <React.Suspense fallback={null}>
                    <Character />
                </React.Suspense>
                <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
        </div>
    );
};

export default ThreeBackground;

