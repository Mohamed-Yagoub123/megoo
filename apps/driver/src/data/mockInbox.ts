export type InboxItem = {
  id: string;
  titleKey: string;
  previewKey: string;
  timeKey: string;
  unread: boolean;
};

/** Scaffold — connects to messaging / announcements service later. */
export const MOCK_INBOX: InboxItem[] = [
  {
    id: "m1",
    titleKey: "inbox_msg_dispatch_title",
    previewKey: "inbox_msg_dispatch_preview",
    timeKey: "inbox_time_940",
    unread: true,
  },
  {
    id: "m2",
    titleKey: "inbox_msg_rider_title",
    previewKey: "inbox_msg_rider_preview",
    timeKey: "inbox_time_yesterday",
    unread: true,
  },
  {
    id: "m3",
    titleKey: "inbox_msg_bonus_title",
    previewKey: "inbox_msg_bonus_preview",
    timeKey: "inbox_time_mon",
    unread: false,
  },
];
