'use client';

import { ShieldCheck, Zap, GitBranch, LifeBuoy, Layers, Gauge } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: ShieldCheck,
    title: 'Security-first approach',
    description: 'Enterprise-grade security baked into every layer — encryption, access control, and compliance from day one.',
  },
  {
    icon: Zap,
    title: 'Rapid delivery',
    description: 'Agile sprints with continuous deployment. We ship working software early and iterate based on real feedback.',
  },
  {
    icon: GitBranch,
    title: 'Scalable architecture',
    description: 'Cloud-native systems designed to handle growth. From 100 to 100,000 users without re-engineering.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing support',
    description: 'We don\'t just build and leave. Dedicated maintenance, monitoring, and feature development post-launch.',
  },
  {
    icon: Layers,
    title: 'Full-stack expertise',
    description: 'Frontend, backend, infrastructure, and DevOps — one team that owns the entire technical stack.',
  },
  {
    icon: Gauge,
    title: 'Performance obsessed',
    description: 'Sub-second load times, optimised queries, and 99.9% uptime. Speed is a feature, not an afterthought.',
  },
];

export function WhyUs() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="why-us" className="relative overflow-hidden bg-secondary/40 py-20 lg:py-32">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn('reveal', isVisible && 'is-visible')}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: heading */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Badge variant="secondary" className="mb-4 border-primary/20 bg-primary/5 text-primary">
                Why choose us
              </Badge>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Engineering excellence you can rely on
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We combine deep technical expertise with business understanding.
                Every project is treated as a partnership — your success is our
                success.
              </p>

              <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Our promise</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Transparent communication, on-time delivery, and code
                      you own. No vendor lock-in, no surprises.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: features grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className={cn(
                      'group rounded-2xl border border-border bg-white p-6 transition-all duration-500 hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30 reveal',
                      isVisible && 'is-visible'
                    )}
                    style={{ transitionDelay: isVisible ? `${index * 60}ms` : '0ms' }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
