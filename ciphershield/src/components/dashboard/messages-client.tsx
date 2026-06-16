"use client";

import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { sendMessage } from "@/actions/message.actions";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
  _id: string;
  content: string;
  sender: { _id: string; name: string; role: string };
  receiver: { _id: string; name: string };
  isRead: boolean;
  createdAt: string;
}

export function MessagesClient({
  otherUserId,
  currentUserId,
}: {
  otherUserId: string;
  currentUserId: string;
}) {
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data, refetch, isLoading } = useQuery({
    queryKey: ["messages", otherUserId],
    queryFn: async () => {
      const res = await fetch(`/api/messages?userId=${otherUserId}`);
      const json = await res.json();
      return json.messages as Message[];
    },
    refetchInterval: 5000,
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [data]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSending(true);

    const formData = new FormData();
    formData.set("receiverId", otherUserId);
    formData.set("content", content);

    const result = await sendMessage(formData);
    setSending(false);

    if (!result.success) {
      toast.error(result.error);
      return;
    }

    setContent("");
    refetch();
  }

  return (
    <Card className="flex h-[calc(100vh-12rem)] flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {isLoading ? (
          <p className="text-center text-slate-500">Loading messages...</p>
        ) : data?.length === 0 ? (
          <p className="text-center text-slate-500">No messages yet. Start a conversation!</p>
        ) : (
          data?.map((msg) => {
            const isOwn = msg.sender._id === currentUserId;
            return (
              <div key={msg._id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[70%] rounded-lg px-4 py-2 ${
                    isOwn
                      ? "bg-cyan-600 text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {!isOwn && (
                    <p className="text-xs font-medium text-cyan-400 mb-1">{msg.sender.name}</p>
                  )}
                  <p className="text-sm">{msg.content}</p>
                  <p className={`mt-1 text-xs ${isOwn ? "text-cyan-200" : "text-slate-500"}`}>
                    {formatDateTime(msg.createdAt)}
                    {isOwn && msg.isRead && " · Read"}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-800 p-4">
        <Input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type your message..."
          disabled={sending}
        />
        <Button type="submit" disabled={sending || !content.trim()} size="icon">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
