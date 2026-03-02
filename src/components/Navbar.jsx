import { useEffect, useRef, useState } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('hero');
    const navRef = useRef(null);

    useEffect(() => {
        const hero = document.getElementById('hero');
        if (!hero) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setScrolled(!entry.isIntersecting);
            },
            { threshold: 0.1 }
        );

        observer.observe(hero);
        return () => observer.disconnect();
    }, []);

    // Track active section
    useEffect(() => {
        const sections = ['hero', 'features', 'how-it-works', 'philosophy', 'faq'];
        const observers = [];

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActive(id);
                },
                { threshold: 0.3 }
            );
            obs.observe(el);
            observers.push(obs);
        });

        return () => observers.forEach((o) => o.disconnect());
    }, []);

    const navLinks = [
        { label: 'Home', href: '#hero', id: 'hero' },
        { label: 'Features', href: '#features', id: 'features' },
        { label: 'Process', href: '#how-it-works', id: 'how-it-works' },
        { label: 'Philosophy', href: '#philosophy', id: 'philosophy' },
        { label: 'FAQ', href: '#faq', id: 'faq' },
    ];

    return (
        <div className="fixed top-0 left-0 right-0 z-[1000] flex justify-center pt-4 px-4 pointer-events-none">
            <nav
                ref={navRef}
                className={`pointer-events-auto flex items-center gap-1 p-1.5 transition-all duration-500 ease-out ${scrolled
                        ? 'bg-light/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-primary/5'
                        : 'bg-light/60 backdrop-blur-lg shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-primary/5'
                    }`}
                style={{ borderRadius: '100px' }}
            >
                {navLinks.map((link) => {
                    const isActive = active === link.id;
                    return (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`relative font-body font-semibold text-[13px] px-5 py-2 transition-all duration-300 ease-out ${isActive
                                    ? 'text-light'
                                    : 'text-primary/60 hover:text-primary'
                                }`}
                            style={{ borderRadius: '100px', cursor: 'none' }}
                        >
                            {/* Active pill background */}
                            {isActive && (
                                <span
                                    className="absolute inset-0 bg-dark"
                                    style={{ borderRadius: '100px', zIndex: -1 }}
                                />
                            )}
                            {link.label}
                        </a>
                    );
                })}
            </nav>
        </div>
    );
}
