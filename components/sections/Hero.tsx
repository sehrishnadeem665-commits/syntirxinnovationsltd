'use client';

import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-32"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-60" />
      {/* Gradient orbs */}
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
      <div className="absolute top-20 -left-40 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl animate-pulse-glow" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Badge
            variant="secondary"
            className="mb-6 animate-fade-in border-primary/20 bg-primary/5 text-primary px-4 py-1.5"
          >
            <Sparkles className="mr-1.5 h-3.5 w-3.5" />
            Enterprise Software &amp; Cloud Solutions
          </Badge>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl animate-fade-in-up">
            Build the software that{' '}
            <span className="gradient-text">scales your business</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in-up [animation-delay:100ms] opacity-0 [animation-fill-mode:forwards]">
            We design and engineer SaaS platforms, custom web applications, CRM
            and ERP systems that help ambitious companies work smarter and grow
            faster.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
            <Button
              asChild
              size="lg"
              className="h-12 px-8 text-base bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25"
            >
              <Link href="#contact">
                Start a project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base"
            >
              <Link href="#services">
                <Play className="mr-2 h-4 w-4" />
                Explore services
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground animate-fade-in [animation-delay:400ms] opacity-0 [animation-fill-mode:forwards]">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-success" />
              Trusted by 80+ businesses
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-success" />
              10+ years combined experience
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-success" />
              London-based team
            </div>
          </div>
        </div>

        {/* Floating dashboard mockup */}
        <div className="relative mx-auto mt-16 max-w-5xl animate-fade-in-up [animation-delay:300ms] opacity-0 [animation-fill-mode:forwards]">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 blur-2xl" />
          <div className="relative rounded-2xl border border-border bg-white shadow-2xl shadow-primary/10 overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <div className="ml-3 hidden flex-1 items-center rounded-md bg-white px-3 py-1 text-xs text-muted-foreground sm:flex">
                app.syntrixinnovations.com/dashboard
              </div>
            </div>
            {/* Dashboard content */}
            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-4">
                <p className="text-xs font-medium text-muted-foreground">Active Users</p>
                <p className="mt-1 text-2xl font-bold text-foreground">12,847</p>
                <div className="mt-2 flex items-end gap-1 h-10">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-primary/30"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-gradient-to-br from-accent/5 to-primary/5 p-4">
                <p className="text-xs font-medium text-muted-foreground">Revenue</p>
                <p className="mt-1 text-2xl font-bold text-foreground">£482K</p>
                <div className="mt-2 flex items-end gap-1 h-10">
                  {[30, 50, 70, 60, 85, 75, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-accent/40"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-4">
                <p className="text-xs font-medium text-muted-foreground">Conversion</p>
                <p className="mt-1 text-2xl font-bold text-foreground">8.3%</p>
                <div className="mt-2 flex items-end gap-1 h-10">
                  {[60, 55, 70, 50, 65, 80, 75].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-success/40"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -right-4 -bottom-4 hidden rounded-xl border border-border bg-white px-4 py-3 shadow-xl animate-float sm:block">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
                <Sparkles className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">99.9% uptime</p>
                <p className="text-[10px] text-muted-foreground">All systems running</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
