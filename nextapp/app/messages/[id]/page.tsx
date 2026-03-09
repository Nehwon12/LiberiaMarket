import type { Metadata } from "next";
import { MessagesPage } from "@/components/pages/MessagesPage";

export const metadata: Metadata = { title: "Messages" };

interface Props { params: Promise<{ id: string }> }

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <MessagesPage threadId={id} />;
}
