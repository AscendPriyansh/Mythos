import { useState } from 'react';
import { Plus } from 'lucide-react';

const faqData = [
    {
        question: 'Is this a game or a wellness tool?',
        answer:
            'Both. Mythos uses game mechanics — quests, XP, boss battles — as a psychological framework for self-understanding. The gamification is not entertainment. It is structure. Narrative psychology research shows that reframing experiences as stories improves emotional regulation and resilience.',
    },
    {
        question: 'Is AI reading my journal entries?',
        answer:
            'Your data is yours. Mythos processes behavioral patterns to construct narrative arcs, but your raw entries are encrypted end-to-end. We never sell, share, or train external models on your personal data. You can export or delete everything at any time.',
    },
    {
        question: 'What if my life doesn\'t feel like a hero\'s journey?',
        answer:
            'That is exactly when Mythos is most useful. The reframe is not about toxic positivity or pretending everything is fine. It is about structure. A "Descent Arc" is not failure — it is a recognized narrative phase. Knowing where you are in the story changes how you move through it.',
    },
    {
        question: 'How is this different from a habit tracker?',
        answer:
            'Habit trackers count streaks. Mythos gives your habits meaning within a larger narrative arc. Missing a day is not a broken streak — it is a plot point. The difference is context. Context changes behavior where willpower alone cannot.',
    },
    {
        question: 'Do I need to write a lot?',
        answer:
            'No. Daily check-ins are designed to take 90 seconds. Quick mood tags, action logs, and decision markers. The AI does the narrative heavy lifting — you provide the signal, Mythos builds the story.',
    },
    {
        question: 'What platforms is Mythos available on?',
        answer:
            'Web and iOS are live now. Android launches Q3 2026. All your data syncs across devices in real time. Your narrative follows you.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (i) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <section id="faq" className="py-24 md:py-32 px-6 md:px-16 bg-paper">
            <div className="max-w-2xl mx-auto">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-3">
                    Questions
                </p>
                <h2 className="text-section-heading text-primary mb-12">
                    Before you begin.
                </h2>

                <div className="divide-y divide-primary/10">
                    {faqData.map((item, i) => (
                        <div key={i} className="py-5">
                            <button
                                onClick={() => toggle(i)}
                                className="w-full flex items-center justify-between text-left group"
                                style={{ cursor: 'none' }}
                                aria-expanded={openIndex === i}
                            >
                                <span className="font-body font-semibold text-sm md:text-base text-primary pr-4 group-hover:text-accent transition-colors">
                                    {item.question}
                                </span>
                                <span
                                    className={`flex-shrink-0 text-muted transition-transform duration-300 ${openIndex === i ? 'rotate-45' : 'rotate-0'
                                        }`}
                                >
                                    <Plus size={18} />
                                </span>
                            </button>
                            <div
                                className={`faq-answer ${openIndex === i ? 'open' : ''}`}
                            >
                                <p className="font-body text-sm text-muted leading-relaxed pr-8">
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
