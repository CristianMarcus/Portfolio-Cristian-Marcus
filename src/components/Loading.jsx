import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
// THREE.js se cargará globalmente desde index.html, no necesitas importarlo aquí.
// El siguiente import solo es para que tu IDE reconozca la librería si lo necesitas.
// import * as THREE from 'three';

/**
 * Función para verificar si el navegador soporta WebGL.
 * Esto es crucial para ofrecer una alternativa en caso de que la animación 3D no pueda ser renderizada.
 * @returns {boolean} True si WebGL está disponible, false en caso contrario.
 */
const isWebGLAvailable = () => {
    try {
        const canvas = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
        return false;
    }
};

const Loading = () => {
    // Referencia al canvas para Three.js
    const canvasRef = useRef(null);

    // Estado para la animación de texto
    const [displayedTitle, setDisplayedTitle] = useState('');
    const [displayedSubtitle, setDisplayedSubtitle] = useState('');
    const titleText = 'Mi Portafolio';
    const subtitleText = '¡Bienvenido a mi espacio! Un lugar donde la creatividad se encuentra con la tecnología.';

    // Estado para verificar el soporte de WebGL
    const [webglSupported, setWebglSupported] = useState(isWebGLAvailable());

    // Efecto para la animación del título (máquina de escribir)
    useEffect(() => {
        let titleIndex = 0;
        const titleInterval = setInterval(() => {
            if (titleIndex < titleText.length) {
                setDisplayedTitle(prev => prev + titleText[titleIndex]);
                titleIndex++;
            } else {
                clearInterval(titleInterval);
            }
        }, 80);
        return () => clearInterval(titleInterval);
    }, []);

    // Efecto para la animación del subtítulo (máquina de escribir)
    useEffect(() => {
        if (displayedTitle === titleText) {
            let subtitleIndex = 0;
            const subtitleInterval = setInterval(() => {
                if (subtitleIndex < subtitleText.length) {
                    setDisplayedSubtitle(prev => prev + subtitleText[subtitleIndex]);
                    subtitleIndex++;
                } else {
                    clearInterval(subtitleInterval);
                }
            }, 50);
            return () => clearInterval(subtitleInterval);
        }
    }, [displayedTitle]);

    // Efecto para la animación 3D con Three.js
    useEffect(() => {
        // Solo ejecuta el código de Three.js si WebGL está disponible.
        if (!webglSupported || !canvasRef.current) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        camera.position.z = 50;

        const particleCount = 2000;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const mouse = new THREE.Vector2();

        const colorPalette = [
            new THREE.Color('#00ffff'), // Cyan brillante
            new THREE.Color('#4169e1'), // Azul real
            new THREE.Color('#8a2be2'), // Azul violeta
            new THREE.Color('#ff69b4'), // Rosa cálido
            new THREE.Color('#ff00ff'), // Magenta
        ];

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 200;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 0.5,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            transparent: true,
            sizeAttenuation: true
        });

        const particleMesh = new THREE.Points(particles, particleMaterial);
        scene.add(particleMesh);

        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xffffff,
            vertexColors: true,
            transparent: true,
            opacity: 0.1
        });
        const lineGeometry = new THREE.BufferGeometry();
        const linePositions = new Float32Array(particleCount * 3 * 2);
        const lineColors = new Float32Array(particleCount * 3 * 2);
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
        lineGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
        const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(lineMesh);

        const maxDistance = 15;
        const tempColor = new THREE.Color();
        function updateLines() {
            let lineIndex = 0;
            for (let i = 0; i < particleCount; i++) {
                const iX = positions[i * 3];
                const iY = positions[i * 3 + 1];
                const iZ = positions[i * 3 + 2];
                for (let j = i + 1; j < particleCount; j++) {
                    const jX = positions[j * 3];
                    const jY = positions[j * 3 + 1];
                    const jZ = positions[j * 3 + 2];
                    const dx = iX - jX;
                    const dy = iY - jY;
                    const dz = iX - jZ;
                    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    if (distance < maxDistance) {
                        const opacity = 1 - distance / maxDistance;
                        tempColor.setRGB(opacity, opacity, opacity);
                        linePositions[lineIndex * 6] = iX;
                        linePositions[lineIndex * 6 + 1] = iY;
                        linePositions[lineIndex * 6 + 2] = iZ;
                        linePositions[lineIndex * 6 + 3] = jX;
                        linePositions[lineIndex * 6 + 4] = jY;
                        linePositions[lineIndex * 6 + 5] = jZ;
                        lineColors[lineIndex * 6] = tempColor.r;
                        lineColors[lineIndex * 6 + 1] = tempColor.g;
                        lineColors[lineIndex * 6 + 2] = tempColor.b;
                        lineColors[lineIndex * 6 + 3] = tempColor.r;
                        lineColors[lineIndex * 6 + 4] = tempColor.g;
                        lineColors[lineIndex * 6 + 5] = tempColor.b;
                        lineIndex++;
                    }
                }
            }
            lineGeometry.setDrawRange(0, lineIndex * 2);
            lineGeometry.attributes.position.needsUpdate = true;
            lineGeometry.attributes.color.needsUpdate = true;
        }

        let animationFrameId;
        const animate = () => {
            for (let i = 0; i < particleCount; i++) {
                positions[i * 3] += (Math.random() - 0.5) * 0.05;
                positions[i * 3 + 1] += (Math.random() - 0.5) * 0.05;
                positions[i * 3 + 2] += (Math.random() - 0.5) * 0.05;
                if (Math.abs(positions[i * 3]) > 100) positions[i * 3] *= -1;
                if (Math.abs(positions[i * 3 + 1]) > 100) positions[i * 3 + 1] *= -1;
                if (Math.abs(positions[i * 3 + 2]) > 100) positions[i * 3 + 2] *= -1;
            }
            particles.attributes.position.needsUpdate = true;
            updateLines();

            camera.position.x += (mouse.x * 2 - camera.position.x) * 0.05;
            camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
            animationFrameId = requestAnimationFrame(animate);
        };

        const onMouseMove = (event) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        const onWindowResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('resize', onWindowResize);

        animate();

        // Función de limpieza para Three.js
        return () => {
            cancelAnimationFrame(animationFrameId);
            renderer.dispose();
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onWindowResize);
        };

    }, [webglSupported]); // El efecto se ejecuta solo una vez si WebGL está disponible

    return (
        <div className="relative flex flex-col items-center justify-center h-screen text-gray-100 select-none overflow-hidden">
            {/* Renderización condicional del fondo */}
            {webglSupported ? (
                // Si WebGL está disponible, se renderiza el canvas 3D
                <canvas ref={canvasRef} className="absolute inset-0 z-0" />
            ) : (
                // Si WebGL no está disponible, se muestra un fondo con gradiente estático
                <div className="absolute inset-0 z-0 bg-slate-950 bg-gradient-to-br from-purple-900 via-indigo-900 to-black" />
            )}

            {/* Contenido de bienvenida */}
            <div className="relative z-10 text-center bg-black bg-opacity-70 backdrop-blur-sm p-10 rounded-2xl max-w-2xl mx-auto border border-slate-700 shadow-2xl">
                <motion.h1
                    className="text-5xl md:text-7xl font-extrabold text-cyan-400 mb-4 tracking-tight"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    {displayedTitle}
                </motion.h1>
                <motion.p
                    className="text-xl md:text-2xl font-light text-gray-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                >
                    {displayedSubtitle}
                </motion.p>
            </div>
        </div>
    );
};

export default Loading;
