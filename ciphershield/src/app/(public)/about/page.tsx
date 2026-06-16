import type { Metadata } from "next";
import { CTASection } from "@/components/home/services-overview";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about CipherShield — enterprise cybersecurity experts protecting organizations worldwide.",
};

export default function AboutPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-white md:text-5xl">About CipherShield</h1>
          <p className="mt-6 text-lg text-slate-400 leading-relaxed">
            CipherShield is a leading enterprise cybersecurity services provider dedicated to protecting
            organizations from evolving digital threats. Founded by seasoned security professionals with
            decades of combined experience, we deliver world-class penetration testing, cloud security
            assessments, and AI security services.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-white">Our Mission</h2>
              <p className="mt-3 text-slate-400">
                To empower organizations with proactive security intelligence, enabling them to identify
                and remediate vulnerabilities before they can be exploited.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Our Vision</h2>
              <p className="mt-3 text-slate-400">
                A world where every organization, regardless of size, has access to enterprise-grade
                security testing and protection.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-white">Why Choose Us</h2>
            <ul className="mt-6 space-y-4">
              {[
                "Certified security professionals with OWASP, CREST, and ISO credentials",
                "Comprehensive methodology aligned with industry standards",
                "Actionable reports with clear remediation guidance",
                "Dedicated client portal for real-time project tracking",
                "Post-assessment support and retesting included",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-400">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <CTASection />
    </div>
  );
}
