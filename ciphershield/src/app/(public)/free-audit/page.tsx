import type { Metadata } from "next";
import { Shield, CheckCircle } from "lucide-react";
import { AuditForm } from "@/components/forms/audit-form";

export const metadata: Metadata = {
  title: "Free Security Audit",
  description: "Get a complimentary security assessment for your organization from CipherShield experts.",
};

export default function FreeAuditPage() {
  const benefits = [
    "External attack surface analysis",
    "Basic vulnerability scan",
    "Security posture review",
    "Priority recommendations",
    "No obligation consultation",
  ];

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-400">
              <Shield className="h-4 w-4" />
              Limited Time Offer
            </div>
            <h1 className="text-4xl font-bold text-white md:text-5xl">
              Free Security Audit
            </h1>
            <p className="mt-4 text-lg text-slate-400">
              Discover vulnerabilities in your digital infrastructure before attackers do.
              Our experts will provide a complimentary security assessment tailored to your organization.
            </p>
            <ul className="mt-8 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="h-5 w-5 text-cyan-500" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-8">
            <h2 className="text-xl font-semibold text-white">Request Your Free Audit</h2>
            <div className="mt-6">
              <AuditForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
