import { getAllEnrollments } from "@/actions/admin.actions";
import { EnrollmentsTable, ExportButtons } from "@/components/admin/enrollments-table";

export default async function AdminEnrollmentsPage() {
  const enrollments = await getAllEnrollments();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Enrollment Management</h1>
          <p className="text-slate-400">{enrollments.length} total enrollments</p>
        </div>
        <ExportButtons />
      </div>
      <div className="mt-8">
        <EnrollmentsTable enrollments={JSON.parse(JSON.stringify(enrollments))} />
      </div>
    </div>
  );
}
