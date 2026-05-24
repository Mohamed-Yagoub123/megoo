import { adminHeaders, MEGOO_API_BASE } from "./megooApiClient";

export type SupportMessage = {
  id: string;
  conversationId: string;
  from: "user" | "admin";
  text: string;
  createdAt: string;
};

export type ConversationRow = {
  id: string;
  role: "rider" | "driver";
  clientId: string;
  createdAt: string;
  updatedAt: string;
  lastMessage: SupportMessage | null;
  messageCount: number;
};

export async function fetchSupportConversations(): Promise<ConversationRow[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/support/conversations`, {
    headers: adminHeaders(),
  });
  if (!res.ok) throw new Error(`support list ${res.status}`);
  const data = (await res.json()) as { conversations: ConversationRow[] };
  return data.conversations;
}

export async function fetchSupportMessages(conversationId: string): Promise<SupportMessage[]> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/support/conversations/${conversationId}/messages`, {
    headers: adminHeaders(),
  });
  if (!res.ok) throw new Error(`messages ${res.status}`);
  const data = (await res.json()) as { messages: SupportMessage[] };
  return data.messages;
}

export async function postAdminReply(conversationId: string, text: string): Promise<SupportMessage> {
  const res = await fetch(`${MEGOO_API_BASE}/v1/support/conversations/${conversationId}/messages`, {
    method: "POST",
    headers: adminHeaders(true),
    body: JSON.stringify({ from: "admin", text }),
  });
  if (!res.ok) throw new Error(`reply ${res.status}`);
  const data = (await res.json()) as { message: SupportMessage };
  return data.message;
}
