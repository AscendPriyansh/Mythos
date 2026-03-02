import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProofBar from './components/SocialProofBar';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Philosophy from './components/Philosophy';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    const [loaded, setLoaded] = useState(false);
    const cursorDotRef = useRef(null);
    const cursorRingRef = useRef(null);
    const mousePos = useRef({ x: -100, y: -100 });
    const ringPos = useRef({ x: -100, y: -100 });

    // ============================================
    // Lenis Smooth Scroll
    // ============================================
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
        };
    }, []);

    // ============================================
    // Page Load Sequence
    // ============================================
    useEffect(() => {
        const overlay = document.querySelector('.page-load-overlay');
        if (!overlay) return;

        const letters = overlay.querySelectorAll('.brand-letter');

        const tl = gsap.timeline({
            onComplete: () => {
                setLoaded(true);
                overlay.style.display = 'none';
                ScrollTrigger.refresh();
            },
        });

        tl.from(letters, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
        })
            .to({}, { duration: 0.4 })
            .to(overlay, {
                yPercent: -100,
                duration: 0.7,
                ease: 'power3.inOut',
            });
    }, []);

    // ============================================
    // Custom Cursor
    // ============================================
    useEffect(() => {
        const isCoarse = window.matchMedia('(pointer: coarse)').matches;
        if (isCoarse) return;

        const dot = cursorDotRef.current;
        const ring = cursorRingRef.current;
        if (!dot || !ring) return;

        const handleMouseMove = (e) => {
            mousePos.current.x = e.clientX;
            mousePos.current.y = e.clientY;
            dot.style.left = e.clientX + 'px';
            dot.style.top = e.clientY + 'px';
        };

        const handleMouseDown = () => dot.classList.add('clicking');
        const handleMouseUp = () => dot.classList.remove('clicking');

        // Lerp ring
        let animId;
        const animateRing = () => {
            ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
            ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;
            ring.style.left = ringPos.current.x + 'px';
            ring.style.top = ringPos.current.y + 'px';
            animId = requestAnimationFrame(animateRing);
        };
        animateRing();

        // Hover states
        const addHoverListeners = () => {
            document.querySelectorAll('a, button, [data-magnetic]').forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hovering-button'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hovering-button'));
            });

            document.querySelectorAll('p, h1, h2, h3, h4, span, blockquote').forEach((el) => {
                el.addEventListener('mouseenter', () => ring.classList.add('hovering-text'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hovering-text'));
            });
        };

        // Delay to ensure DOM is ready
        setTimeout(addHoverListeners, 2000);

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    // ============================================
    // Magnetic Buttons
    // ============================================
    useEffect(() => {
        const magneticEls = document.querySelectorAll('[data-magnetic]');

        const handlers = [];
        magneticEls.forEach((el) => {
            const move = (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
            };
            const leave = () => {
                gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
            };
            el.addEventListener('mousemove', move);
            el.addEventListener('mouseleave', leave);
            handlers.push({ el, move, leave });
        });

        return () => {
            handlers.forEach(({ el, move, leave }) => {
                el.removeEventListener('mousemove', move);
                el.removeEventListener('mouseleave', leave);
            });
        };
    }, [loaded]);

    return (
        <>
            {/* Page load overlay */}
            <div className="page-load-overlay">
                {'MYTHOS'.split('').map((letter, i) => (
                    <span key={i} className="brand-letter">
                        {letter}
                    </span>
                ))}
            </div>

            {/* Custom cursor */}
            <div ref={cursorDotRef} className="cursor-dot" />
            <div ref={cursorRingRef} className="cursor-ring" />

            {/* Page */}
            <Navbar />
            <main>
                <Hero />
                <SocialProofBar />
                <Features />
                <HowItWorks />
                <Philosophy />
                <Stats />
                <Testimonials />
                <FAQ />
                <FinalCTA />
            </main>
            <Footer />
        </>
    );
}
