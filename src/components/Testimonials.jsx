import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        quote:
            "I have tried every journaling app. They all felt like homework. Mythos feels like someone is narrating my life back to me — and suddenly the hard parts make sense.",
        name: 'Raven M.',
        role: 'UX Designer',
        detail: '29, Brooklyn',
    },
    {
        quote:
            "I was in a brutal stretch. Mythos reframed it as a Descent Arc. Knowing it was a phase — not a failure — changed how I showed up every day.",
        name: 'Jordan K.',
        role: 'Founder',
        detail: '34, Austin',
    },
    {
        quote:
            "The boss battle feature genuinely helped me finish my thesis. It sounds ridiculous. It worked.",
        name: 'Sable T.',
        role: 'Grad Student',
        detail: '26, Toronto',
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const contentRef = useRef(null);

    const goTo = (next) => {
        const dir = next > current ? 1 : -1;
        setDirection(dir);

        const el = contentRef.current;
        if (!el) {
            setCurrent(next);
            return;
        }

        gsap.to(el, {
            x: dir * -60,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                setCurrent(next);
                gsap.fromTo(
                    el,
                    { x: dir * 60, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
                );
            },
        });
    };

    const prev = () => goTo(current === 0 ? testimonials.length - 1 : current - 1);
    const next = () => goTo(current === testimonials.length - 1 ? 0 : current + 1);

    const t = testimonials[current];

    return (
        <section className="py-24 md:py-32 px-6 md:px-16 bg-paper">
            <div className="max-w-3xl mx-auto text-center">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-12">
                    Field Reports
                </p>

                <div ref={contentRef}>
                    {/* Large quote mark */}
                    <span className="text-accent/20 font-display text-[6rem] leading-none select-none block -mb-10">
                        &ldquo;
                    </span>

                    <blockquote className="font-body text-lg md:text-xl text-primary leading-relaxed max-w-2xl mx-auto mb-8">
                        {t.quote}
                    </blockquote>

                    <div>
                        <span className="font-display font-semibold text-sm text-primary block">
                            {t.name}
                        </span>
                        <span className="font-body text-sm text-muted">
                            {t.role} · {t.detail}
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-center gap-4 mt-10">
                    <button
                        onClick={prev}
                        className="w-10 h-10 flex items-center justify-center border border-primary/15 hover:border-primary/40 transition-colors"
                        style={{ borderRadius: '4px', cursor: 'none' }}
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={16} className="text-primary" />
                    </button>

                    <div className="flex gap-2">
                        {testimonials.map((_, i) => (
                            <span
                                key={i}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-accent w-6' : 'bg-primary/15'
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={next}
                        className="w-10 h-10 flex items-center justify-center border border-primary/15 hover:border-primary/40 transition-colors"
                        style={{ borderRadius: '4px', cursor: 'none' }}
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={16} className="text-primary" />
                    </button>
                </div>
            </div>
        </section>
    );
}
