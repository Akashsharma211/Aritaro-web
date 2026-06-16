import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getAllEnrollments } from "@/actions/admin.actions";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const format = request.nextUrl.searchParams.get("format") || "csv";
  const enrollments = await getAllEnrollments();

  if (format === "csv") {
    const headers = ["ID", "Client", "Email", "Service", "Status", "Date"];
    const rows = enrollments.map((e) => [
      e._id.toString(),
      (e.user as unknown as { name: string })?.name || "",
      (e.user as unknown as { email: string })?.email || "",
      (e.service as unknown as { name: string })?.name || "",
      e.status,
      new Date(e.createdAt).toISOString(),
    ]);

    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=enrollments.csv",
      },
    });
  }

  return NextResponse.json({ enrollments });
}
