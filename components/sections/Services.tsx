'use client';

import Link from 'next/link';
import {
  Cloud,
  Code2,
  Users,
  Boxes,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Cloud,
    title: 'SaaS Platform Development',
    description:
      'Multi-tenant, cloud-native SaaS products built for scale. From subscription billing to role-based access, we handle the full stack.',
    features: ['Multi-tenant architecture', 'Subscription & billing', 'API-first design', 'Cloud deployment'],
    color: 'text-primary bg-primary/10',
    delay: '0ms',
  },
  {
    icon: Code2,
    title: 'Custom Web Development',
    description:
      'High-performance web applications engineered with modern frameworks. Fast, accessible, and built to grow with your business.',
    features: ['React & Next.js', 'Progressive web apps', 'Headless CMS', 'Performance optimised'],
    color: 'text-accent bg-accent/10',
    delay: '80ms',
  },
  {
    icon: Users,
    title: 'CRM Solutions',
    description:
      'Centralise your customer relationships. Custom CRM systems that integrate with your existing tools and automate your workflows.',
    features: ['Contact management', 'Sales pipeline', 'Workflow automation', 'Email integration'],
    color: 'text-success bg-success/10',
    delay: '160ms',
  },
  {
    icon: Boxes,
    title: 'ERP Systems',
    description:
      'Unify operations across finance, inventory, HR, and procurement. Enterprise resource planning tailored to your processes.',
    features: ['Inventory & supply chain', 'Financial management', 'HR & payroll', 'Real-time reporting'],
    color: 'text-warning bg-warning/10',
    delay: '240ms',
  },
];

export function Services() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="services" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={cn(
            'reveal',
            isVisible && 'is-visible'
          )}
        >
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4 border-primary/20 bg-primary/5 text-primary">
              What we do
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Full-cycle software development
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From concept to deployment, we deliver enterprise-grade software
              that drives real business outcomes.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className={cn(
                  'group relative overflow-hidden border-border transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 reveal',
                  isVisible && 'is-visible'
                )}
                style={{ transitionDelay: isVisible ? service.delay : '0ms' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-primary/5 group-hover:to-accent/5" />
                <CardHeader className="relative">
                  <div className={cn('flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110', service.color)}>
                    <Icon className="h-6 w-6" />
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <h3 className="text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary transition-all hover:gap-2"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
