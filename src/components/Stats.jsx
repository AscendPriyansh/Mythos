import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { value: 47000, suffix: '+', label: 'Arcs Written' },
    { value: 2.3, suffix: 'M', label: 'Quest Entries Logged', decimals: 1 },
    { value: 89, suffix: '%', label: 'Report Greater Self-Clarity' },
    { value: 12, suffix: ' min', label: 'Avg Daily Engagement' },
];

export default function Stats() {
    const containerRef = useRef(null);
    const numberRefs = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            stats.forEach((stat, i) => {
                const el = numberRefs.current[i];
                if (!el) return;

                const obj = { val: 0 };
                gsap.to(obj, {
                    val: stat.value,
                    duration: 2,
                    ease: 'power2.out',
                    snap: stat.decimals ? { val: 0.1 } : { val: 1 },
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 75%',
                    },
                    onUpdate: () => {
                        if (stat.decimals) {
                            el.textContent = obj.val.toFixed(stat.decimals) + stat.suffix;
                        } else {
                            el.textContent =
                                Math.floor(obj.val).toLocaleString() + stat.suffix;
                        }
                    },
                });
            });

            gsap.from('.stat-item', {
                opacity: 0,
                y: 40,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="py-20 md:py-28 px-6 md:px-16 bg-card-bg"
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-item text-center md:text-left">
                            <span
                                ref={(el) => (numberRefs.current[i] = el)}
                                className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary block mb-2"
                            >
                                0
                            </span>
                            <span className="font-body text-sm text-muted">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
