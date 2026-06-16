import { getContactRequests, getAuditRequests } from "@/actions/admin.actions";
import { ContactsManager } from "@/components/admin/contacts-manager";

export default async function AdminContactsPage() {
  const [contacts, audits] = await Promise.all([
    getContactRequests(),
    getAuditRequests(),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Contact Management</h1>
      <p className="text-slate-400">Manage contact forms, quotes, and audit requests</p>
      <div className="mt-8">
        <ContactsManager
          contacts={JSON.parse(JSON.stringify(contacts))}
          audits={JSON.parse(JSON.stringify(audits))}
        />
      </div>
    </div>
  );
}
