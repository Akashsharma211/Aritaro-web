"use client";

import { Button } from "@/components/ui/button";
import { markAllNotificationsRead } from "@/actions/message.actions";
import { useRouter } from "next/navigation";

export function MarkAllReadButton() {
  const router = useRouter();

  async function handleClick() {
    await markAllNotificationsRead();
    router.refresh();
  }

  return (
    <Button variant="outline" size="sm" onClick={handleClick}>
      Mark all as read
    </Button>
  );
}
