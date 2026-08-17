import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { DevSettings, I18nManager, Platform } from "react-native";
import * as Updates from "expo-updates";

const resources = {
  en: {
    translation: {
      title: "Megoo Rider",
      tagline: "Propose a fare. Pick your driver.",
      toggle_ar: "العربية",
      toggle_en: "English",
      welcome_continue: "Continue with phone",
      welcome_skip: "Skip for now",
      auth_phone_title: "Your phone",
      auth_phone_label: "Mobile number",
      auth_phone_placeholder: "+249 …",
      auth_phone_hint: "We’ll send a one-time code via SMS (Twilio in Sprint 1).",
      auth_send_code: "Send code",
      auth_otp_title: "Verify code",
      auth_otp_sent: "Code sent to",
      auth_otp_label: "Enter code",
      auth_verify: "Verify & continue",
      auth_phone_invalid: "Enter a valid phone number with country code.",
      auth_otp_invalid: "Enter the 4–8 digit code.",
      auth_sign_in_failed: "Couldn’t sign in. Try again.",
      auth_sign_out_title: "Sign out?",
      auth_sign_out_body: "You’ll need to sign in again to request rides.",
      auth_signing_out: "Signing out…",
      common_back: "Back",
      common_cancel: "Cancel",
      tab_home: "Ride",
      tab_trips: "Trips",
      tab_profile: "Profile",
      ride_map_location_denied:
        "Location off — showing default area. Turn on location for your live position.",
      ride_map_outside_city:
        "You’re outside the service area. Move into Khartoum · Omdurman · Bahri on the map.",
      ride_map_web_title: "Map on device only",
      ride_map_web_sub: "Run Megoo Rider on Android or iOS to see the live map.",
      ride_city_title: "Service area",
      city_khartoum_metro: "Khartoum · Omdurman · Bahri",
      city_khartoum: "Khartoum",
      city_omdurman: "Omdurman",
      city_bahri: "Bahri",
      ride_drivers_legend: "Nearby drivers (demo)",
      ride_driver_marker_title: "Driver nearby",
      ride_driver_marker_sub: "Live positions will come from Megoo Driver app.",
      ride_geofence_hint: "Panning stays inside the Megoo service area for this city.",
      ride_map_mode_pickup: "Pickup pin",
      ride_map_mode_dropoff: "Drop-off pin",
      ride_map_pin_hint:
        "Choose pickup or drop-off at the top, then tap the map or drag the pin (pins snap inside the pilot zone).",
      ride_map_marker_pickup: "Pickup",
      ride_map_marker_dropoff: "Drop-off",
      ride_where_to: "Where to?",
      ride_pickup: "Pickup",
      ride_dropoff: "Drop-off",
      ride_pickup_ph: "Current location or address",
      ride_pickup_live_hint: "Pickup is set from your location — move the green pin on the map anytime.",
      ride_pickup_loading: "Finding your pickup…",
      ride_pickup_refresh: "Refresh",
      ride_pickup_outside_hint:
        "You’re outside the service area on the map — enter pickup manually or move into Greater Khartoum.",
      ride_pickup_manual_hint: "Allow location or type your pickup address.",
      ride_dropoff_ph: "Where to? — type for suggestions",
      ride_suggested: "Suggested fare range",
      ride_your_fare: "Your proposed fare (SDG)",
      ride_fare_hint: "Drivers can accept, counter, or decline — up to 5 live offers.",
      ride_cta: "Request & see offers",
      demo_ride_fail_title: "Couldn’t send ride",
      demo_ride_fail_body:
        "Check that Megoo API is running on your network (see Expo log for API URL) and try again.",
      ride_placeholder_pickup: "Pickup TBD",
      ride_placeholder_dropoff: "Drop-off TBD",
      bid_title: "Negotiate fare",
      bid_timer_label: "Time left",
      bid_offers_section: "Driver offers",
      bid_empty_title: "Waiting for drivers…",
      bid_empty_sub: "Nearby drivers will see your trip and proposed fare. Counter-offers appear here in real time.",
      bid_footer: "Up to 5 offers · 90-second round (Epic 3)",
      bid_your_original_label: "Your proposed fare",
      bid_pick_hint:
        "Tap your fare to keep it, or tap a driver’s price opinion. After you choose, the driver can accept the trip.",
      bid_loading_negotiation: "Loading fare options…",
      bid_poll_error: "Couldn’t refresh offers — check your connection.",
      bid_waiting_driver_opinions_title: "Waiting for driver price opinions",
      bid_waiting_driver_opinions_sub:
        "Drivers can send suggested fares (+50 / +150 / +350 SDG on your quote). They appear here automatically.",
      bid_option_keep_yours: "Keep my proposed fare",
      bid_option_you_proposed: "no change",
      bid_opinion_ask_more_small: "Small bump — fuel / traffic cushion",
      bid_opinion_ask_more_mid: "Moderate adjustment — fair for distance",
      bid_opinion_ask_more_large: "Larger adjustment — heavy route or peak time",
      bid_you_chose_title: "Fare locked for this demo trip",
      bid_you_chose_original: "You kept {{amount}} SDG (your original offer).",
      bid_you_chose_driver: "You chose {{amount}} SDG from the driver’s opinion.",
      bid_pick_fail_title: "Couldn’t confirm fare",
      bid_pick_fail_body: "Try again — ensure Megoo API is reachable.",
      bid_trip_closed_title: "Trip updated",
      bid_trip_closed_sub: "This trip is no longer open for negotiation (for example, the driver matched it).",
      bid_footer_demo_flow:
        "Demo: driver sends price opinions → you choose → driver accepts → Megoo Admin shows matched.",
      trip_map_title: "Trip route",
      trip_map_pickup: "Pickup",
      trip_map_dropoff: "Drop-off",
      trip_map_fare: "Agreed fare",
      trip_route_km_min: "~{{km}} km · ~{{min}} min trip",
      trip_route_eta_note: "Est. driving time at pilot urban speed (demo).",
      trip_map_demo_hint:
        "Route line is a demo path inside the pilot zone — turn-by-turn navigation comes in a later sprint.",
      trip_map_done: "Back to home",
      trips_title: "Your trips",
      trips_empty_sub: "Completed rides will appear here.",
      trips_search_ph: "Search by trip ID, place, date, fare…",
      trips_search_hint:
        "Filter your ride history — connects to account trips after Sprint 4.",
      trips_no_results: "No trips match your search.",
      trips_fare_label: "Fare",
      trips_status_completed: "Completed",
      trips_status_cancelled: "Cancelled",
      profile_title: "Account",
      profile_header_hint: "Drivers see your rating when you request a ride.",
      profile_name_fallback: "Passenger",
      profile_guest_name: "Guest rider",
      profile_guest_phone: "Browsing as guest",
      profile_phone_placeholder: "+249 …",
      profile_rating: "Passenger rating",
      profile_section_places: "Saved places",
      profile_home: "Home",
      profile_work: "Work",
      profile_section_account: "Account",
      profile_edit: "Edit profile",
      profile_section_payments: "Payments",
      profile_wallet: "Wallet",
      profile_wallet_balance_stub: "0 SDG",
      profile_payment_methods: "Cards & payment",
      profile_section_preferences: "Preferences",
      profile_language: "Language",
      profile_notifications: "Notifications",
      profile_section_support: "Support",
      profile_help: "Help centre",
      profile_contact: "Contact Megoo",
      profile_section_legal: "Legal",
      profile_terms: "Terms of service",
      profile_privacy: "Privacy policy",
      profile_coming_soon: "Coming in a future sprint.",
      profile_sign_out: "Sign out",

      support_chat_title: "Support chat",
      support_chat_loading: "Connecting to support…",
      support_chat_error: "Couldn’t reach support. Check API URL in .env and that the server is running.",
      support_chat_empty: "No messages yet. Type below — an operator will reply from Megoo Admin.",
      support_chat_placeholder: "Describe your issue…",
      support_chat_send: "Send",
    },
  },
  ar: {
    translation: {
      title: "ميجوو رايدر",
      tagline: "اقترح الأجرة واختر سائقك.",
      toggle_ar: "العربية",
      toggle_en: "English",
      welcome_continue: "المتابعة برقم الهاتف",
      welcome_skip: "تخطّي الآن",
      auth_phone_title: "رقم هاتفك",
      auth_phone_label: "رقم الجوال",
      auth_phone_placeholder: "+249 …",
      auth_phone_hint: "سنرسل رمزًا لمرة واحدة عبر الرسائل (Twilio في السبرنت 1).",
      auth_send_code: "إرسال الرمز",
      auth_otp_title: "التحقق من الرمز",
      auth_otp_sent: "تم إرسال الرمز إلى",
      auth_otp_label: "أدخل الرمز",
      auth_verify: "تحقق ومتابعة",
      auth_phone_invalid: "أدخل رقم هاتف صالح مع رمز الدولة.",
      auth_otp_invalid: "أدخل الرمز المكوَّن من 4 إلى 8 أرقام.",
      auth_sign_in_failed: "تعذّر تسجيل الدخول. حاول مرة أخرى.",
      auth_sign_out_title: "تسجيل الخروج؟",
      auth_sign_out_body: "ستحتاج لتسجيل الدخول مرة أخرى لطلب الرحلات.",
      auth_signing_out: "جارٍ تسجيل الخروج…",
      common_back: "رجوع",
      common_cancel: "إلغاء",
      tab_home: "رحلة",
      tab_trips: "الرحلات",
      tab_profile: "الحساب",
      ride_map_location_denied: "الموقع معطّل — نعرض المنطقة الافتراضية. فعّل الموقع لموضعك الحي.",
      ride_map_outside_city:
        "أنت خارج منطقة الخدمة. ادخل إلى منطقة الخرطوم · أم درمان · بحري على الخريطة.",
      ride_map_web_title: "الخريطة على التطبيق فقط",
      ride_map_web_sub: "شغّل ميجوو رايدر على أندرويد أو آيفون لعرض الخريطة.",
      ride_city_title: "منطقة الخدمة",
      city_khartoum_metro: "الخرطوم · أم درمان · بحري",
      city_khartoum: "الخرطوم",
      city_omdurman: "أم درمان",
      city_bahri: "بحري",
      ride_drivers_legend: "سائقون قريبون (تجريبي)",
      ride_driver_marker_title: "سائق قريب",
      ride_driver_marker_sub: "المواقع الحية ستأتي من تطبيق ميجوو سائق.",
      ride_geofence_hint: "لا يمكن إخراج الخريطة خارج منطقة الخدمة لهذه المدينة.",
      ride_map_mode_pickup: "دبوس الالتقاط",
      ride_map_mode_dropoff: "دبوس الوجهة",
      ride_map_pin_hint:
        "اختر الالتقاط أو الوجهة أعلاه، ثم اضغط الخريطة أو اسحب الدبوس (يبقى داخل منطقة التجربة).",
      ride_map_marker_pickup: "الالتقاط",
      ride_map_marker_dropoff: "الوجهة",
      ride_where_to: "إلى أين؟",
      ride_pickup: "نقطة الالتقاط",
      ride_dropoff: "الوجهة",
      ride_pickup_ph: "موقعك أو العنوان",
      ride_pickup_live_hint: "نستخدم موقعك كنقطة التقاط — حرِّك الدبوس الأخضر على الخريطة في أي وقت.",
      ride_pickup_loading: "جارٍ تحديد نقطة الالتقاط…",
      ride_pickup_refresh: "تحديث",
      ride_pickup_outside_hint:
        "موقعك خارج منطقة الخدمة على الخريطة — اكتب نقطة الالتقاط يدويًا أو ادخل إلى الخرطوم الكبرى.",
      ride_pickup_manual_hint: "فعّل الموقع أو اكتب عنوان الالتقاط.",
      ride_dropoff_ph: "إلى أين؟ — اكتب للاقتراحات",
      ride_suggested: "نطاق الأجر المقترح",
      ride_your_fare: "أجرك المقترح (ج.س)",
      ride_fare_hint: "يمكن للسائقين القبول أو المقاطعة أو الرفض — حتى 5 عروض مباشرة.",
      ride_cta: "اطلب وراجع العروض",
      demo_ride_fail_title: "تعذّر إرسال الطلب",
      demo_ride_fail_body:
        "تأكد أن خادم Megoo يعمل على شبكتك (راجع سجل Expo لعنوان API) ثم أعد المحاولة.",
      ride_placeholder_pickup: "التقاط غير محدد",
      ride_placeholder_dropoff: "وجهة غير محددة",
      bid_title: "التفاوض على الأجرة",
      bid_timer_label: "الوقت المتبقي",
      bid_offers_section: "عروض السائقين",
      bid_empty_title: "في انتظار السائقين…",
      bid_empty_sub: "سيرى السائقون القريبون رحلتك وأجرك المقترح. تظهر المقاطعات هنا فورًا.",
      bid_footer: "حتى 5 عروض · جولة 90 ثانية (الإيبيك 3)",
      bid_your_original_label: "أجرك المقترح",
      bid_pick_hint:
        "اضغط على أجرك للإبقاء عليه، أو على رأي السائق بالسعر. بعد اختيارك يمكن للسائق تأكيد القبول.",
      bid_loading_negotiation: "جارٍ تحميل خيارات الأجرة…",
      bid_poll_error: "تعذّر تحديث العروض — تحقق من الاتصال.",
      bid_waiting_driver_opinions_title: "في انتظار آراء السائق بالسعر",
      bid_waiting_driver_opinions_sub:
        "يمكن للسائق إرسال مقترحات (+٥٠ / +١٥٠ / +٣٥٠ ج.س فوق عرضك). تظهر هنا تلقائيًا.",
      bid_option_keep_yours: "الإبقاء على أجري المقترح",
      bid_option_you_proposed: "بدون تغيير",
      bid_opinion_ask_more_small: "زيادة بسيطة — وقود / ازدحام",
      bid_opinion_ask_more_mid: "تعديل متوسط — مناسب للمسافة",
      bid_opinion_ask_more_large: "زيادة أكبر — مسار صعب أو وقت ذروة",
      bid_you_chose_title: "تم تثبيت الأجرة (تجريبي)",
      bid_you_chose_original: "أبقيت على {{amount}} ج.س (عرضك الأصلي).",
      bid_you_chose_driver: "اخترت {{amount}} ج.س من رأي السائق.",
      bid_pick_fail_title: "تعذّر تأكيد الأجرة",
      bid_pick_fail_body: "أعد المحاولة — تأكد أن خادم Megoo متاح.",
      bid_trip_closed_title: "تم تحديث الرحلة",
      bid_trip_closed_sub: "لم تعد هذه الرحلة مفتوحة للتفاوض (مثلًا تم ربط السائق بها).",
      bid_footer_demo_flow:
        "تجريبي: السائق يرسل آراء السعر → تختار أنت → السائق يقبل → تظهر الحالة في لوحة الإدارة.",
      trip_map_title: "مسار الرحلة",
      trip_map_pickup: "الالتقاط",
      trip_map_dropoff: "الوجهة",
      trip_map_fare: "الأجرة المتفق عليها",
      trip_route_km_min: "~{{km}} كم · ~{{min}} دقيقة للرحلة",
      trip_route_eta_note: "وقت القيادة التقريبي بسرعة حضرية تجريبية.",
      trip_map_demo_hint:
        "خط المسار تجريبي داخل منطقة التجربة — التوجيه خطوة بخطوة يأتي في سبرنت لاحق.",
      trip_map_done: "العودة للرئيسية",
      trips_title: "رحلاتك",
      trips_empty_sub: "ستظهر الرحلات المكتملة هنا.",
      trips_search_ph: "ابحث برقم الرحلة أو المكان أو التاريخ أو الأجرة…",
      trips_search_hint: "صفِّ سجلّ رحلاتك — سيرتبط بحسابك بعد السبرنت 4.",
      trips_no_results: "لا توجد رحلات مطابقة لبحثك.",
      trips_fare_label: "الأجرة",
      trips_status_completed: "مكتملة",
      trips_status_cancelled: "ملغاة",
      profile_title: "الحساب",
      profile_header_hint: "السائقون يرون تقييمك عند طلب الرحلة.",
      profile_name_fallback: "راكب",
      profile_guest_name: "راكب زائر",
      profile_guest_phone: "تصفح كزائر",
      profile_phone_placeholder: "+249 …",
      profile_rating: "تقييم الراكب",
      profile_section_places: "أماكن محفوظة",
      profile_home: "المنزل",
      profile_work: "العمل",
      profile_section_account: "الحساب",
      profile_edit: "تعديل الملف",
      profile_section_payments: "المدفوعات",
      profile_wallet: "المحفظة",
      profile_wallet_balance_stub: "٠ ج.س",
      profile_payment_methods: "البطاقات والدفع",
      profile_section_preferences: "التفضيلات",
      profile_language: "اللغة",
      profile_notifications: "الإشعارات",
      profile_section_support: "الدعم",
      profile_help: "مركز المساعدة",
      profile_contact: "تواصل مع ميجوو",
      profile_section_legal: "قانوني",
      profile_terms: "شروط الخدمة",
      profile_privacy: "سياسة الخصوصية",
      profile_coming_soon: "سيُتاح في sprint لاحق.",
      profile_sign_out: "تسجيل الخروج",

      support_chat_title: "دردشة الدعم",
      support_chat_loading: "جارٍ الاتصال بالدعم…",
      support_chat_error: "تعذّر الوصول للخادم. تحقق من عنوان الـ API وأن الخدمة تعمل.",
      support_chat_empty: "لا رسائل بعد. اكتب أدناه — سيرد الفريق من لوحة الإدارة.",
      support_chat_placeholder: "صف المشكلة…",
      support_chat_send: "إرسال",
    },
  },
} as const;

