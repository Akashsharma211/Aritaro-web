import Service from "@/models/Service";
import { initApp } from "@/lib/init";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function AdminServicesPage() {
  await initApp();
  const services = await Service.find().sort({ name: 1 }).lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Service Management</h1>
      <p className="text-slate-400">Manage platform security services</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service._id.toString()}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">{service.name}</CardTitle>
              <Badge variant={service.isPublished ? "success" : "secondary"}>
                {service.isPublished ? "Published" : "Draft"}
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-400">{service.shortDescription}</p>
              <p className="mt-2 text-lg font-bold text-cyan-400">
                ${service.price.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
