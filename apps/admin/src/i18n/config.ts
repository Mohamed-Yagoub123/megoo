import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const STORAGE_KEY = "megoo-admin-language";

const resources = {
  en: {
    translation: {
      brand: "Megoo Admin",
      brand_sub: "Operations",
      sidebar_foot: "Sudan pilot · SDG · Stripe",
      doc_hint: "Product definition: EXECUTIVE_SUMMARY.md at repo root.",

      nav_dashboard: "Dashboard",
      nav_drivers: "Drivers & KYC",
      nav_trips: "Trips & disputes",
      nav_riders: "Riders",
      nav_support_live: "Live chat",
      nav_settings: "Settings",

      page_dashboard_title: "Dashboard",
      page_drivers_title: "Drivers & KYC",
      page_riders_title: "Riders",
      page_trips_title: "Trips & disputes",
      page_support_chat_title: "Live support chat",
      page_settings_title: "Settings",

      dashboard_blurb:
        "Pilot ops overview — wire to services/api + warehouse when Epic 4 lands.",
      dashboard_card_trips_today: "Trips (today)",
      dashboard_card_gmv: "GMV (SDG · today)",
      dashboard_card_online_drivers: "Drivers online",
      dashboard_card_kyc_queue: "KYC pending",
      dashboard_metric_stub: "—",
      dashboard_footer: "Numbers are placeholders until analytics pipeline exists.",
      dashboard_inbound_support_note:
        "Inbound support is in-app chat: riders and drivers use Profile → Help or Contact, and operators reply from Live chat here (requires services/api running).",
      dashboard_quick_kyc_title: "Review KYC",
      dashboard_quick_kyc_sub: "Driver documents",
      dashboard_quick_trips_title: "Monitor trips",
      dashboard_quick_trips_sub: "Live trip list",
      dashboard_quick_chat_title: "Live support",
      dashboard_quick_chat_sub: "Rider & driver chat",

      drivers_blurb:
        "Review licences, registration, and insurance. Pilot list is loaded from services/api — approve or reject with a note (stored in-memory until Postgres lands).",
      drivers_table_head_name: "Driver",
      drivers_table_head_phone: "Phone",
      drivers_table_head_vehicle: "Vehicle",
      drivers_table_head_plate: "Plate",
      drivers_table_head_status: "KYC",
      drivers_table_head_submitted: "Submitted",
      drivers_table_head_docs: "Docs",
      drivers_table_head_action: "Action",
      drivers_empty: "No drivers in the pilot registry.",
      drivers_open_profile: "Review",
      drivers_kyc_pending: "Pending review",
      drivers_kyc_approved: "Approved",
      drivers_kyc_rejected: "Rejected",
      drivers_section_profile: "Profile & vehicle",
      drivers_section_documents: "Submitted documents",
      drivers_section_kyc: "Verification decision",
      drivers_field_phone: "Phone",
      drivers_field_email: "Email",
      drivers_field_city: "City",
      drivers_field_vehicle: "Vehicle",
      drivers_field_plate: "Plate",
      drivers_field_rating: "Avg. rating",
      drivers_field_trips: "Completed trips",
      drivers_field_submitted: "Submitted",
      drivers_field_review_note: "Review note",
      drivers_doc_open: "Open full image",
      drivers_kyc_note_label: "Review note (audit trail)",
      drivers_kyc_note_ph: "Optional reason for rejection or internal comment…",
      drivers_kyc_approve: "Approve driver",
      drivers_kyc_reject: "Reject application",
      drivers_kyc_mark_pending: "Mark pending",
      drivers_badge_online: "Online",
      drivers_badge_offline: "Offline",

      riders_blurb:
        "Passenger accounts for disputes and support — pilot registry from services/api (read-only detail view).",
      riders_table_head_name: "Rider",
      riders_table_head_phone: "Phone",
      riders_table_head_rating: "Rating",
      riders_table_head_trips: "Trips",
      riders_table_head_joined: "Joined",
      riders_empty: "No riders in the pilot registry.",
      riders_open_profile: "View profile",
      riders_detail_intro: "Passenger profile (read-only pilot view).",
      riders_section_profile: "Profile",
      riders_field_phone: "Phone",
      riders_field_email: "Email",
      riders_field_language: "App language",
      riders_field_rating: "Avg. rating",
      riders_field_trips: "Trips",
      riders_field_joined: "Member since",
      riders_field_home: "Home",
      riders_field_work: "Work",
      riders_lang_ar: "Arabic",
      riders_lang_en: "English",

      common_back_list: "Back to list",

      registry_loading: "Loading…",
      admin_err_unauthorized:
        "Unauthorized (401): Megoo Admin rejected X-Admin-Token. Set apps/admin .env VITE_MEGOO_ADMIN_TOKEN to the same value as MEGOO_ADMIN_TOKEN in services/api (defaults to dev-admin-token). Restart Vite after changing .env.",
      trips_leaderboard_load_error:
        "Could not load the leaderboard only — trips below may still be correct. Check API logs or reload.",
      registry_load_error:
        "Could not load trips. Check that services/api is running on VITE_MEGOO_API_URL (same machine/port rider/driver apps use), and that VITE_MEGOO_ADMIN_TOKEN matches MEGOO_ADMIN_TOKEN on the API.",
      registry_action_error: "That action failed. Try again.",
      registry_not_found: "Record not found.",
      registry_dev_note:
        "Pilot user data is an in-memory registry in services/api — replace with Postgres + S3/R2 for production.",

      trips_blurb:
        "Monitor ride lifecycle for safety: active trips, timeline events, and flagged incidents. Pilot trips are sample data from services/api.",
      trips_empty: "No open disputes in this scaffold.",
      trips_leaderboard_title: "Riders — most completed trips",
      trips_leaderboard_intro:
        "Completed-trip counts help spot heavy users for fraud checks or loyalty programs. Sorted by completed rides (in-memory pilot data).",
      trips_leaderboard_col_count: "Completed trips",
      trips_leaderboard_empty: "No completed trips in the pilot registry.",
      trips_monitor_title: "Trip monitor",
      trips_monitor_intro:
        "Filter by status or show safety-flagged rides only. Open a row for full timeline (audit trail).",
      trips_filter_status: "Status",
      trips_filter_all: "All statuses",
      trips_filter_safety_only: "Safety-flagged only",
      trips_empty_filtered: "No trips match these filters.",
      trips_registry_footer:
        "Live GPS track replay would attach here once the ride service streams positions — pilot shows status + timeline only.",
      trip_open_detail: "Open trip",
      trip_col_id: "Trip ID",
      trip_col_status: "Status",
      trip_col_safety: "Safety",
      trip_detail_title: "Trip",
      trip_section_route: "Route & fare",
      trip_section_people: "Rider & driver",
      trip_section_timeline: "Events (safety audit trail)",
      trip_timeline_hint:
        "Chronological log for incident review. Production can add map snapshots and masked-call metadata.",
      trip_field_pickup: "Pickup",
      trip_field_dropoff: "Drop-off",
      trip_field_fare: "Fare",
      trip_field_distance: "Distance",
      trip_field_requested: "Requested",
      trip_field_updated: "Last update",
      trip_currency_sdg: "SDG",
      trip_safety_yes: "Flag",
      trip_safety_no: "—",
      trip_safety_flagged: "Safety review",
      trip_safety_note_label: "Ops note",
      trip_status_requested: "Requested",
      trip_status_matched: "Matched",
      trip_status_driver_en_route: "En route",
      trip_status_arrived: "Arrived",
      trip_status_in_progress: "In progress",
      trip_status_completed: "Completed",
      trip_status_cancelled: "Cancelled",

      settings_blurb:
        "Personal preferences for this browser session, pilot backend hints, and placeholders for marketplace rules — full config service ships later.",
      settings_section_docs: "Product documentation",
      settings_section_language: "Language & layout",
      settings_language_intro:
        "Megoo Admin switches English ↔ Arabic for every screen. Arabic uses RTL layout automatically.",
      settings_lang_en: "English",
      settings_lang_ar: "Arabic",
      settings_section_connection: "Backend connection",
      settings_connection_intro:
        "These values come from your admin build env (Vite). Use the same API host:port Megoo Rider/Driver use (Expo log shows API base). Rider/driver demo routes have no token; admin trips require X-Admin-Token matching MEGOO_ADMIN_TOKEN.",
      settings_api_url_label: "Megoo API base URL",
      settings_admin_token_label: "Admin token (masked)",
      settings_timezone_label: "Browser timezone",
      settings_connection_footer:
        "Copy apps/admin/.env.example → .env and align VITE_MEGOO_API_URL + VITE_MEGOO_ADMIN_TOKEN with the API.",
      settings_section_marketplace: "Fare & marketplace",
      settings_marketplace_intro:
        "Surge bands and commission — read-only stubs until the pricing service is deployed.",
      settings_surge_label: "Surge band",
      settings_surge_ph: "1.0 – 2.5×",
      settings_commission_label: "Take rate",
      settings_commission_ph: "3% platform commission",
      settings_section_notifications: "Alerts & notifications",
      settings_notifications_intro:
        "Operator alerts for safety flags and KYC queues — wiring comes with FCM/email delivery.",
      settings_notifications_stub_1: "Email digest for flagged trips — coming soon.",
      settings_notifications_stub_2: "Push alert when a driver uploads new documents — coming soon.",
      settings_footer_pilot:
        "Megoo Admin pilot build — EXECUTIVE_SUMMARY.md describes production services.",

      support_chat_intro:
        "Conversations are created when someone opens Support chat in the Rider or Driver app. This UI polls the Megoo API — keep services/api running locally or on your network.",
      support_chat_threads: "Conversations",
      support_chat_no_threads:
        "No threads yet. From the mobile app: Profile → Help or Contact → Support chat, then send a message.",
      support_chat_role_rider: "Rider",
      support_chat_role_driver: "Driver",
      support_chat_no_preview: "(no messages)",
      support_chat_select_thread: "Select a conversation to reply.",
      support_chat_you_ops: "Megoo ops",
      support_chat_user: "User",
      support_chat_reply_ph: "Type a reply…",
      support_chat_send: "Send",
      support_chat_msg_count: "{{count}} messages",
    },
  },
  ar: {
    translation: {
      brand: "ميجوو أدمن",
      brand_sub: "التشغيل",
      sidebar_foot: "تجريبي السودان · ج.س · Stripe",
      doc_hint: "تعريف المنتج: EXECUTIVE_SUMMARY.md في جذر المستودع.",

      nav_dashboard: "لوحة التحكم",
      nav_drivers: "السائقون والتحقق",
      nav_trips: "الرحلات والنزاعات",
      nav_riders: "الركاب",
      nav_support_live: "دردشة مباشرة",
      nav_settings: "الإعدادات",

      page_dashboard_title: "لوحة التحكم",
      page_drivers_title: "السائقون والتحقق",
      page_riders_title: "الركاب",
      page_trips_title: "الرحلات والنزاعات",
      page_support_chat_title: "دردشة الدعم المباشرة",
      page_settings_title: "الإعدادات",

      dashboard_blurb:
        "نظرة عامة على التشغيل التجريبي — ربط بالـ API لاحقاً.",
      dashboard_card_trips_today: "رحلات اليوم",
      dashboard_card_gmv: "حجم المعاملات (ج.س · اليوم)",
      dashboard_card_online_drivers: "سائقون متصلون",
      dashboard_card_kyc_queue: "التحقق قيد الانتظار",
      dashboard_metric_stub: "—",
      dashboard_footer: "أرقام تجريبية حتى يكتمل تحليل البيانات.",
      dashboard_inbound_support_note:
        "الدعم الوارد عبر دردشة داخل التطبيق: الراكب والسائق يفتحان الحساب → مساعدة أو تواصل، والرد يكون من «دردشة مباشرة» هنا (يشترط تشغيل services/api).",
      dashboard_quick_kyc_title: "مراجعة التحقق",
      dashboard_quick_kyc_sub: "مستندات السائقين",
      dashboard_quick_trips_title: "مراقبة الرحلات",
      dashboard_quick_trips_sub: "قائمة الرحلات الحية",
      dashboard_quick_chat_title: "دعم مباشر",
      dashboard_quick_chat_sub: "دردشة الركاب والسائقين",

      drivers_blurb:
        "مراجعة الرخصة والتسجيل والتأمين. القائمة التجريبية تُحمَّل من الـ API — قبول أو رفض مع ملاحظة (مؤقتة في الذاكرة حتى يُستخدم Postgres).",
      drivers_table_head_name: "السائق",
      drivers_table_head_phone: "الجوال",
      drivers_table_head_vehicle: "المركبة",
      drivers_table_head_plate: "اللوحة",
      drivers_table_head_status: "التحقق",
      drivers_table_head_submitted: "تاريخ الإرسال",
      drivers_table_head_docs: "المستندات",
      drivers_table_head_action: "إجراء",
      drivers_empty: "لا سائقين في السجل التجريبي.",
      drivers_open_profile: "مراجعة",
      drivers_kyc_pending: "قيد المراجعة",
      drivers_kyc_approved: "مقبول",
      drivers_kyc_rejected: "مرفوض",
      drivers_section_profile: "الملف والمركبة",
      drivers_section_documents: "المستندات المرفوعة",
      drivers_section_kyc: "قرار التحقق",
      drivers_field_phone: "الجوال",
      drivers_field_email: "البريد",
      drivers_field_city: "المدينة",
      drivers_field_vehicle: "المركبة",
      drivers_field_plate: "اللوحة",
      drivers_field_rating: "متوسط التقييم",
      drivers_field_trips: "رحلات مكتملة",
      drivers_field_submitted: "تاريخ الإرسال",
      drivers_field_review_note: "ملاحظة المراجعة",
      drivers_doc_open: "فتح الصورة كاملة",
      drivers_kyc_note_label: "ملاحظة المراجعة (سجلّ)",
      drivers_kyc_note_ph: "سبب الرفض أو ملاحظة داخلية (اختياري)…",
      drivers_kyc_approve: "قبول السائق",
      drivers_kyc_reject: "رفض الطلب",
      drivers_kyc_mark_pending: "إرجاع لقيد المراجعة",
      drivers_badge_online: "متصل",
      drivers_badge_offline: "غير متصل",

      riders_blurb:
        "حسابات الركاب للنزاعات والدعم — سجل تجريبي من الـ API (عرض تفاصيل للقراءة).",
      riders_table_head_name: "الراكب",
      riders_table_head_phone: "الجوال",
      riders_table_head_rating: "التقييم",
      riders_table_head_trips: "الرحلات",
      riders_table_head_joined: "تاريخ الانضمام",
      riders_empty: "لا ركاب في السجل التجريبي.",
      riders_open_profile: "عرض الملف",
      riders_detail_intro: "ملف راكب (عرض تجريبي للقراءة فقط).",
      riders_section_profile: "الملف",
      riders_field_phone: "الجوال",
      riders_field_email: "البريد",
      riders_field_language: "لغة التطبيق",
      riders_field_rating: "متوسط التقييم",
      riders_field_trips: "الرحلات",
      riders_field_joined: "عضو منذ",
      riders_field_home: "المنزل",
      riders_field_work: "العمل",
      riders_lang_ar: "العربية",
      riders_lang_en: "English",

      common_back_list: "العودة للقائمة",

      registry_loading: "جارٍ التحميل…",
      admin_err_unauthorized:
        "غير مصرّح (401): رفض الخادم رمز المشرف. اضبط VITE_MEGOO_ADMIN_TOKEN في apps/admin (.env) ليطابق MEGOO_ADMIN_TOKEN في services/api (الافتراضي dev-admin-token). أعد تشغيل Vite بعد التعديل.",
      trips_leaderboard_load_error:
        "تعذّر تحميل لوحة المتصدرين فقط — قد تظهر الرحلات أدناه بشكل صحيح. راجع سجل الخادم أو حدّث الصفحة.",
      registry_load_error:
        "تعذّر تحميل الرحلات. تأكد أن services/api يعمل على VITE_MEGOO_API_URL (نفس العنوان الذي يستخدمه تطبيق الراكب/السائق)، وأن VITE_MEGOO_ADMIN_TOKEN يطابق MEGOO_ADMIN_TOKEN في الخادم.",
      registry_action_error: "فشل الإجراء. حاول مرة أخرى.",
      registry_not_found: "السجل غير موجود.",
      registry_dev_note:
        "بيانات المستخدمين التجريبية في ذاكرة الـ API — للإنتاج استخدم Postgres وتخزين الملفات على S3/R2.",

      trips_blurb:
        "مراقبة دورة الرحلة للسلامة: الرحلات النشطة، الأحداث الزمنية، والبلاغات. بيانات تجريبية من الـ API.",
      trips_empty: "لا نزاعات مفتوحة في هذا الإصدار.",
      trips_leaderboard_title: "الركاب — أكثر الرحلات المكتملة",
      trips_leaderboard_intro:
        "عدد الرحلات المكتملة يُساعد على مراجعة الاستخدام المكثّف أو برامج الولاء. مرتبة حسب الرحلات المكتملة (بيانات تجريبية في الذاكرة).",
      trips_leaderboard_col_count: "رحلات مكتملة",
      trips_leaderboard_empty: "لا رحلات مكتملة في السجل التجريبي.",
      trips_monitor_title: "مراقبة الرحلات",
      trips_monitor_intro:
        "صفِّ حسب الحالة أو أظهر الرحلات ذات بلاغ السلامة فقط. افتح صف الرحلة للخط الزمني الكامل.",
      trips_filter_status: "الحالة",
      trips_filter_all: "كل الحالات",
      trips_filter_safety_only: "بلاغ سلامة فقط",
      trips_empty_filtered: "لا توجد رحلات تطابق المرشحات.",
      trips_registry_footer:
        "إعادة تشغيل المسار على الخريطة ستُربَط لاحقاً عند بث المواقع — النسخة التجريبية تعرض الحالة والخط الزمني.",
      trip_open_detail: "فتح الرحلة",
      trip_col_id: "معرف الرحلة",
      trip_col_status: "الحالة",
      trip_col_safety: "السلامة",
      trip_detail_title: "رحلة",
      trip_section_route: "المسار والأجرة",
      trip_section_people: "الراكب والسائق",
      trip_section_timeline: "الأحداث (سجل السلامة)",
      trip_timeline_hint:
        "سجل زمني لمراجعة الحوادث. يمكن لاحقاً إضافة لقطات خريطة وبيانات اتصال مقنّع.",
      trip_field_pickup: "الالتقاط",
      trip_field_dropoff: "الوجهة",
      trip_field_fare: "الأجرة",
      trip_field_distance: "المسافة",
      trip_field_requested: "وقت الطلب",
      trip_field_updated: "آخر تحديث",
      trip_currency_sdg: "ج.س",
      trip_safety_yes: "بلاغ",
      trip_safety_no: "—",
      trip_safety_flagged: "مراجعة سلامة",
      trip_safety_note_label: "ملاحظة العمليات",
      trip_status_requested: "مطلوبة",
      trip_status_matched: "تم التعيين",
      trip_status_driver_en_route: "في الطريق",
      trip_status_arrived: "وصل",
      trip_status_in_progress: "جارية",
      trip_status_completed: "مكتملة",
      trip_status_cancelled: "ملغاة",

      settings_blurb:
        "تفضيلات هذا المتصفح، وتلميحات الربط التجريبي، وأماكن احتياطية لقواعد السوق — خدمة الإعدادات الكاملة لاحقاً.",
      settings_section_docs: "وثائق المنتج",
      settings_section_language: "اللغة والعرض",
      settings_language_intro:
        "لوحة ميجوو تتبدّل بين الإنجليزية والعربية في كل الشاشات. العربية تفعّل اتجاه RTL تلقائياً.",
      settings_lang_en: "English",
      settings_lang_ar: "العربية",
      settings_section_connection: "الاتصال بالخادم",
      settings_connection_intro:
        "القيم من بيئة بناء لوحة الإدارة (Vite). استخدم نفس host:port الذي يستهدفه رايدر/سائق ميجوو (سجل Expo يعرض عنوان API). مسارات التجربة للتطبيقين بدون رمز؛ رحلات الأدمن تتطلب X-Admin-Token يطابق MEGOO_ADMIN_TOKEN.",
      settings_api_url_label: "عنوان أساسي للـ API",
      settings_admin_token_label: "رمز المسؤول (مخفي)",
      settings_timezone_label: "منطقة التوقيت في المتصفح",
      settings_connection_footer:
        "انسخ apps/admin/.env.example إلى .env وطابق VITE_MEGOO_API_URL و VITE_MEGOO_ADMIN_TOKEN مع الخادم.",
      settings_section_marketplace: "الأجرة والسوق",
      settings_marketplace_intro:
        "نطاق الذروة والعمولة — حقول للقراءة حتى يُنشر خدمة التسعير.",
      settings_surge_label: "نطاق الذروة",
      settings_surge_ph: "1.0 – 2.5×",
      settings_commission_label: "نسبة المنصة",
      settings_commission_ph: "3٪ — عمولة المنصة",
      settings_section_notifications: "التنبيهات والإشعارات",
      settings_notifications_intro:
        "تنبيهات العمليات لبلاغات السلامة وطوابير التحقق — تُربَط لاحقاً بـ FCM أو البريد.",
      settings_notifications_stub_1: "ملخص بريدي للرحلات المُبلَّغ عنها — قريباً.",
      settings_notifications_stub_2: "إشعار عند رفع السائق مستندات جديدة — قريباً.",
      settings_footer_pilot:
        "إصدار تجريبي من لوحة ميجوو — راجع EXECUTIVE_SUMMARY.md لخدمات الإنتاج.",

      support_chat_intro:
        "تُنشأ المحادثات عند فتح دردشة الدعم من تطبيق الراكب أو السائق. هذه الواجهة تستعلم من Megoo API — شغّل services/api محلياً أو على الشبكة.",
      support_chat_threads: "المحادثات",
      support_chat_no_threads:
        "لا محادثات بعد. من الجوال: الحساب → مساعدة أو تواصل → دردشة الدعم ثم أرسل رسالة.",
      support_chat_role_rider: "راكب",
      support_chat_role_driver: "سائق",
      support_chat_no_preview: "(لا رسائل)",
      support_chat_select_thread: "اختر محادثة للرد.",
      support_chat_you_ops: "عمليات ميجوو",
      support_chat_user: "المستخدم",
      support_chat_reply_ph: "اكتب رداً…",
      support_chat_send: "إرسال",
      support_chat_msg_count: "{{count}} رسالة",
    },
  },
} as const;

const navLang =
  typeof navigator !== "undefined" && navigator.language ? navigator.language : "en";

function getStoredOrBrowserLang(): "en" | "ar" {
  if (typeof localStorage === "undefined") {
    return navLang.toLowerCase().startsWith("ar") ? "ar" : "en";
  }
  const s = localStorage.getItem(STORAGE_KEY);
  if (s === "ar" || s === "en") return s;
  return navLang.toLowerCase().startsWith("ar") ? "ar" : "en";
}

function syncHtmlDir(lang: string) {
  if (typeof document === "undefined") return;
  const rtl = lang.startsWith("ar");
  document.documentElement.lang = rtl ? "ar" : "en";
  document.documentElement.dir = rtl ? "rtl" : "ltr";
}

void i18n.use(initReactI18next).init({
  resources,
  lng: getStoredOrBrowserLang(),
  fallbackLng: "en",
  supportedLngs: ["en", "ar"],
  compatibilityJSON: "v4",
  interpolation: { escapeValue: false },
});

syncHtmlDir(i18n.language);
i18n.on("languageChanged", syncHtmlDir);

export async function setAdminLanguage(lang: "en" | "ar"): Promise<void> {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, lang);
  }
  await i18n.changeLanguage(lang);
}