export const APP_LANGUAGE_KEY = "megoo:rider:language";

const preferAr = Localization.getLocales().some((l) => l.languageCode?.startsWith("ar"));
const deviceDefaultLng = preferAr ? "ar" : "en";

export function resolveInitialLanguage(stored: string | null): "en" | "ar" {
  if (stored === "ar" || stored === "en") return stored;
  return deviceDefaultLng;
}

export function syncNativeRtl(lang: string) {
  const wantRtl = lang.startsWith("ar");
  if (Platform.OS === "web") return;
  I18nManager.allowRTL(true);
  if (I18nManager.isRTL !== wantRtl) {
    I18nManager.forceRTL(wantRtl);
  }
}

void i18n.use(initReactI18next).init({
  resources,
  lng: deviceDefaultLng,
  fallbackLng: "en",
  supportedLngs: ["en", "ar"],
  compatibilityJSON: "v4",
  interpolation: { escapeValue: false },
});

export async function loadStoredLanguage(): Promise<void> {
  let stored: string | null = null;
  try {
    stored = await AsyncStorage.getItem(APP_LANGUAGE_KEY);
  } catch {
    stored = null;
  }
  const lang = resolveInitialLanguage(stored);
  await i18n.changeLanguage(lang);
  syncNativeRtl(lang);
}

export async function setAppLanguage(lang: string): Promise<void> {
  try {
    await AsyncStorage.setItem(APP_LANGUAGE_KEY, lang);
  } catch {
    // Continue so UI language still updates even if persistence fails.
  }
  await i18n.changeLanguage(lang);
  syncNativeRtl(lang);
  if (Platform.OS === "web") return;
  try {
    await Updates.reloadAsync();
  } catch {
    if (typeof DevSettings.reload === "function") {
      DevSettings.reload();
    }
  }
}
