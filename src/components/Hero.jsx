import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export default function Hero() {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 1.8 });

            tl.from('.hero-tag', {
                opacity: 0,
                y: 30,
                duration: 0.6,
                ease: 'power3.out',
            })
                .from('.hero-title-line', {
                    opacity: 0,
                    y: 60,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: 'power3.out',
                }, '-=0.3')
                .from('.hero-desc', {
                    opacity: 0,
                    y: 40,
                    duration: 0.7,
                    ease: 'power3.out',
                }, '-=0.4')
                .from('.hero-cta-group', {
                    opacity: 0,
                    y: 30,
                    duration: 0.6,
                    ease: 'power3.out',
                }, '-=0.3')
                .from('.hero-stats', {
                    opacity: 0,
                    y: 20,
                    duration: 0.5,
                    ease: 'power3.out',
                }, '-=0.2');
        }, container);

        return () => ctx.revert();
    }, []);

    // Three.js
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 4.5;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);

        // Main wireframe icosahedron
        const geometry = new THREE.IcosahedronGeometry(2.0, 1);
        const edges = new THREE.EdgesGeometry(geometry);
        const material = new THREE.LineBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.25 });
        const wireframe = new THREE.LineSegments(edges, material);
        scene.add(wireframe);

        // Inner icosahedron
        const innerGeom = new THREE.IcosahedronGeometry(1.0, 0);
        const innerEdges = new THREE.EdgesGeometry(innerGeom);
        const innerMat = new THREE.LineBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.08 });
        const innerWire = new THREE.LineSegments(innerEdges, innerMat);
        scene.add(innerWire);

        // Outer ring
        const ringGeom = new THREE.TorusGeometry(2.8, 0.005, 8, 64);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xdc2626, transparent: true, opacity: 0.12 });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.rotation.x = Math.PI / 2.5;
        scene.add(ring);

        // Vertex dots
        const dotGeometry = new THREE.BufferGeometry();
        const positions = geometry.attributes.position.array;
        dotGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        const dotMaterial = new THREE.PointsMaterial({ color: 0xdc2626, size: 0.035, transparent: true, opacity: 0.4 });
        const dots = new THREE.Points(dotGeometry, dotMaterial);
        scene.add(dots);

        const targetRotation = { x: 0, y: 0 };
        const currentRotation = { x: 0, y: 0 };

        const handleMouseMove = (e) => {
            mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
            targetRotation.x = mouseRef.current.y * 0.12;
            targetRotation.y = mouseRef.current.x * 0.12;
        };
        window.addEventListener('mousemove', handleMouseMove);

        gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 1.5, delay: 2.0, ease: 'power2.out' });

        let animId;
        const animate = () => {
            animId = requestAnimationFrame(animate);
            if (!reducedMotion) {
                wireframe.rotation.y += 0.002;
                wireframe.rotation.x += 0.0008;
                innerWire.rotation.y -= 0.003;
                innerWire.rotation.x -= 0.001;
                ring.rotation.z += 0.001;
                dots.rotation.y = wireframe.rotation.y;
                dots.rotation.x = wireframe.rotation.x;

                currentRotation.x += (targetRotation.x - currentRotation.x) * 0.04;
                currentRotation.y += (targetRotation.y - currentRotation.y) * 0.04;
                scene.rotation.x = currentRotation.x;
                scene.rotation.y = currentRotation.y;
            }
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            renderer.dispose();
            geometry.dispose(); edges.dispose(); material.dispose();
            innerGeom.dispose(); innerEdges.dispose(); innerMat.dispose();
            ringGeom.dispose(); ringMat.dispose();
            dotGeometry.dispose(); dotMaterial.dispose();
        };
    }, []);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative w-full overflow-hidden bg-paper"
            style={{ minHeight: '100vh' }}
        >
            {/* Three.js Canvas — positioned right */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ opacity: 0 }}
            />

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-paper/30" />

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 md:px-16 pt-20">
                <div className="max-w-2xl">
                    {/* Tag */}
                    <div className="hero-tag flex items-center gap-3 mb-8">
                        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-accent bg-accent/8 px-3 py-1.5 border border-accent/15" style={{ borderRadius: '4px' }}>
                            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                            Quest Log Active
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="mb-6">
                        <span className="hero-title-line block text-primary" style={{
                            fontFamily: "'Clash Display', sans-serif",
                            fontWeight: 700,
                            fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
                            lineHeight: 1.05,
                            letterSpacing: '-0.03em',
                        }}>
                            Your life is not chaos.
                        </span>
                        <span className="hero-title-line block text-accent" style={{
                            fontFamily: "'Clash Display', sans-serif",
                            fontWeight: 700,
                            fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
                            lineHeight: 1.05,
                            letterSpacing: '-0.03em',
                        }}>
                            It's an unfinished arc.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="hero-desc font-body text-sm md:text-[15px] text-muted max-w-lg mb-10 leading-relaxed">
                        AI that tracks your actions and reframes your struggles into a hero's
                        journey. Quest logs. Boss battles. Side missions. Your story, narrated.
                    </p>

                    {/* CTA Group */}
                    <div className="hero-cta-group flex flex-wrap items-center gap-4 mb-12">
                        <a
                            href="#final-cta"
                            className="magnetic-btn magnetic-btn-primary text-sm py-3.5 px-7 flex items-center gap-2"
                            data-magnetic
                        >
                            Start Your Hero's Journey
                            <span className="text-light/60">→</span>
                        </a>
                        <a
                            href="#how-it-works"
                            className="magnetic-btn magnetic-btn-outline text-sm py-3.5 px-7"
                            data-magnetic
                        >
                            See How It Works
                        </a>
                    </div>

                    {/* Mini stats */}
                    <div className="hero-stats flex items-center gap-8">
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-lg text-primary">47K+</span>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-muted">Arcs Written</span>
                        </div>
                        <div className="w-px h-8 bg-primary/10" />
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-lg text-primary">89%</span>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-muted">More Clarity</span>
                        </div>
                        <div className="w-px h-8 bg-primary/10" />
                        <div className="flex flex-col">
                            <span className="font-display font-bold text-lg text-primary">4.8★</span>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-muted">App Rating</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
                <div className="w-5 h-8 border border-primary/20 flex justify-center pt-1.5" style={{ borderRadius: '100px' }}>
                    <div className="w-1 h-1.5 bg-accent rounded-full animate-bounce" />
                </div>
            </div>
        </section>
    );
}
