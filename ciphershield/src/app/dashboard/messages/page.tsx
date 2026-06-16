import { auth } from "@/lib/auth";
import { getAdminForMessaging } from "@/actions/message.actions";
import { MessagesClient } from "@/components/dashboard/messages-client";

export default async function MessagesPage() {
  const session = await auth();
  const admin = await getAdminForMessaging();

  if (!admin) {
    return <p className="text-slate-500">Unable to load messaging. Please try again later.</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white">Messages</h1>
      <p className="mt-1 text-slate-400">Chat with your security analyst team</p>
      <div className="mt-6">
        <MessagesClient
          otherUserId={admin._id.toString()}
          currentUserId={session!.user.id}
        />
      </div>
    </div>
  );
}
