import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);

    const mutedLine = 'Most wellness apps treat your life like a problem to solve.';
    const dramaWords = ['We', 'treat', 'it', 'like', 'a', 'story', 'worth', 'telling.'];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Muted line fade in
            gsap.from('.philo-muted', {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 65%',
                },
            });

            // Drama words — word by word reveal
            gsap.from('.drama-word', {
                opacity: 0,
                y: 20,
                duration: 0.5,
                stagger: 0.06,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.drama-line',
                    start: 'top 70%',
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="philosophy"
            ref={containerRef}
            className="relative py-32 md:py-44 px-6 md:px-16 bg-dark overflow-hidden"
        >
            {/* Parallax texture */}
            <div
                className="absolute inset-0 opacity-[0.06] bg-cover bg-center"
                style={{
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80")',
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
                <p className="philo-muted font-body text-lg md:text-xl text-light/40 mb-8 max-w-xl mx-auto leading-relaxed">
                    {mutedLine}
                </p>
                <h2 className="drama-line text-section-heading md:text-[clamp(2.5rem,5vw,4.5rem)] text-light leading-tight">
                    {dramaWords.map((word, i) => (
                        <span
                            key={i}
                            className={`drama-word inline-block mr-[0.3em] ${word === 'story' ? 'text-accent italic' : ''
                                }`}
                        >
                            {word}
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    );
}
