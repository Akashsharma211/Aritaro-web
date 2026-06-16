import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPublishedServices } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent pricing for enterprise cybersecurity services and penetration testing.",
};

export default async function PricingPage() {
  await initApp();
  const services = await getPublishedServices();

  const features = [
    "Dedicated security analyst",
    "Executive & technical reports",
    "Remediation guidance",
    "30-day retest included",
    "Client portal access",
    "Priority support",
  ];

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Pricing</h1>
          <p className="mt-4 text-lg text-slate-400">
            Transparent, enterprise-grade security services with no hidden fees
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <Card key={service._id.toString()} className="flex flex-col">
              <CardHeader>
                <CardTitle>{service.name}</CardTitle>
                <CardDescription>{service.shortDescription}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <div className="mb-6">
                  <span className="text-3xl font-bold text-cyan-400">
                    ${service.price.toLocaleString()}
                  </span>
                  <span className="text-slate-500"> / assessment</span>
                </div>
                <ul className="mb-8 flex-1 space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                      <CheckCircle className="h-4 w-4 text-cyan-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${service.slug}`}>
                  <Button className="w-full">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400">Need a custom package?</p>
          <Link href="/contact">
            <Button variant="outline" className="mt-4">Contact Sales</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
