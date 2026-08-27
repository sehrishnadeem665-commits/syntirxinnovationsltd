'use client';

import { Database, Workflow, BarChart3, Smartphone, Webhook, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const solutions = [
  {
    icon: Database,
    title: 'Data & Analytics',
    description: 'Turn raw data into decisions with real-time dashboards, reporting tools, and business intelligence integrations.',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description: 'Eliminate manual work with automated workflows, intelligent routing, and third-party API integrations.',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Custom dashboards and KPI tracking that give leadership teams real-time visibility into operations.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Every product we build is responsive and touch-optimised, delivering a native experience on any device.',
  },
  {
    icon: Webhook,
    title: 'API Integrations',
    description: 'Connect your existing tools — Stripe, Xero, HubSpot, Slack — into a single, cohesive ecosystem.',
  },
  {
    icon: Lock,
    title: 'Compliance & Security',
    description: 'GDPR-ready systems with role-based access control, audit trails, and data encryption at rest and in transit.',
  },
];

export function Solutions() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="solutions" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn('reveal text-center', isVisible && 'is-visible')}>
          <Badge variant="secondary" className="mb-4 border-accent/20 bg-accent/5 text-accent">
            Solutions
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything your business needs to scale
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Beyond core development, we provide the infrastructure and tools
            that make your software work harder for your business.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.title}
                className={cn(
                  'group flex gap-4 rounded-2xl border border-border bg-white p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 reveal',
                  isVisible && 'is-visible'
                )}
                style={{ transitionDelay: isVisible ? `${index * 70}ms` : '0ms' }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-primary transition-all duration-300 group-hover:from-primary group-hover:to-accent group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{solution.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{solution.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
