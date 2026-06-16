import Link from "next/link";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { href: "/services/api-penetration-testing", label: "API Penetration Testing" },
    { href: "/services/web-application-penetration-testing", label: "Web App Testing" },
    { href: "/services/cloud-security-assessment", label: "Cloud Security" },
    { href: "/services/ai-penetration-testing", label: "AI Security Testing" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  resources: [
    { href: "/resources", label: "Downloads" },
    { href: "/free-audit", label: "Free Security Audit" },
    { href: "/pricing", label: "Pricing" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="h-7 w-7 text-cyan-500" />
              <span className="text-lg font-bold text-white">
                Cipher<span className="text-cyan-500">Shield</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Enterprise-grade cybersecurity services protecting organizations worldwide from evolving digital threats.
            </p>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-cyan-500" /> contact@ciphershield.com</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-cyan-500" /> +1 (555) 123-4567</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan-500" /> San Francisco, CA</p>
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white capitalize">
                {key}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CipherShield. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy" className="hover:text-cyan-400">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cyan-400">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
