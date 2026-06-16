"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Globe, Cloud, Brain, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ElementType> = {
  code: Code,
  globe: Globe,
  cloud: Cloud,
  brain: Brain,
};

interface Service {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  icon: string;
}

export function ServicesOverview({ services }: { services: Service[] }) {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Our Security Services
          </h2>
          <p className="mt-4 text-slate-400">
            Comprehensive security assessments tailored to protect your critical assets
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Code;
            return (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full transition-all hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/5">
                  <CardHeader>
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                      <Icon className="h-6 w-6 text-cyan-500" />
                    </div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <CardDescription>{service.shortDescription}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-2xl font-bold text-cyan-400">
                      ${service.price.toLocaleString()}
                    </p>
                    <Link href={`/services/${service.slug}`}>
                      <Button variant="ghost" className="gap-2 p-0 group-hover:text-cyan-400">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "CipherShield identified critical vulnerabilities in our API infrastructure that our internal team missed. Their report was thorough and actionable.",
      author: "Sarah Chen",
      role: "CTO, FinTech Solutions",
    },
    {
      quote: "The cloud security assessment saved us from a potential data breach. Professional, thorough, and delivered on time.",
      author: "Michael Rodriguez",
      role: "CISO, HealthTech Inc",
    },
    {
      quote: "Their AI penetration testing uncovered prompt injection vulnerabilities in our LLM application before launch. Highly recommended.",
      author: "David Park",
      role: "VP Engineering, AI Startup",
    },
  ];

  return (
    <section className="border-y border-slate-800 bg-slate-900/30 py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-white md:text-4xl">
          What Our Clients Say
        </h2>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <p className="text-slate-300 italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-6">
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-12 text-center md:p-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to Secure Your Organization?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Get a free security assessment and discover vulnerabilities before attackers do.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/free-audit">
              <Button size="lg">Request Free Audit</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Contact Sales</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
