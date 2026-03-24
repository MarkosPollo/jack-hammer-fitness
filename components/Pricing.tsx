"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check, Zap } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$199",
    period: "/mo",
    description: "Perfect for building a strong foundation with expert guidance.",
    features: [
      "Personalized workout program",
      "Monthly program updates",
      "Nutrition guidelines PDF",
      "Email support (48hr response)",
      "Access to training app",
      "Monthly progress check-in",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Elite",
    price: "$399",
    period: "/mo",
    description: "The most popular choice for serious transformation seekers.",
    features: [
      "Everything in Starter, plus:",
      "Weekly program adjustments",
      "Custom macro-based meal plan",
      "Weekly 30-min video check-in",
      "Priority messaging (12hr response)",
      "Supplement protocol",
      "Bi-weekly body composition scan",
      "Private community access",
    ],
    cta: "Start Transforming",
    highlighted: true,
  },
  {
    name: "VIP",
    price: "$799",
    period: "/mo",
    description: "White-glove service for executives and athletes who demand the best.",
    features: [
      "Everything in Elite, plus:",
      "Unlimited program adjustments",
      "Daily check-ins via private app",
      "2x weekly video calls",
      "Direct phone access to Alex",
      "Travel workout plans",
      "Restaurant menu navigation",
      "Quarterly in-person session (NYC)",
      "Recovery & sleep optimization",
    ],
    cta: "Apply for VIP",
    highlighted: false,
  },
];

export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-dark" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Invest in{" "}
            <span className="gradient-text">Your Transformation</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            No contracts. No hidden fees. Cancel anytime. Your results are my
            reputation—I earn your business every single month.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                tier.highlighted
                  ? "bg-dark-card border-2 border-accent shadow-2xl shadow-accent/10 scale-[1.02] lg:scale-105"
                  : "bg-dark-card border border-dark-border hover:border-accent/20"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-dark text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5">
                  <Zap size={12} />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black">{tier.price}</span>
                  <span className="text-muted text-lg">{tier.period}</span>
                </div>
                <p className="text-muted text-sm mt-3">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check
                      size={16}
                      className={`mt-0.5 flex-shrink-0 ${
                        tier.highlighted ? "text-accent" : "text-muted"
                      }`}
                    />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block text-center font-bold py-3.5 rounded-xl transition-all duration-300 ${
                  tier.highlighted
                    ? "bg-accent hover:bg-accent-hover text-dark hover:shadow-lg hover:shadow-accent/25"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
