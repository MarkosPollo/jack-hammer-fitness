"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What does the free consultation include?",
    answer:
      "Your free 30-minute consultation includes a full body composition assessment, a deep-dive into your goals and lifestyle, and a custom roadmap outlining exactly how we'll get you there. No sales pitch—just an honest conversation about what it'll take.",
  },
  {
    question: "I've never worked with a personal trainer before. Is that okay?",
    answer:
      "Absolutely. Many of my most dramatic transformations have come from people who were complete beginners. I meet you exactly where you are and build up from there. Every exercise is taught from scratch with proper form and progression. You'll never feel lost or overwhelmed.",
  },
  {
    question: "How is online coaching different from in-person training?",
    answer:
      "Online coaching gives you the same level of programming sophistication and personal attention—just delivered through our private app instead of in person. You get custom workouts with video demos, weekly check-ins via video call, and direct messaging access to me. Many clients actually prefer the flexibility of training on their own schedule.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "There are no long-term contracts. All plans are month-to-month, and you can cancel anytime with 30 days' notice. I believe in earning your business every month through results, not locking you in with fine print.",
  },
  {
    question: "Do you work with people who have injuries or health conditions?",
    answer:
      "Yes. I hold a NASM Corrective Exercise Specialization and have extensive experience working around injuries, post-surgical rehabilitation, and chronic conditions. I work closely with your physician or physical therapist to ensure your program is safe and effective.",
  },
  {
    question: "How quickly will I see results?",
    answer:
      "Most clients notice significant improvements in energy, strength, and how their clothes fit within the first 3-4 weeks. Visible body composition changes typically appear around weeks 6-8. Full transformations—the kind you see in my results section—usually take 12-20 weeks of consistent work.",
  },
];

function FAQItem({
  faq,
  index,
  open,
  toggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  open: boolean;
  toggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border border-dark-border rounded-xl overflow-hidden hover:border-accent/20 transition-colors"
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="font-semibold text-base pr-4">{faq.question}</span>
        <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
          {open ? (
            <Minus size={16} className="text-accent" />
          ) : (
            <Plus size={16} className="text-accent" />
          )}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-muted text-sm leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="faq" className="py-24 lg:py-32 bg-dark-card" ref={ref}>
      <div className="max-w-3xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Questions?{" "}
            <span className="gradient-text">Answered.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {inView &&
            faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                open={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
