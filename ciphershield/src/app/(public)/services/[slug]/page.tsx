import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuoteForm } from "@/components/forms/quote-form";
import { getServiceBySlug, getPublishedServices } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";
import { generateJsonLd } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  await initApp();
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  await initApp();
  const [service, services] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedServices(),
  ]);

  if (!service) notFound();

  const jsonLd = generateJsonLd("Service", {
    name: service.name,
    description: service.description,
    provider: { "@type": "Organization", name: "CipherShield" },
  });

  const sections = [
    { title: "Methodology", items: service.methodology },
    { title: "Scope", items: service.scope },
    { title: "Deliverables", items: service.deliverables },
    { title: "Standards Followed", items: service.standards },
    { title: "Sample Findings", items: service.sampleFindings },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold text-white md:text-5xl">{service.name}</h1>
            <p className="mt-4 text-xl text-cyan-400">
              From ${service.price.toLocaleString()} · {service.duration}
            </p>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed">{service.overview}</p>

            <div className="mt-16 space-y-12">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
                  <ul className="mt-4 space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-slate-400">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {service.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-white">FAQs</h2>
                  <div className="mt-6 space-y-4">
                    {service.faqs.map((faq) => (
                      <Card key={faq.question}>
                        <CardHeader>
                          <CardTitle className="text-base">{faq.question}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-400">{faq.answer}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-16">
              <h2 className="text-2xl font-semibold text-white">Request a Quote</h2>
              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
                <QuoteForm
                  serviceSlug={service.slug}
                  services={services.map((s) => ({ slug: s.slug, name: s.name }))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
