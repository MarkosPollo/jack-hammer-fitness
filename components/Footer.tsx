"use client";

import { Instagram, Youtube, Twitter, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  {
    title: "Training",
    links: [
      { label: "1:1 Personal Training", href: "#services" },
      { label: "Online Coaching", href: "#services" },
      { label: "Nutrition Planning", href: "#services" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Alex", href: "#about" },
      { label: "Results", href: "#transformations" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Free Consultation", href: "#cta" },
      { label: "Instagram", href: "#" },
      { label: "YouTube", href: "#" },
      { label: "Contact", href: "#cta" },
    ],
  },
];

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Mail, href: "#cta", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto section-padding py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-black text-dark text-lg">
                AM
              </div>
              <span className="text-lg font-bold tracking-tight">
                ALEX MERCER
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-sm">
              Elite personal training built on military discipline, cutting-edge
              science, and an unwavering commitment to your results.
            </p>
            <div className="space-y-2 text-sm text-muted">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-accent" />
                <span>Manhattan, New York City</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-accent" />
                <span>(212) 555-0147</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-accent" />
                <span>alex@alexmercerfitness.com</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-4 text-white">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} Alex Mercer Fitness. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 bg-white/5 hover:bg-accent/10 rounded-lg flex items-center justify-center text-muted hover:text-accent transition-all"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
