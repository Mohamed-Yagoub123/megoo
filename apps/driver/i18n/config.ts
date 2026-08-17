import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { DevSettings, I18nManager, Platform } from "react-native";
import * as Updates from "expo-updates";

const resources = {
  en: {
    translation: {
      title: "Megoo Driver",
      tagline: "See the route. Negotiate the fare.",
      toggle_ar: "العربية",
      toggle_en: "English",
      welcome_continue: "Continue with phone",
      welcome_skip: "Skip for now",
      auth_phone_title: "Your phone",
      auth_phone_label: "Mobile number",
      auth_phone_placeholder: "+249 …",
      auth_send_code: "Send code",
      auth_otp_title: "Verify code",
      auth_otp_sent: "Code sent to",
      auth_otp_label: "Enter code",
      auth_verify: "Verify & continue",
      auth_phone_invalid: "Enter a valid phone number with country code.",
      auth_otp_invalid: "Enter the 4–8 digit code.",
      auth_sign_in_failed: "Couldn’t sign in. Try again.",
      auth_sign_out_title: "Sign out?",
      auth_sign_out_body: "You’ll need to sign in again to go online.",
      auth_signing_out: "Signing out…",
      common_back: "Back",

      tab_home: "Home",
      tab_earnings: "Earnings",
      tab_inbox: "Inbox",
      tab_profile: "Profile",

      driver_home_title: "Drive",
      driver_home_status_online: "You're online",
      driver_home_status_offline: "You're offline",
      driver_home_go_online: "Go online",
      driver_home_go_offline: "Go offline",
      driver_home_hint_offline: "Go online to receive nearby ride requests.",
      driver_home_hint_online: "Nearby negotiated requests appear below.",
      driver_home_stat_acceptance: "Offer acceptance",
      driver_home_stat_trips: "Trips today",

      driver_demo_open_title: "Open requests",
      driver_demo_open_offline: "Go online to see nearby requests.",
      driver_demo_open_empty: "No open requests in this city yet.",
      driver_demo_open_api_error: "Couldn’t reach the Megoo API.",
      driver_demo_accept: "Accept trip",
      driver_demo_rider_quoted: "Rider proposed",
      driver_open_trip_km_min: "~{{km}} km · ~{{min}} min",
      driver_demo_price_opinions_title: "Counter offers",
      driver_demo_price_opinion_small: "+50 SDG",
      driver_demo_price_opinion_mid: "+150 SDG",
      driver_demo_price_opinion_large: "+350 SDG",
      driver_demo_wait_rider_pick: "Waiting for the rider to choose a fare.",
      driver_demo_rider_ready: "Rider chose a fare — you can accept.",
      driver_demo_opinion_fail_title: "Couldn’t send opinion",
      driver_demo_opinion_fail_body: "Check API connection and try again.",
      driver_demo_accept_fail_title: "Accept failed",
      driver_demo_accept_need_rider_body: "The rider must pick a fare first.",
      trip_map_title: "Trip route",
      trip_map_pickup: "Pickup",
      trip_map_dropoff: "Drop-off",
      trip_map_fare: "Agreed fare",
      trip_map_done: "Back to home",

      driver_pilot_city_title: "Service area",
      city_khartoum_metro: "Khartoum · Omdurman · Bahri",
      city_khartoum: "Khartoum",
      city_omdurman: "Omdurman",
      city_bahri: "Bahri",

      driver_map_web_title: "Map on device only",
      driver_map_web_sub: "Open Megoo Driver on Android or iOS for the live map.",
      driver_map_location_denied:
        "Location off — showing default area.",
      driver_map_outside_city:
        "You're outside the service area. Move into Greater Khartoum to go online.",
      driver_map_legend: "Open requests",
      driver_map_request_title: "Open request",
      driver_map_request_sub: "Nearby rider request",
      driver_map_geofence_hint: "Map stays inside the service area.",

      earnings_title: "Earnings",
      earnings_period_today: "Today",
      earnings_summary_label: "Gross fares",
      earnings_trip_section: "Trips",

      dp_screen_title: "Dynamic pricing",
      dp_intro:
        "Dynamic pricing balances ride demand with available drivers.",
      dp_normal_baseline:
        "Normal band (before surge): {{rate}} SDG per kilometre.",
      dp_surge_title: "1. Surge mechanism",
      dp_surge_mechanism:
        "When many people request rides in one area (for example a neighbourhood at lunchtime) and few drivers are available, fares rise automatically.",
      dp_surge_multiplier:
        "• Multiplier: you may see fares shown as a multiple of the usual price — for example ×1.2, ×1.5, or higher — meaning riders pay more until supply catches up.",
      dp_surge_objective:
        "Goal: attract drivers from nearby zones into busy areas, while riders who are flexible can wait or choose another option.",

      dp_factors_title: "2. What affects price besides distance",
      dp_factors_intro: "Distance isn’t the only input. Typical signals include:",
      dp_factor_weather:
        "• Weather: heavy rain (common in Sudan) can push fares up quickly — harder driving, fewer cars on the road.",
      dp_factor_events:
        "• Holidays & events: national holidays or large gatherings increase demand and often surge pricing.",
      dp_factor_traffic:
        "• Traffic: heavy congestion can raise waiting-time charges so time stuck in traffic is partly compensated (fuel and lost trips).",

      dp_benefit_title: "3. Working smarter as a driver",
      dp_benefit_smart:
        "You benefit most by positioning and timing, not only by staying online longer.",
      dp_benefit_heatmap:
        "• Heat map: warmer colours (e.g. red or highlighted zones) usually indicate stronger demand or active surge — compare with your map legend.",
      dp_benefit_deadzone:
        "• Avoid “dead zone” trips: a long cheap ride out of the city may pay less than shorter trips in a surging city centre.",

      dp_risk_title: "4. Risks to keep in mind",
      dp_risk_fuel:
        "• Fuel & traffic: extreme surge still may not cover crawling traffic (e.g. an hour for a few kilometres). Factor fuel and wear.",
      dp_risk_substitution:
        "• Rider alternatives: when fares spike very high, some riders switch to other modes (rickshaw, bus, or cancelling). You might wait longer between requests.",

      dp_footer_pilot:
        "Megoo pilot: surge bands and live heat maps connect to operations dashboards in production — this guide explains the concepts.",

      profile_section_pricing: "Pricing & earnings",
      profile_dynamic_pricing: "Understanding dynamic pricing",

      inbox_title: "Inbox",
      inbox_empty: "No messages yet.",
      inbox_stub_footer: "Rider chat & Megoo announcements · sockets after rider MVP",

      inbox_msg_dispatch_title: "Megoo dispatch",
      inbox_msg_dispatch_preview: "Pilot surge active · Bahri area · higher bids likely until 11:00.",
      inbox_msg_rider_title: "Rider · Ahmed",
      inbox_msg_rider_preview: "Thanks — I'm at the south entrance.",
      inbox_msg_bonus_title: "Bonus unlocked",
      inbox_msg_bonus_preview: "Complete 5 trips before midnight for +300 SDG promo.",

      inbox_time_940: "09:40",
      inbox_time_yesterday: "Yesterday",
      inbox_time_mon: "Mon",

      profile_title: "Account",
      profile_name_fallback: "Driver",
      profile_guest_name: "Guest driver",
      profile_guest_phone: "Browsing as guest",
      profile_phone_placeholder: "+249 …",
      profile_header_hint: "Riders see your rating when they compare bids.",
      profile_vehicle_section: "Vehicle",
      profile_vehicle_plate_stub: "KH · 20445",
      profile_vehicle_model_stub: "Toyota · Axio",
      profile_documents_row: "Licence & documents",
      profile_section_preferences: "Preferences",
      profile_language: "Language",
      profile_support_section: "Support",
      profile_help: "Help centre",
      profile_contact: "Report issue · contact ops",
      profile_sign_out: "Sign out",
      profile_coming_soon: "Coming in a future sprint.",

      common_cancel: "Cancel",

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
      title: "ميجوو سائق",
      tagline: "شاهد المسار. تفاوض على الأجرة.",
      toggle_ar: "العربية",
      toggle_en: "English",
      welcome_continue: "المتابعة برقم الهاتف",
      welcome_skip: "تخطّي الآن",
      auth_phone_title: "رقم هاتفك",
      auth_phone_label: "رقم الجوال",
      auth_phone_placeholder: "+249 …",
      auth_send_code: "إرسال الرمز",
      auth_otp_title: "التحقق من الرمز",
      auth_otp_sent: "تم إرسال الرمز إلى",
      auth_otp_label: "أدخل الرمز",
      auth_verify: "تحقق ومتابعة",
      auth_phone_invalid: "أدخل رقم هاتف صالح مع رمز الدولة.",
      auth_otp_invalid: "أدخل الرمز المكوَّن من 4 إلى 8 أرقام.",
      auth_sign_in_failed: "تعذّر تسجيل الدخول. حاول مرة أخرى.",
      auth_sign_out_title: "تسجيل الخروج؟",
      auth_sign_out_body: "ستحتاج لتسجيل الدخول مرة أخرى للاتصال.",
      auth_signing_out: "جارٍ تسجيل الخروج…",
      common_back: "رجوع",

      tab_home: "الرئيسية",
      tab_earnings: "الأرباح",
      tab_inbox: "الوارد",
      tab_profile: "الحساب",

      driver_home_title: "القيادة",
      driver_home_status_online: "أنت متصل",
      driver_home_status_offline: "أنت غير متصل",
      driver_home_go_online: "اتصل الآن",
      driver_home_go_offline: "قطع الاتصال",
      driver_home_hint_offline: "اتصل لاستقبال الطلبات القريبة.",
      driver_home_hint_online: "الطلبات التفاوضية تظهر بالأسفل.",
      driver_home_stat_acceptance: "قبول العروض",
      driver_home_stat_trips: "رحلات اليوم",

      driver_demo_open_title: "طلبات مفتوحة",
      driver_demo_open_offline: "اتصل لعرض الطلبات القريبة.",
      driver_demo_open_empty: "لا طلبات مفتوحة في هذه المدينة بعد.",
      driver_demo_open_api_error: "تعذّر الاتصال بخادم ميجوو.",
      driver_demo_accept: "قبول الرحلة",
      driver_demo_rider_quoted: "عرض الراكب",
      driver_open_trip_km_min: "~{{km}} كم · ~{{min}} دقيقة",
      driver_demo_price_opinions_title: "عروض مضادة",
      driver_demo_price_opinion_small: "+٥٠ ج.س",
      driver_demo_price_opinion_mid: "+١٥٠ ج.س",
      driver_demo_price_opinion_large: "+٣٥٠ ج.س",
      driver_demo_wait_rider_pick: "بانتظار اختيار الراكب للأجرة.",
      driver_demo_rider_ready: "الراكب اختار الأجرة — يمكنك القبول.",
      driver_demo_opinion_fail_title: "تعذّر إرسال الرأي",
      driver_demo_opinion_fail_body: "تحقق من اتصال الـ API ثم أعد المحاولة.",
      driver_demo_accept_fail_title: "فشل القبول",
      driver_demo_accept_need_rider_body: "يجب أن يختار الراكب أجرةً أولًا.",
      trip_map_title: "مسار الرحلة",
      trip_map_pickup: "الالتقاط",
      trip_map_dropoff: "الوجهة",
      trip_map_fare: "الأجرة المتفق عليها",
      trip_map_done: "العودة للرئيسية",

      driver_pilot_city_title: "منطقة الخدمة",
      city_khartoum_metro: "الخرطوم · أم درمان · بحري",
      city_khartoum: "الخرطوم",
      city_omdurman: "أم درمان",
      city_bahri: "بحري",

      driver_map_web_title: "الخريطة على التطبيق فقط",
      driver_map_web_sub: "افتح ميجوو سائق على أندرويد أو آيفون.",
      driver_map_location_denied: "الموقع معطّل — نعرض المنطقة الافتراضية.",
      driver_map_outside_city: "أنت خارج منطقة الخدمة. ادخل إلى الخرطوم الكبرى للاتصال.",
      driver_map_legend: "طلبات مفتوحة",
      driver_map_request_title: "طلب مفتوح",
      driver_map_request_sub: "طلب راكب قريب",
      driver_map_geofence_hint: "الخريطة تبقى داخل منطقة الخدمة.",

      earnings_title: "الأرباح",
      earnings_period_today: "اليوم",
      earnings_summary_label: "الأجرة الإجمالية",
      earnings_trip_section: "الرحلات",

      dp_screen_title: "التسعير الديناميكي",
      dp_intro: "التسعير الديناميكي يوازن بين الطلب والعرض.",
      dp_normal_baseline: "النطاق الطبيعي (قبل الذروة): {{rate}} ج.س للكيلومتر.",
      dp_surge_title: "١. آلية الذروة (Surge)",
      dp_surge_mechanism:
        "عندما يطلب عدد كبير الرحلات في منطقة واحدة (مثلاً حيّاً معيّناً وقت الظهيرة) وقلّ السائقون المتاحون، ترتفع الأجرة تلقائياً.",
      dp_surge_multiplier:
        "• المعامل: قد ترى الأجرة كمضاعف للسعر المعتاد — مثل ×١٫٢ أو ×١٫٥ أو أكثر — أي أن الراكب يدفع أكثر حتى يتوازن العرض.",
      dp_surge_objective:
        "الهدف: تشجيع السائقين من المناطق المجاورة على الدخول إلى المناطق المزدحمة، بينما من لديه مرونة يمكنه الانتظار أو اختيار وسيلة أخرى.",

      dp_factors_title: "٢. ما يؤثر على السعر غير المسافة",
      dp_factors_intro: "المسافة ليست العامل الوحيد. من الإشارات المعتادة:",
      dp_factor_weather:
        "• الطقس: الأمطار الغزيرة (شائعة في السودان) قد ترفع الأسعار سريعاً — صعوبة القيادة وقلة السيارات.",
      dp_factor_events:
        "• المناسبات والأعياد: العطل الوطنية أو التجمعات الكبيرة تزيد الطلب غالباً وتفعّل أسعاراً أعلى.",
      dp_factor_traffic:
        "• الازدحام: الزحام الشديد قد يرفع تسعيرة «دقيقة الانتظار» لتعويض الوقود والوقت الضائع.",

      dp_benefit_title: "٣. العمل بذكاء كسائق",
      dp_benefit_smart:
        "الاستفادة القصوى تأتي من التموضع والتوقيت، وليس من البقاء متصلاً فقط لساعات أطول.",
      dp_benefit_heatmap:
        "• الخريطة الحرارية: الألوان الأكثر دفئاً (مثل الأحمر أو المناطق المظللة) غالباً تعني طلباً أعلى أو ذروة نشطة — قارن مع وسيلة الإيضاح على الخريطة.",
      dp_benefit_deadzone:
        "• تجنّب رحلات «الميت زون»: رحلة طويلة ورخيصة خارج المدينة قد تدفع أقل من رحلات قصيرة في وسط مدينة تشهد ذروة.",

      dp_risk_title: "٤. مخاطر يجب أخذها في الحسبان",
      dp_risk_fuel:
        "• الوقود والزحام: حتى مع ذروة قوية قد لا يغطي السعر زحاماً شديداً (ساعة لعدة كيلومترات). احسب الوقود والاستهلاك.",
      dp_risk_substitution:
        "• بدائل الراكب: عندما ترتفع الأسعار جداً قد يلجأ بعض الركاب لوسائل أخرى (توكتوك، حافلة، إلغاء). قد تنتظر بين الطلبات مدة أطول.",

      dp_footer_pilot:
        "تجربة ميجوو: نطاقات الذروة والخرائط الحية ترتبط بلوحة العمليات في الإنتاج — هذا الدليل يشرح المفاهيم.",

      profile_section_pricing: "التسعير والأرباح",
      profile_dynamic_pricing: "فهم التسعير الديناميكي",

      inbox_title: "الوارد",
      inbox_empty: "لا توجد رسائل بعد.",
      inbox_stub_footer: "دردشة الركاب وإعلانات ميجوو · الاتصال المباشر لاحقاً",

      inbox_msg_dispatch_title: "إرسال ميجوو",
      inbox_msg_dispatch_preview: "زيادة طلبات في منطقة بحري · عروض أعلى حتى 11:00.",
      inbox_msg_rider_title: "راكب · أحمد",
      inbox_msg_rider_preview: "شكراً — أنا عند المدخل الجنوبي.",
      inbox_msg_bonus_title: "مكافأة",
      inbox_msg_bonus_preview: "أكمل 5 رحلات قبل منتصف الليل لتحصل على +300 ج.س.",

      inbox_time_940: "09:40",
      inbox_time_yesterday: "أمس",
      inbox_time_mon: "الإثنين",

      profile_title: "الحساب",
      profile_name_fallback: "سائق",
      profile_guest_name: "سائق زائر",
      profile_guest_phone: "تصفح كزائر",
      profile_phone_placeholder: "+249 …",
      profile_header_hint: "الركاب يرون تقييمك عند مقارنة العروض.",
      profile_vehicle_section: "المركبة",
      profile_vehicle_plate_stub: "خرطوم · 20445",
      profile_vehicle_model_stub: "تويوتا · أكسيو",
      profile_documents_row: "الرخصة والوثائق",
      profile_section_preferences: "التفضيلات",
      profile_language: "اللغة",
      profile_support_section: "الدعم",
      profile_help: "مركز المساعدة",
      profile_contact: "بلاغ أو تواصل مع العمليات",
      profile_sign_out: "تسجيل الخروج",
      profile_coming_soon: "سيُتاح في sprint لاحق.",

      common_cancel: "إلغاء",

      support_chat_title: "دردشة الدعم",
      support_chat_loading: "جارٍ الاتصال بالدعم…",
      support_chat_error: "تعذّر الوصول للخادم. تحقق من عنوان الـ API وأن الخدمة تعمل.",
      support_chat_empty: "لا رسائل بعد. اكتب أدناه — سيرد الفريق من لوحة الإدارة.",
      support_chat_placeholder: "صف المشكلة…",
      support_chat_send: "إرسال",
    },
  },
} as const;

export const APP_LANGUAGE_KEY = "megoo:driver:language";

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
    // ignore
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
