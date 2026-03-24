"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Dumbbell, Monitor, Apple } from "lucide-react";

const services = [
  {
    icon: Dumbbell,
    title: "1:1 Personal Training",
    description:
      "Hands-on, in-person sessions at our private Manhattan studio. Every workout is custom-programmed for your goals, with real-time form correction and motivation that pushes you past what you thought was possible.",
    price: "From $150/session",
    features: [
      "Custom workout programming",
      "Real-time form correction",
      "Body composition tracking",
      "Private studio access",
    ],
  },
  {
    icon: Monitor,
    title: "Online Coaching",
    description:
      "For those who want elite-level programming without geographic limits. You get a fully customized training plan, weekly video check-ins, and direct access to me via our private app—anywhere in the world.",
    price: "From $299/month",
    features: [
      "Personalized training app",
      "Weekly video check-ins",
      "Program adjustments on demand",
      "24/7 messaging support",
    ],
  },
  {
    icon: Apple,
    title: "Nutrition Planning",
    description:
      "Training is only half the equation. My nutrition protocols are built around your metabolism, preferences, and lifestyle. No fad diets—just sustainable, science-backed meal strategies that fuel performance.",
    price: "From $199/month",
    features: [
      "Macro-optimized meal plans",
      "Weekly plan adjustments",
      "Supplement guidance",
      "Restaurant & travel strategies",
    ],
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 lg:py-32 bg-dark-card" ref={ref}>
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 block">
            What I Offer
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Services Built for <span className="gradient-text">Results</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Three distinct paths to the body and performance level you deserve.
            Each one is fully personalized from day one.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-dark border border-dark-border rounded-2xl p-8 hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-orange-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon size={28} className="text-accent" />
              </div>

              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-dark-border">
                <span className="text-accent font-bold text-lg">
                  {service.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
