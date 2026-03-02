export default function Footer() {
    const year = new Date().getFullYear();

    const navCols = [
        {
            title: 'Product',
            links: ['Features', 'How It Works', 'Pricing', 'Changelog'],
        },
        {
            title: 'Company',
            links: ['About', 'Blog', 'Careers', 'Press Kit'],
        },
    ];

    return (
        <footer
            className="bg-dark text-light pt-16 pb-8 px-6 md:px-16"
            style={{ borderRadius: '3.5rem 3.5rem 0 0' }}
        >
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <span className="font-display font-bold text-2xl tracking-tight block mb-3">
                            Mythos
                        </span>
                        <p className="font-body text-sm text-light/40 max-w-xs leading-relaxed">
                            AI that turns your life into a hero's journey. Every struggle is
                            an arc. Every decision, a quest.
                        </p>
                    </div>

                    {/* Nav columns */}
                    {navCols.map((col) => (
                        <div key={col.title}>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-light/30 block mb-4">
                                {col.title}
                            </span>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="font-body text-sm text-light/50 hover:text-light transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="border-t border-light/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        {/* System status */}
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-light/30">
                            System Operational
                        </span>
                    </div>

                    <div className="flex items-center gap-6">
                        <a
                            href="#"
                            className="font-body text-xs text-light/30 hover:text-light/60 transition-colors"
                        >
                            Privacy
                        </a>
                        <a
                            href="#"
                            className="font-body text-xs text-light/30 hover:text-light/60 transition-colors"
                        >
                            Terms
                        </a>
                        <span className="font-body text-xs text-light/20">
                            &copy; {year} Mythos. All rights reserved.
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
