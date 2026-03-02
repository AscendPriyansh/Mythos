export default function SocialProofBar() {
    const stats = [
        '47,000+ Arcs Written',
        '2.3M Quest Entries Logged',
        '89% Report Greater Self-Clarity',
        '12 Min Average Daily Engagement',
        '136 Countries',
        '4.8★ App Store Rating',
    ];

    // Triple the content for seamless looping
    const tickerContent = [...stats, ...stats, ...stats];

    return (
        <section className="py-6 border-y border-primary/10 bg-paper overflow-hidden">
            <div
                style={{
                    overflow: 'hidden',
                    maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
                }}
            >
                <div
                    className="flex gap-0 whitespace-nowrap"
                    style={{
                        animation: 'ticker-scroll 25s linear infinite',
                        width: 'max-content',
                    }}
                >
                    {tickerContent.map((stat, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-3 px-8 flex-shrink-0"
                        >
                            <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                            <span className="font-mono text-[11px] uppercase tracking-wider text-primary/70">
                                {stat}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
        </section>
    );
}
