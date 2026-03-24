"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer Walsh",
    role: "CEO, Meridian Capital",
    avatar: "JW",
    stars: 5,
    text: "I've worked with trainers at Equinox, SoulCycle coaches, boutique studios—none of them come close to Alex. His programming is on another level. I'm in the best shape of my life at 45.",
  },
  {
    name: "Michael Torres",
    role: "Professional MMA Fighter",
    avatar: "MT",
    stars: 5,
    text: "Alex helped me cut weight for my title fight without losing power. His understanding of performance nutrition and periodization is world-class. I won that fight in round two.",
  },
  {
    name: "Emily Park",
    role: "Marketing Director",
    avatar: "EP",
    stars: 5,
    text: "After having my second kid, I couldn't even look at myself in the mirror. Four months with Alex and I'm stronger than I was in my twenties. He gave me my confidence back.",
  },
  {
    name: "Robert Kim",
    role: "Investment Banker",
    avatar: "RK",
    stars: 5,
    text: "I work 80-hour weeks. Alex built a program that fits my insane schedule and still delivers results. Down 30 lbs in five months while working at Goldman. That's not supposed to be possible.",
  },
  {
    name: "Amanda Foster",
    role: "Broadway Performer",
    avatar: "AF",
    stars: 5,
    text: "I need to perform eight shows a week and look camera-ready. Alex trains me for both strength and endurance without overtraining. He's not just a trainer—he's a strategist.",
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 lg:py-32 bg-dark-card" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            What My Clients{" "}
            <span className="gradient-text">Have to Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`bg-dark border border-dark-border rounded-2xl p-6 hover:border-accent/20 transition-all duration-300 ${
                i === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    className="text-accent fill-accent"
                  />
                ))}
              </div>

              <p className="text-white/80 text-sm leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-dark-border">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
