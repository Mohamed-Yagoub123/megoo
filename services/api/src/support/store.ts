import { randomUUID } from "node:crypto";

export type SupportRole = "rider" | "driver";

export type SupportMessage = {
  id: string;
  conversationId: string;
  from: "user" | "admin";
  text: string;
  createdAt: string;
};

export type Conversation = {
  id: string;
  role: SupportRole;
  clientId: string;
  createdAt: string;
  updatedAt: string;
};

const conversations = new Map<string, Conversation>();
const messagesByConv = new Map<string, SupportMessage[]>();

export function bootstrapConversation(role: SupportRole, clientId: string): Conversation {
  const existing = [...conversations.values()].find((c) => c.role === role && c.clientId === clientId);
  if (existing) return existing;

  const id = randomUUID();
  const now = new Date().toISOString();
  const c: Conversation = { id, role, clientId, createdAt: now, updatedAt: now };
  conversations.set(id, c);
  messagesByConv.set(id, []);
  return c;
}

export function listConversations(): Conversation[] {
  return [...conversations.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getConversation(id: string): Conversation | undefined {
  return conversations.get(id);
}

export function appendMessage(conversationId: string, from: "user" | "admin", text: string): SupportMessage | null {
  const c = conversations.get(conversationId);
  if (!c) return null;
  const trimmed = text.trim();
  if (!trimmed) return null;

  const msg: SupportMessage = {
    id: randomUUID(),
    conversationId,
    from,
    text: trimmed,
    createdAt: new Date().toISOString(),
  };
  const arr = messagesByConv.get(conversationId) ?? [];
  arr.push(msg);
  messagesByConv.set(conversationId, arr);
  c.updatedAt = msg.createdAt;
  return msg;
}

export function getMessages(conversationId: string): SupportMessage[] {
  return [...(messagesByConv.get(conversationId) ?? [])];
}
