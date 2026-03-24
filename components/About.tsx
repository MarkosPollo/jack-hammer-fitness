"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Shield, Award, Users } from "lucide-react";

const credentials = [
  { icon: Shield, label: "NASM Certified Personal Trainer" },
  { icon: Award, label: "Military Fitness Specialist" },
  { icon: Users, label: "Elite Client Roster" },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24 lg:py-32 bg-dark" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                alt="Jack Hammer - Personal Trainer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-accent text-dark rounded-xl px-6 py-4 shadow-2xl shadow-accent/20">
              <div className="text-3xl font-black">12+</div>
              <div className="text-sm font-bold">Years Strong</div>
            </div>
            {/* Decorative border */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-accent/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
              About Me
            </span>
            <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-6">
              Meet{" "}
              <span className="gradient-text">Jack Hammer</span>
            </h2>
            <div className="space-y-4 text-muted leading-relaxed text-base">
              <p>
                After eight years in the United States Army, I learned one
                fundamental truth: discipline is the bridge between goals and
                accomplishments. When I transitioned to civilian life, I brought
                that same uncompromising standard to personal fitness.
              </p>
              <p>
                Over the past twelve years, I&apos;ve helped over 500 clients—from
                Fortune 500 executives to professional athletes—unlock
                transformations they never thought possible. My approach combines
                military-grade discipline with cutting-edge exercise science and
                individualized nutrition protocols.
              </p>
              <p>
                As a NASM-certified trainer with specializations in corrective
                exercise and performance enhancement, I don&apos;t do cookie-cutter
                programs. Every rep, every meal, every recovery day is
                engineered for your body, your goals, and your life.
              </p>
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="flex items-center gap-3 bg-dark-card border border-dark-border rounded-xl px-4 py-3"
                >
                  <cred.icon size={20} className="text-accent flex-shrink-0" />
                  <span className="text-sm font-medium text-white/80">
                    {cred.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
