import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ============================================
// Card 1: Diagnostic Shuffler
// ============================================
function DiagnosticShuffler() {
    const items = [
        { label: 'Narrative Pattern', status: 'Descent Arc', statusColor: 'text-accent' },
        { label: 'Emotional Baseline', status: 'Resolving', statusColor: 'text-green-600' },
        { label: 'Quest Momentum', status: '▲ Rising', statusColor: 'text-primary' },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipping, setIsFlipping] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsFlipping(true);
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % items.length);
                setIsFlipping(false);
            }, 300);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const displayOrder = [
        items[currentIndex],
        items[(currentIndex + 1) % items.length],
        items[(currentIndex + 2) % items.length],
    ];

    return (
        <div className="bg-card-bg border border-primary/10 p-6 flex flex-col h-full" style={{ borderRadius: '8px' }}>
            <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse-dot" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Arc Diagnostics
                </span>
            </div>
            <h3 className="font-display font-semibold text-lg text-primary mb-1">
                Chaos to Clarity
            </h3>
            <p className="font-body text-sm text-muted mb-5">
                Reframes your real-life struggles into structured narrative arcs.
            </p>
            <div className="flex-1 flex flex-col gap-2 mt-auto">
                {displayOrder.map((item, i) => (
                    <div
                        key={item.label}
                        className={`flex items-center justify-between py-2.5 px-3 bg-paper/60 border border-primary/5 transition-all duration-300 ${i === 0 && isFlipping ? 'opacity-0 -translate-y-2' : 'opacity-100'
                            }`}
                        style={{ borderRadius: '4px', transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                    >
                        <span className="font-mono text-xs text-muted">{item.label}</span>
                        <span className={`font-mono text-xs font-bold ${item.statusColor}`}>
                            {item.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ============================================
// Card 2: Telemetry Typewriter
// ============================================
function TelemetryTypewriter() {
    const messages = [
        '> Identifying recurring emotional pattern...',
        '> Boss Battle detected: "Imposter Syndrome v3.2"',
        '> Side Quest unlocked: "Morning Routine Streak"',
        '> Arc shift: Descent → Trials phase entered',
        '> XP earned: +240 (Journaling consistency)',
        '> New character trait emerging: Resilience',
    ];

    const [displayText, setDisplayText] = useState('');
    const [messageIndex, setMessageIndex] = useState(0);
    const [isScrambling, setIsScrambling] = useState(false);
    const [cursorVisible, setCursorVisible] = useState(true);

    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setCursorVisible((v) => !v);
        }, 530);
        return () => clearInterval(cursorInterval);
    }, []);

    useEffect(() => {
        let timeout;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
        const msg = messages[messageIndex];

        setIsScrambling(true);
        let scrambleCount = 0;
        const scrambleInterval = setInterval(() => {
            const scrambled = Array.from({ length: Math.min(scrambleCount + 5, msg.length) }, () =>
                chars[Math.floor(Math.random() * chars.length)]
            ).join('');
            setDisplayText(scrambled);
            scrambleCount++;
            if (scrambleCount > 8) {
                clearInterval(scrambleInterval);
                setIsScrambling(false);

                let charIdx = 0;
                const typeInterval = setInterval(() => {
                    charIdx++;
                    setDisplayText(msg.slice(0, charIdx));
                    if (charIdx >= msg.length) {
                        clearInterval(typeInterval);
                        timeout = setTimeout(() => {
                            setMessageIndex((prev) => (prev + 1) % messages.length);
                        }, 2000);
                    }
                }, 15);
            }
        }, 50);

        return () => {
            clearInterval(scrambleInterval);
            clearTimeout(timeout);
        };
    }, [messageIndex]);

    return (
        <div className="bg-card-bg border border-primary/10 p-6 flex flex-col h-full" style={{ borderRadius: '8px' }}>
            <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-dot" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    ● Live
                </span>
            </div>
            <h3 className="font-display font-semibold text-lg text-primary mb-1">
                Gamified Growth Engine
            </h3>
            <p className="font-body text-sm text-muted mb-5">
                Turns habits, goals, and setbacks into quests and XP progression.
            </p>
            <div className="flex-1 bg-dark/95 p-4 font-mono text-xs text-green-400 leading-relaxed overflow-hidden mt-auto" style={{ borderRadius: '4px' }}>
                <span className={isScrambling ? 'text-accent/60' : 'text-green-400'}>
                    {displayText}
                </span>
                <span
                    className={`text-accent ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    |
                </span>
            </div>
        </div>
    );
}

// ============================================
// Card 3: Signal Graph
// ============================================
function SignalGraph() {
    const svgRef = useRef(null);
    const [hoveredPoint, setHoveredPoint] = useState(null);

    const data = [
        { x: 0, y: 65, label: 'Week 1' },
        { x: 1, y: 45, label: 'Week 2' },
        { x: 2, y: 55, label: 'Week 4' },
        { x: 3, y: 30, label: 'Week 8' },
        { x: 4, y: 60, label: 'Week 12' },
        { x: 5, y: 25, label: 'Week 16' },
        { x: 6, y: 15, label: 'Week 20' },
    ];

    const width = 280;
    const height = 120;
    const padding = 20;

    const xScale = (i) => padding + (i / (data.length - 1)) * (width - padding * 2);
    const yScale = (v) => padding + (v / 100) * (height - padding * 2);

    const pathD = data
        .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(d.x)} ${yScale(d.y)}`)
        .join(' ');

    useEffect(() => {
        const path = svgRef.current?.querySelector('.graph-line');
        if (!path) return;

        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: path,
                    start: 'top 80%',
                },
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="bg-card-bg border border-primary/10 p-6 flex flex-col h-full" style={{ borderRadius: '8px' }}>
            <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    Pattern Analysis
                </span>
            </div>
            <h3 className="font-display font-semibold text-lg text-primary mb-1">
                AI Life Reflection
            </h3>
            <p className="font-body text-sm text-muted mb-5">
                Personalized story analysis based on your actions, moods, and patterns.
            </p>
            <div className="flex-1 flex flex-col mt-auto">
                <span className="font-mono text-[10px] text-muted mb-2 uppercase tracking-wider">
                    Self-Clarity Score Over Time
                </span>
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-auto"
                >
                    {[25, 50, 75].map((v) => (
                        <line
                            key={v}
                            x1={padding}
                            y1={yScale(v)}
                            x2={width - padding}
                            y2={yScale(v)}
                            stroke="#0A0A0A"
                            strokeOpacity="0.06"
                            strokeDasharray="4 4"
                        />
                    ))}

                    <path
                        className="graph-line"
                        d={pathD}
                        fill="none"
                        stroke="#DC2626"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {data.map((d, i) => (
                        <g key={i}>
                            <circle
                                cx={xScale(d.x)}
                                cy={yScale(d.y)}
                                r={hoveredPoint === i ? 5 : 3}
                                fill="#DC2626"
                                className="transition-all duration-200"
                                style={{ cursor: 'pointer' }}
                                onMouseEnter={() => setHoveredPoint(i)}
                                onMouseLeave={() => setHoveredPoint(null)}
                            />
                            {hoveredPoint === i && (
                                <g>
                                    <rect
                                        x={xScale(d.x) - 30}
                                        y={yScale(d.y) - 28}
                                        width="60"
                                        height="20"
                                        rx="3"
                                        fill="#0A0A0A"
                                    />
                                    <text
                                        x={xScale(d.x)}
                                        y={yScale(d.y) - 15}
                                        textAnchor="middle"
                                        fill="#FAFAF7"
                                        fontSize="8"
                                        fontFamily="Space Mono"
                                    >
                                        {d.label}: {100 - d.y}%
                                    </text>
                                </g>
                            )}
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    );
}

// ============================================
// Features Container
// ============================================
export default function Features() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.feature-card', {
                opacity: 0,
                y: 60,
                duration: 0.6,
                stagger: 0.15,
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
            id="features"
            ref={containerRef}
            className="py-24 md:py-32 px-6 md:px-16 bg-paper"
        >
            <div className="max-w-6xl mx-auto">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-3">
                    Core Systems
                </p>
                <h2 className="text-section-heading text-primary mb-12 md:mb-16">
                    Three engines.<br />
                    <span className="text-accent">One narrative.</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                    <div className="feature-card">
                        <DiagnosticShuffler />
                    </div>
                    <div className="feature-card">
                        <TelemetryTypewriter />
                    </div>
                    <div className="feature-card">
                        <SignalGraph />
                    </div>
                </div>
            </div>
        </section>
    );
}
