"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enrollInService } from "@/actions/enrollment.actions";
import { toast } from "sonner";

interface Service {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  duration: string;
}

export function EnrollForm({ services }: { services: Service[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    formData.set("serviceId", selected);
    const result = await enrollInService(formData);
    setLoading(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    toast.success(result.message);
    router.push(`/dashboard/enrollments/${result.enrollmentId}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label>Select Service</Label>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Card
              key={service._id}
              className={`cursor-pointer transition-all ${
                selected === service._id ? "border-cyan-500 ring-1 ring-cyan-500" : ""
              }`}
              onClick={() => setSelected(service._id)}
            >
              <CardHeader>
                <CardTitle className="text-base">{service.name}</CardTitle>
                <CardDescription>{service.shortDescription}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold text-cyan-400">
                  ${service.price.toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">{service.duration}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="requirements">Requirements & Scope Details</Label>
        <Textarea
          id="requirements"
          name="requirements"
          rows={6}
          required
          placeholder="Describe your infrastructure, scope, URLs, credentials access method, and any specific areas of concern..."
          className="mt-2"
        />
      </div>

      <Button type="submit" disabled={loading || !selected}>
        {loading ? "Submitting..." : "Submit Enrollment"}
      </Button>
    </form>
  );
}
