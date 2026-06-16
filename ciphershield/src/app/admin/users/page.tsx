import { getAllUsers } from "@/actions/admin.actions";
import { UsersTable } from "@/components/admin/users-table";

export default async function AdminUsersPage() {
  const { users } = await getAllUsers();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">User Management</h1>
      <p className="text-slate-400">{users.length} registered users</p>
      <div className="mt-8">
        <UsersTable users={JSON.parse(JSON.stringify(users))} />
      </div>
    </div>
  );
}
