import { getPublishedServices } from "@/actions/admin.actions";
import { initApp } from "@/lib/init";
import { EnrollForm } from "@/components/dashboard/enroll-form";

export default async function EnrollPage() {
  await initApp();
  const services = await getPublishedServices();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Enroll in a Service</h1>
      <p className="mt-1 text-slate-400">Select a security service and submit your requirements.</p>
      <div className="mt-8">
        <EnrollForm services={JSON.parse(JSON.stringify(services))} />
      </div>
    </div>
  );
}
