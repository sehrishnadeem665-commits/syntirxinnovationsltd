'use client';

import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    quote:
      'Syntrix rebuilt our CRM from scratch and it transformed how our sales team operates. We saw a 40% increase in pipeline velocity within three months.',
    author: 'James Whitfield',
    role: 'COO, Meridian Logistics',
    initials: 'JW',
  },
  {
    quote:
      'The SaaS platform they built for us handles 50,000+ users without breaking a sweat. Their architecture decisions were spot on from day one.',
    author: 'Sarah Chen',
    role: 'CTO, FlowState Analytics',
    initials: 'SC',
  },
  {
    quote:
      'Our ERP integration was seamless. Syntrix understood our business processes better than we did and delivered a system that actually fits.',
    author: 'Michael Okafor',
    role: 'Operations Director, Northgate Retail',
    initials: 'MO',
  },
];

export function Testimonials() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="testimonials" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn('reveal text-center', isVisible && 'is-visible')}>
          <Badge variant="secondary" className="mb-4 border-primary/20 bg-primary/5 text-primary">
            Client stories
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Trusted by businesses that grow
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We measure our success by the results we deliver. Here&apos;s what our
            clients say about working with us.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.author}
              className={cn(
                'relative overflow-hidden border-border transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 reveal',
                isVisible && 'is-visible'
              )}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
            >
              <CardContent className="p-6 lg:p-8">
                <Quote className="h-8 w-8 text-primary/20" />
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="mt-4 text-foreground leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
