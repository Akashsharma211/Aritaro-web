"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitAuditRequest } from "@/actions/contact.actions";
import { toast } from "sonner";

export function AuditForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await submitAuditRequest(new FormData(e.currentTarget));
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
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <Label htmlFor="email">Work Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" required />
        </div>
        <div>
          <Label htmlFor="website">Website URL</Label>
          <Input id="website" name="website" type="url" required placeholder="https://" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="industry">Industry</Label>
          <Input id="industry" name="industry" required />
        </div>
        <div>
          <Label htmlFor="employees">Company Size</Label>
          <select
            id="employees"
            name="employees"
            required
            className="flex h-10 w-full rounded-md border border-slate-700 bg-slate-900/50 px-3 py-2 text-sm text-slate-100"
          >
            <option value="">Select size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-1000">201-1000 employees</option>
            <option value="1000+">1000+ employees</option>
          </select>
        </div>
      </div>
      <div>
        <Label htmlFor="currentSecurity">Current Security Measures</Label>
        <Textarea id="currentSecurity" name="currentSecurity" rows={3} required placeholder="Describe your current security setup..." />
      </div>
      <div>
        <Label htmlFor="concerns">Security Concerns</Label>
        <Textarea id="concerns" name="concerns" rows={3} required placeholder="What are your main security concerns?" />
      </div>
      <Button type="submit" size="lg" disabled={loading}>
        {loading ? "Submitting..." : "Request Free Audit"}
      </Button>
    </form>
  );
}
