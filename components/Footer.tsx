'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, Linkedin, Twitter, Github } from 'lucide-react';
import { Logo } from '@/components/Logo';

const footerLinks = {
  Services: [
    { label: 'SaaS Development', href: '#services' },
    { label: 'Web Development', href: '#services' },
    { label: 'CRM Solutions', href: '#services' },
    { label: 'ERP Systems', href: '#services' },
  ],
  Company: [
    { label: 'About Us', href: '#why-us' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-foreground">
      <div className="absolute inset-0 grid-pattern opacity-5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-16 md:grid-cols-4 lg:grid-cols-5 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="rounded-xl bg-white/5 p-3 inline-block">
              <Logo textClassName="text-white" />
            </div>
            <p className="mt-4 max-w-sm text-sm text-white/60">
              Enterprise-grade SaaS, web development, CRM and ERP solutions.
              Headquartered in London, serving businesses worldwide.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-2 text-sm text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>4-6 Greatorex Street, London, England, E1 5NF</span>
              </div>
              <a
                href="mailto:info@syntrixinnovationsltd"
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>info@syntrixinnovationsltd</span>
              </a>
              <a
                href="tel:+447480298966"
                className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>+44 7480 298966</span>
              </a>
            </div>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/70 transition-all hover:bg-primary hover:text-white"
                  aria-label="Social media link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-white">{heading}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 sm:flex-row">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Syntrix Innovations Ltd. All rights reserved.
          </p>
          <p className="text-sm text-white/50">
            Registered in England &amp; Wales
          </p>
        </div>
      </div>
    </footer>
  );
}
