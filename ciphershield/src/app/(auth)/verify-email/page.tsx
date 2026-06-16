"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Shield, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { verifyEmail } from "@/actions/auth.actions";

function VerifyContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    token ? "loading" : "error"
  );
  const [message, setMessage] = useState(
    token ? "" : "Invalid verification link"
  );

  useEffect(() => {
    if (!token) return;

    verifyEmail(token).then((result) => {
      if (result.success) {
        setStatus("success");
        setMessage(result.message || "Email verified!");
      } else {
        setStatus("error");
        setMessage(result.error || "Verification failed");
      }
    });
  }, [token]);

  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <Shield className="mx-auto mb-4 h-8 w-8 text-cyan-500" />
        <CardTitle>Email Verification</CardTitle>
      </CardHeader>
      <CardContent>
        {status === "loading" && <p className="text-slate-400">Verifying your email...</p>}
        {status === "success" && (
          <>
            <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-500" />
            <p className="text-slate-300">{message}</p>
            <Link href="/login"><Button className="mt-6">Sign In</Button></Link>
          </>
        )}
        {status === "error" && (
          <>
            <XCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />
            <p className="text-red-400">{message}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 grid-pattern">
      <Suspense fallback={<p className="text-slate-400">Loading...</p>}>
        <VerifyContent />
      </Suspense>
    </div>
  );
}
