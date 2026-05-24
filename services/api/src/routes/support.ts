import type { Request, Response } from "express";
import { Router } from "express";

import { config } from "../config.js";
import * as store from "../support/store.js";
import { getIO } from "../socket/server.js";

export const supportRouter = Router();

function adminOk(req: Request): boolean {
  const t = req.headers["x-admin-token"];
  return typeof t === "string" && t.length > 0 && t === config.adminToken;
}

supportRouter.post("/bootstrap", (req: Request, res: Response) => {
  const role = req.body?.role;
  const clientId = req.body?.clientId;
  if (role !== "rider" && role !== "driver") {
    res.status(400).json({ error: "invalid role" });
    return;
  }
  if (typeof clientId !== "string" || clientId.length < 8) {
    res.status(400).json({ error: "invalid clientId" });
    return;
  }
  const c = store.bootstrapConversation(role, clientId);
  res.json({ conversationId: c.id });
});

supportRouter.get("/conversations", (req: Request, res: Response) => {
  if (!adminOk(req)) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  const list = store.listConversations().map((c) => {
    const msgs = store.getMessages(c.id);
    return {
      ...c,
      lastMessage: msgs.at(-1) ?? null,
      messageCount: msgs.length,
    };
  });
  res.json({ conversations: list });
});

supportRouter.get("/conversations/:id/messages", (req: Request, res: Response) => {
  const id = req.params.id;
  const conv = store.getConversation(id);
  if (!conv) {
    res.status(404).json({ error: "not found" });
    return;
  }

  const clientId = typeof req.query.clientId === "string" ? req.query.clientId : "";
  if (!adminOk(req) && clientId !== conv.clientId) {
    res.status(403).json({ error: "forbidden" });
    return;
  }

  res.json({ messages: store.getMessages(id) });
});

supportRouter.post("/conversations/:id/messages", (req: Request, res: Response) => {
  const id = req.params.id;
  const conv = store.getConversation(id);
  if (!conv) {
    res.status(404).json({ error: "not found" });
    return;
  }

  const text = typeof req.body?.text === "string" ? req.body.text : "";
  const from = req.body?.from === "admin" ? "admin" : "user";

  if (from === "admin") {
    if (!adminOk(req)) {
      res.status(401).json({ error: "unauthorized" });
      return;
    }
  } else {
    const clientId = typeof req.body?.clientId === "string" ? req.body.clientId : "";
    if (clientId !== conv.clientId) {
      res.status(403).json({ error: "forbidden" });
      return;
    }
  }

  const msg = store.appendMessage(id, from, text);
  if (!msg) {
    res.status(400).json({ error: "empty message" });
    return;
  }

  try {
    getIO().to(`support:${id}`).emit("support:new_message", msg);
  } catch {
    // Socket may not be ready in tests
  }

  res.json({ message: msg });
});
