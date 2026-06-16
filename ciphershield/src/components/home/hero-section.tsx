"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden hero-gradient grid-pattern">
      <div className="container mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
              <Shield className="h-4 w-4" />
              Enterprise Cybersecurity Platform
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            Secure Your Digital{" "}
            <span className="gradient-text">Future</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 md:text-xl"
          >
            CipherShield delivers world-class penetration testing, cloud security assessments,
            and AI security services to protect your organization from evolving cyber threats.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/free-audit">
              <Button size="lg" className="gap-2">
                Get Free Security Audit
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="lg">Explore Services</Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
          >
            {["OWASP Certified", "ISO 27001", "SOC 2 Compliant", "CREST Accredited"].map((cert) => (
              <span key={cert} className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-cyan-500" />
                {cert}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CertificationsRow() {
  const certs = ["OWASP", "CREST", "ISO 27001", "SOC 2", "PCI DSS", "NIST"];
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <p className="mb-8 text-center text-sm uppercase tracking-widest text-slate-500">
          Trusted Certifications & Standards
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {certs.map((cert) => (
            <div
              key={cert}
              className="rounded-lg border border-slate-800 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-400"
            >
              {cert}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
