export type LangCode = string;

/** Languages offered in the selector. `ui: true` means the main menus and buttons are translated. */
export const LANGUAGES: { code: string; name: string; native: string; ui: boolean }[] = [
  { code: "EN", name: "English", native: "English", ui: true },
  { code: "HI", name: "Hindi", native: "हिन्दी", ui: true },
  { code: "BN", name: "Bengali", native: "বাংলা", ui: true },
  { code: "TA", name: "Tamil", native: "தமிழ்", ui: true },
  { code: "TE", name: "Telugu", native: "తెలుగు", ui: true },
  { code: "MR", name: "Marathi", native: "मराठी", ui: true },
  { code: "GU", name: "Gujarati", native: "ગુજરાતી", ui: true },
  { code: "ES", name: "Spanish", native: "Español", ui: true },
  { code: "FR", name: "French", native: "Français", ui: true },
  { code: "AR", name: "Arabic", native: "العربية", ui: true },
  { code: "KN", name: "Kannada", native: "ಕನ್ನಡ", ui: false },
  { code: "ML", name: "Malayalam", native: "മലയാളം", ui: false },
  { code: "PA", name: "Punjabi", native: "ਪੰਜਾਬੀ", ui: false },
  { code: "UR", name: "Urdu", native: "اردو", ui: false },
  { code: "PT", name: "Portuguese", native: "Português", ui: false },
  { code: "DE", name: "German", native: "Deutsch", ui: false },
];

const KEYS = ["home", "explore", "categories", "myAgents", "search", "profile", "support", "talk", "demo", "viewAll", "choosePlan", "save", "saved", "free"] as const;
export type TKey = (typeof KEYS)[number];

const T: Record<string, readonly string[]> = {
  EN: ["Home", "Explore Agents", "Categories", "My Agents", "Search agents", "Profile", "Help & Support", "Talk to Agent", "Try Demo", "View All", "Choose Plan", "Save", "Saved", "Free"],
  HI: ["होम", "एजेंट खोजें", "श्रेणियाँ", "मेरे एजेंट", "एजेंट खोजें", "प्रोफ़ाइल", "मदद और सहायता", "एजेंट से बात करें", "डेमो देखें", "सभी देखें", "प्लान चुनें", "सेव करें", "सेव किया", "मुफ़्त"],
  BN: ["হোম", "এজেন্ট খুঁজুন", "বিভাগ", "আমার এজেন্ট", "এজেন্ট খুঁজুন", "প্রোফাইল", "সাহায্য", "এজেন্টের সাথে কথা বলুন", "ডেমো দেখুন", "সব দেখুন", "প্ল্যান বেছে নিন", "সেভ করুন", "সেভ হয়েছে", "ফ্রি"],
  TA: ["முகப்பு", "ஏஜென்ட்களைத் தேடு", "வகைகள்", "என் ஏஜென்ட்கள்", "ஏஜென்ட்களைத் தேடு", "சுயவிவரம்", "உதவி", "ஏஜென்டுடன் பேசு", "டெமோ பார்", "அனைத்தும் காண்", "திட்டத்தைத் தேர்ந்தெடு", "சேமி", "சேமிக்கப்பட்டது", "இலவசம்"],
  TE: ["హోమ్", "ఏజెంట్లను వెతకండి", "వర్గాలు", "నా ఏజెంట్లు", "ఏజెంట్లను వెతకండి", "ప్రొఫైల్", "సహాయం", "ఏజెంట్‌తో మాట్లాడండి", "డెమో చూడండి", "అన్నీ చూడండి", "ప్లాన్ ఎంచుకోండి", "సేవ్ చేయండి", "సేవ్ అయింది", "ఉచితం"],
  MR: ["होम", "एजंट शोधा", "श्रेणी", "माझे एजंट", "एजंट शोधा", "प्रोफाइल", "मदत", "एजंटशी बोला", "डेमो पहा", "सर्व पहा", "प्लॅन निवडा", "सेव्ह करा", "सेव्ह केले", "मोफत"],
  GU: ["હોમ", "એજન્ટ શોધો", "શ્રેણીઓ", "મારા એજન્ટ", "એજન્ટ શોધો", "પ્રોફાઇલ", "મદદ", "એજન્ટ સાથે વાત કરો", "ડેમો જુઓ", "બધું જુઓ", "પ્લાન પસંદ કરો", "સેવ કરો", "સેવ થયું", "મફત"],
  ES: ["Inicio", "Explorar agentes", "Categorías", "Mis agentes", "Buscar agentes", "Perfil", "Ayuda", "Hablar con el agente", "Probar demo", "Ver todo", "Elegir plan", "Guardar", "Guardado", "Gratis"],
  FR: ["Accueil", "Explorer les agents", "Catégories", "Mes agents", "Rechercher un agent", "Profil", "Aide", "Parler à l'agent", "Essayer la démo", "Tout voir", "Choisir une offre", "Enregistrer", "Enregistré", "Gratuit"],
  AR: ["الرئيسية", "استكشف الوكلاء", "الفئات", "وكلائي", "ابحث عن وكيل", "الملف الشخصي", "المساعدة", "تحدث مع الوكيل", "جرّب العرض", "عرض الكل", "اختر الخطة", "حفظ", "تم الحفظ", "مجاني"],
};

export function translate(lang: string, key: TKey): string {
  const i = KEYS.indexOf(key);
  return T[lang]?.[i] ?? T["EN"]?.[i] ?? key;
}

/** Speech codes used by the browser's voice features. */
export const SPEECH_LOCALE: Record<string, string> = {
  EN: "en-IN", HI: "hi-IN", BN: "bn-IN", TA: "ta-IN", TE: "te-IN", MR: "mr-IN", GU: "gu-IN",
  ES: "es-ES", FR: "fr-FR", AR: "ar-SA", KN: "kn-IN", ML: "ml-IN", PA: "pa-IN", UR: "ur-IN", PT: "pt-PT", DE: "de-DE",
};
