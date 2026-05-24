import * as React from "react";
import { useTranslation } from "react-i18next";

import {
  type ConversationRow,
  type SupportMessage,
  fetchSupportConversations,
  fetchSupportMessages,
  postAdminReply,
} from "../lib/supportApi";

export function SupportChatPage() {
  const { t } = useTranslation();
  const [list, setList] = React.useState<ConversationRow[]>([]);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<SupportMessage[]>([]);
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const refreshList = React.useCallback(async () => {
    try {
      setError(null);
      const rows = await fetchSupportConversations();
      setList(rows);
    } catch (e) {
      setError(e instanceof Error ? e.message : "fetch failed");
    }
  }, []);

  const refreshMessages = React.useCallback(async (id: string) => {
    try {
      const msgs = await fetchSupportMessages(id);
      setMessages(msgs);
    } catch {
      /* keep prior */
    }
  }, []);

  React.useEffect(() => {
    void refreshList();
    const id = setInterval(() => void refreshList(), 4000);
    return () => clearInterval(id);
  }, [refreshList]);

  React.useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      return;
    }
    void refreshMessages(selectedId);
    const id = setInterval(() => void refreshMessages(selectedId), 2500);
    return () => clearInterval(id);
  }, [selectedId, refreshMessages]);

  const send = async () => {
    const text = draft.trim();
    if (!selectedId || !text) return;
    try {
      setError(null);
      await postAdminReply(selectedId, text);
      setDraft("");
      await refreshMessages(selectedId);
      await refreshList();
    } catch (e) {
      setError(e instanceof Error ? e.message : "send failed");
    }
  };

  return (
    <div className="admin-page admin-support-chat">
      <h1 className="admin-page__title">{t("page_support_chat_title")}</h1>
      <p className="admin-page__intro">{t("support_chat_intro")}</p>

      {error ? <p className="admin-support-chat__error">{error}</p> : null}

      <div className="admin-support-chat__split">
        <div className="admin-support-chat__list-wrap">
          <div className="admin-support-chat__list-head">{t("support_chat_threads")}</div>
          <div className="admin-support-chat__list">
            {list.length === 0 ? (
              <div className="admin-support-chat__empty">{t("support_chat_no_threads")}</div>
            ) : (
              list.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`admin-support-chat__thread${selectedId === c.id ? " admin-support-chat__thread--on" : ""}`}
                  onClick={() => setSelectedId(c.id)}
                >
                  <span className="admin-support-chat__thread-role">
                    {c.role === "rider" ? t("support_chat_role_rider") : t("support_chat_role_driver")}
                  </span>
                  <span className="admin-support-chat__thread-preview">
                    {c.lastMessage?.text ?? t("support_chat_no_preview")}
                  </span>
                  <span className="admin-support-chat__thread-meta">
                    {t("support_chat_msg_count", { count: c.messageCount })}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="admin-support-chat__pane">
          {!selectedId ? (
            <div className="admin-support-chat__empty-pane">{t("support_chat_select_thread")}</div>
          ) : (
            <>
              <div className="admin-support-chat__messages">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`admin-support-chat__bubble admin-support-chat__bubble--${m.from}`}
                  >
                    <div className="admin-support-chat__bubble-meta">
                      {m.from === "admin" ? t("support_chat_you_ops") : t("support_chat_user")}
                    </div>
                    <div>{m.text}</div>
                    <time className="admin-support-chat__time">
                      {new Date(m.createdAt).toLocaleString()}
                    </time>
                  </div>
                ))}
              </div>
              <div className="admin-support-chat__composer">
                <textarea
                  className="admin-support-chat__input"
                  rows={3}
                  value={draft}
                  placeholder={t("support_chat_reply_ph")}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                />
                <button type="button" className="admin-btn-primary" onClick={() => void send()}>
                  {t("support_chat_send")}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
