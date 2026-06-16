import { MessagesClient } from "@/components/dashboard/messages-client";
import User from "@/models/User";
import { auth } from "@/lib/auth";
import { initApp } from "@/lib/init";

export default async function AdminMessagesPage() {
  const session = await auth();
  await initApp();

  const clients = await User.find({ role: "client" }).select("name email _id").lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Client Communication</h1>
      <p className="text-slate-400">Message clients and send updates</p>

      {clients.length === 0 ? (
        <p className="mt-8 text-slate-500">No clients registered yet.</p>
      ) : (
        <div className="mt-8">
          <p className="mb-4 text-sm text-slate-400">
            Messaging with: {clients[0].name} ({clients[0].email})
          </p>
          <MessagesClient
            otherUserId={clients[0]._id.toString()}
            currentUserId={session!.user.id}
          />
        </div>
      )}
    </div>
  );
}
