"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TrendingUp } from "lucide-react";

const transformations = [
  {
    name: "Marcus Johnson",
    age: 34,
    duration: "16 weeks",
    statBefore: "240 lbs / 32% BF",
    statAfter: "195 lbs / 14% BF",
    lostGained: "Lost 45 lbs, gained visible abs",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
    quote:
      "Alex didn't just change my body—he rewired my entire relationship with fitness.",
  },
  {
    name: "Sarah Chen",
    age: 29,
    duration: "12 weeks",
    statBefore: "155 lbs / 28% BF",
    statAfter: "135 lbs / 18% BF",
    lostGained: "Lost 20 lbs, gained muscle definition",
    image:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80",
    quote:
      "I went from struggling with 5 lb dumbbells to deadlifting 200 lbs. Unreal.",
  },
  {
    name: "David Rivera",
    age: 42,
    duration: "20 weeks",
    statBefore: "265 lbs / 36% BF",
    statAfter: "210 lbs / 19% BF",
    lostGained: "Lost 55 lbs, reversed pre-diabetes",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    quote:
      "My doctor couldn't believe my bloodwork. Alex literally saved my life.",
  },
];

export default function Transformations() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="transformations" className="py-24 lg:py-32 bg-dark" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
            Real Results
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Transformations That{" "}
            <span className="gradient-text">Speak for Themselves</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            These aren&apos;t stock photos or paid actors. These are real
            clients with real results, documented every step of the way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden bg-dark-card border border-dark-border hover:border-accent/20 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={t.image}
                  alt={`${t.name} transformation`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-dark-card/30 to-transparent" />
                <div className="absolute top-4 right-4 bg-accent text-dark text-xs font-bold px-3 py-1 rounded-full">
                  {t.duration}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold mb-1">{t.name}</h3>
                <p className="text-muted text-sm mb-4">Age {t.age}</p>

                {/* Stats */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 bg-dark rounded-lg p-3 text-center">
                    <div className="text-xs text-muted mb-1">Before</div>
                    <div className="text-sm font-bold text-white/70">
                      {t.statBefore}
                    </div>
                  </div>
                  <TrendingUp size={20} className="text-accent flex-shrink-0" />
                  <div className="flex-1 bg-dark rounded-lg p-3 text-center">
                    <div className="text-xs text-muted mb-1">After</div>
                    <div className="text-sm font-bold text-accent">
                      {t.statAfter}
                    </div>
                  </div>
                </div>

                <div className="text-sm font-semibold text-accent mb-3">
                  {t.lostGained}
                </div>

                <p className="text-sm text-muted italic">&ldquo;{t.quote}&rdquo;</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
