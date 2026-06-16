import type { Metadata } from "next";
import Link from "next/link";
import { Code, Globe, Cloud, Brain, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPublishedServices } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export const metadata: Metadata = {
  title: "Security Services",
  description: "Enterprise penetration testing, cloud security, and AI security assessment services.",
};

const iconMap: Record<string, React.ElementType> = {
  code: Code, globe: Globe, cloud: Cloud, brain: Brain,
};

export default async function ServicesPage() {
  await initApp();
  const services = await getPublishedServices();

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">Our Services</h1>
          <p className="mt-4 text-lg text-slate-400">
            Comprehensive security assessments to protect your critical digital assets
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Code;
            return (
              <Card key={service._id.toString()} className="group transition-all hover:border-cyan-500/50">
                <CardHeader>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10">
                    <Icon className="h-7 w-7 text-cyan-500" />
                  </div>
                  <CardTitle className="text-2xl">{service.name}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-2xl font-bold text-cyan-400">
                      From ${service.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-slate-500">{service.duration}</span>
                  </div>
                  <Link href={`/services/${service.slug}`}>
                    <Button className="gap-2">
                      View Details <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
