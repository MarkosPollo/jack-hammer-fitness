"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="cta" className="relative py-24 lg:py-32 bg-dark overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-6 block">
            Take the First Step
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            Ready to{" "}
            <span className="gradient-text">Transform?</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Your free consultation is the first step toward the body you&apos;ve
            always wanted. No commitment, no pressure—just an honest
            conversation about your goals and how we&apos;ll crush them together.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:flex-1 bg-dark-card border border-dark-border rounded-xl px-5 py-4 text-white placeholder-muted/60 focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all text-base"
              required
            />
            <button
              type="submit"
              className="w-full sm:w-auto group bg-accent hover:bg-accent-hover text-dark font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-accent/30 flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Book Free Consult
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>

          <p className="text-muted/50 text-xs mt-4">
            Free 30-minute consultation. No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
