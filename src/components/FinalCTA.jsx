import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(containerRef.current, {
                scale: 0.95,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="final-cta"
            ref={containerRef}
            className="mx-4 md:mx-8 mb-8 py-20 md:py-28 px-6 md:px-16 bg-accent text-center"
            style={{ borderRadius: '8px' }}
        >
            <h2 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl text-light mb-4 leading-tight">
                Your arc is waiting.
            </h2>
            <p className="font-body text-base text-light/70 mb-10 max-w-md mx-auto">
                Stop treating life like a to-do list. Start treating it like the story
                it already is.
            </p>
            <a
                href="#"
                className="magnetic-btn magnetic-btn-dark text-sm py-4 px-8"
                data-magnetic
            >
                Start Your Hero's Journey
            </a>
        </section>
    );
}
