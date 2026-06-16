"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitQuote } from "@/actions/contact.actions";
import { toast } from "sonner";

interface QuoteFormProps {
  serviceSlug?: string;
  services?: { slug: string; name: string }[];
}

export function QuoteForm({ serviceSlug, services = [] }: QuoteFormProps) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await submitQuote(new FormData(e.currentTarget));
    setLoading(false);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(result.message);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" />
        </div>
      </div>
      <div>
        <Label htmlFor="service">Service</Label>
        <select
          id="service"
          name="service"
          required
          defaultValue={serviceSlug || ""}
          className="flex h-10 w-full rounded-md border border-slate-700 bg-slate-900/50 px-3 py-2 text-sm text-slate-100"
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="message">Requirements</Label>
        <Textarea id="message" name="message" rows={4} required placeholder="Describe your security needs..." />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Request Quote"}
      </Button>
    </form>
  );
}
