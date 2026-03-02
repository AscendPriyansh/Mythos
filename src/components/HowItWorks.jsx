import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        number: '01',
        title: 'Track',
        description:
            'Log your actions, moods, and decisions. Daily check-ins take 90 seconds. No essays. Just honest signals.',
    },
    {
        number: '02',
        title: 'Reframe',
        description:
            'Mythos AI maps your patterns onto narrative arcs. Struggles become boss battles. Routines become side quests.',
    },
    {
        number: '03',
        title: 'Level Up',
        description:
            'Watch your story unfold. Earn XP. Complete arcs. See who you are becoming — not who you were.',
    },
];

export default function HowItWorks() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.step-card', {
                opacity: 0,
                y: 50,
                duration: 0.6,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="how-it-works"
            ref={containerRef}
            className="py-24 md:py-32 px-6 md:px-16 bg-paper"
        >
            <div className="max-w-6xl mx-auto">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-3">
                    The Journey
                </p>
                <h2 className="text-section-heading text-primary mb-16 md:mb-20">
                    90 seconds a day.
                    <br />
                    <span className="text-accent">A lifetime of arcs.</span>
                </h2>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
                    {steps.map((step, index) => (
                        <div
                            key={step.number}
                            className={`step-card relative p-8 md:p-10 border-t-2 border-primary/10 ${index < steps.length - 1 ? 'md:border-r md:border-r-primary/10' : ''
                                }`}
                        >
                            {/* Accent top border for active feel */}
                            <div
                                className="absolute top-0 left-0 h-[2px] bg-accent"
                                style={{ width: index === 0 ? '100%' : index === 1 ? '66%' : '33%' }}
                            />

                            <span className="font-mono text-sm text-accent font-bold block mb-4">
                                {step.number}
                            </span>
                            <h3 className="font-display font-bold text-2xl text-primary mb-3">
                                {step.title}
                            </h3>
                            <p className="font-body text-sm text-muted leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
