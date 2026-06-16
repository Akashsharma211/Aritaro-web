import { HeroSection, CertificationsRow } from "@/components/home/hero-section";
import { StatsSection } from "@/components/home/stats-section";
import { ServicesOverview, TestimonialsSection, CTASection } from "@/components/home/services-overview";
import { getPublishedServices } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";

export default async function HomePage() {
  await initApp();
  const services = await getPublishedServices();

  return (
    <>
      <HeroSection />
      <CertificationsRow />
      <StatsSection />
      <ServicesOverview services={JSON.parse(JSON.stringify(services))} />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
