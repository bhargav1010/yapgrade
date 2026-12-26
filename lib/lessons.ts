// Everyday situations, and what to say in them in the language you are learning.
// These lines are written by hand, so they work without the language model.
import type { LanguageId } from "./languages";

export type Line = { en: string; text: string; roman: string }; // roman = how it sounds, in English letters. Empty for English.
export type Lesson = { id: string; icon: string; title: string; scene: string; lines: Line[] };

type Said = [text: string, roman: string];
type Source = { id: string; icon: string; title: string; scene: string; en: string[] } & Record<Exclude<LanguageId, "en">, Said[]>;

const SOURCES: Source[] = [
  {
    id: "say-hello", icon: "👋", title: "Say hello", scene: "Your new neighbour opens the door and smiles at you.",
    en: ["Hello.", "How are you?", "I am fine.", "My name is Ravi.", "Nice to meet you."],
    hi: [["नमस्ते।", "namaste"], ["आप कैसे हैं?", "aap kaise hain?"], ["मैं ठीक हूँ।", "main theek hoon"], ["मेरा नाम रवि है।", "mera naam Ravi hai"], ["आपसे मिलकर अच्छा लगा।", "aapse milkar achchha laga"]],
    te: [["నమస్కారం.", "namaskaaram"], ["మీరు ఎలా ఉన్నారు?", "meeru elaa unnaaru?"], ["నేను బాగున్నాను.", "nenu baagunnaanu"], ["నా పేరు రవి.", "naa peru Ravi"], ["మిమ్మల్ని కలవడం సంతోషంగా ఉంది.", "mimmalni kalavadam santoshangaa undi"]],
  },
  {
    id: "tea-stall", icon: "☕", title: "At the tea stall", scene: "It is raining, the tea smells amazing, and the seller is looking at you.",
    en: ["One tea, please.", "Less sugar, please.", "How much is it?", "The tea is very good.", "Thank you."],
    hi: [["एक चाय दीजिए।", "ek chaay deejiye"], ["चीनी कम डालिए।", "cheeni kam daaliye"], ["कितने पैसे हुए?", "kitne paise hue?"], ["चाय बहुत अच्छी है।", "chaay bahut achchhi hai"], ["धन्यवाद।", "dhanyavaad"]],
    te: [["ఒక టీ ఇవ్వండి.", "oka tea ivvandi"], ["చక్కెర తక్కువ వేయండి.", "chakkera takkuva veyandi"], ["ఎంత అయింది?", "enta ayindi?"], ["టీ చాలా బాగుంది.", "tea chaalaa baagundi"], ["ధన్యవాదాలు.", "dhanyavaadaalu"]],
  },
  {
    id: "auto-ride", icon: "🛺", title: "Take an auto", scene: "You are late, and one empty auto is coming your way.",
    en: ["Will you go to the station?", "How much will you charge?", "Please go slowly.", "Turn left here.", "Stop here."],
    hi: [["स्टेशन चलेंगे?", "station chalenge?"], ["कितना लेंगे?", "kitna lenge?"], ["धीरे चलिए।", "dheere chaliye"], ["यहाँ से बाएँ मुड़िए।", "yahaan se baayen mudiye"], ["यहाँ रोकिए।", "yahaan rokiye"]],
    te: [["స్టేషన్‌కి వస్తారా?", "station-ki vastaaraa?"], ["ఎంత తీసుకుంటారు?", "enta teesukuntaaru?"], ["నెమ్మదిగా వెళ్ళండి.", "nemmadigaa vellandi"], ["ఇక్కడ ఎడమ వైపు తిప్పండి.", "ikkada edama vaipu tippandi"], ["ఇక్కడ ఆపండి.", "ikkada aapandi"]],
  },
  {
    id: "market", icon: "🥭", title: "Bargain at the market", scene: "The mangoes look perfect. The price does not.",
    en: ["How much is this?", "This is very expensive.", "Please reduce it a little.", "Give me one kilo.", "I don't want this."],
    hi: [["यह कितने का है?", "yeh kitne ka hai?"], ["यह बहुत महँगा है।", "yeh bahut mehnga hai"], ["थोड़ा कम कीजिए।", "thoda kam keejiye"], ["एक किलो दीजिए।", "ek kilo deejiye"], ["मुझे यह नहीं चाहिए।", "mujhe yeh nahin chaahiye"]],
    te: [["ఇది ఎంత?", "idi enta?"], ["ఇది చాలా ఖరీదు.", "idi chaalaa khareedu"], ["కొంచెం తగ్గించండి.", "konchem tagginchandi"], ["ఒక కిలో ఇవ్వండి.", "oka kilo ivvandi"], ["ఇది నాకు వద్దు.", "idi naaku vaddu"]],
  },
  {
    id: "restaurant", icon: "🍛", title: "Eat out", scene: "You are very hungry, and the waiter has finally arrived.",
    en: ["Water, please.", "I want vegetarian food.", "Not too spicy, please.", "The food is very good.", "The bill, please."],
    hi: [["पानी दीजिए।", "paani deejiye"], ["मुझे शाकाहारी खाना चाहिए।", "mujhe shaakaahaari khaana chaahiye"], ["मिर्च कम डालिए।", "mirch kam daaliye"], ["खाना बहुत अच्छा है।", "khaana bahut achchha hai"], ["बिल दीजिए।", "bill deejiye"]],
    te: [["మంచినీళ్ళు ఇవ్వండి.", "manchineellu ivvandi"], ["నాకు శాకాహారం కావాలి.", "naaku shaakaahaaram kaavaali"], ["కారం తక్కువ వేయండి.", "kaaram takkuva veyandi"], ["భోజనం చాలా బాగుంది.", "bhojanam chaalaa baagundi"], ["బిల్లు ఇవ్వండి.", "billu ivvandi"]],
  },
  {
    id: "lost", icon: "🗺", title: "Get un-lost", scene: "Your phone battery is dead, and every street looks the same.",
    en: ["Where is the bus stop?", "Is it far?", "I don't know the way.", "Please say it again.", "I know a little of the language."],
    hi: [["बस स्टॉप कहाँ है?", "bus stop kahaan hai?"], ["क्या वह दूर है?", "kya vah door hai?"], ["मुझे रास्ता नहीं पता।", "mujhe raasta nahin pata"], ["फिर से बोलिए।", "phir se boliye"], ["मुझे थोड़ी हिंदी आती है।", "mujhe thodi Hindi aati hai"]],
    te: [["బస్ స్టాప్ ఎక్కడ ఉంది?", "bus stop ekkada undi?"], ["అది దూరమా?", "adi dooramaa?"], ["నాకు దారి తెలియదు.", "naaku daari teliyadu"], ["మళ్ళీ చెప్పండి.", "mallee cheppandi"], ["నాకు తెలుగు కొంచెం వచ్చు.", "naaku Telugu konchem vachchu"]],
  },
  {
    id: "phone-a-friend", icon: "📞", title: "Phone a friend", scene: "Your friend picks up on the first ring. Suspicious.",
    en: ["Where are you?", "I am at home.", "Let's meet tomorrow.", "At what time?", "Let's talk later."],
    hi: [["आप कहाँ हैं?", "aap kahaan hain?"], ["मैं घर पर हूँ।", "main ghar par hoon"], ["कल मिलते हैं।", "kal milte hain"], ["कितने बजे?", "kitne baje?"], ["बाद में बात करते हैं।", "baad mein baat karte hain"]],
    te: [["మీరు ఎక్కడ ఉన్నారు?", "meeru ekkada unnaaru?"], ["నేను ఇంట్లో ఉన్నాను.", "nenu intlo unnaanu"], ["రేపు కలుద్దాం.", "repu kaluddaam"], ["ఎన్ని గంటలకు?", "enni gantalaku?"], ["తర్వాత మాట్లాడుకుందాం.", "tarvaata maatlaadukundaam"]],
  },
  {
    id: "get-help", icon: "🤒", title: "Get help", scene: "Your head hurts, and you need someone to help you.",
    en: ["Please help me.", "I am not feeling well.", "I have a headache.", "Where is the hospital?", "Call a doctor."],
    hi: [["मेरी मदद कीजिए।", "meri madad keejiye"], ["मेरी तबीयत ठीक नहीं है।", "meri tabeeyat theek nahin hai"], ["मेरे सिर में दर्द है।", "mere sir mein dard hai"], ["अस्पताल कहाँ है?", "aspataal kahaan hai?"], ["डॉक्टर को बुलाइए।", "doctor ko bulaaiye"]],
    te: [["నాకు సహాయం చేయండి.", "naaku sahaayam cheyandi"], ["నాకు ఒంట్లో బాగాలేదు.", "naaku ontlo baagaaledu"], ["నాకు తలనొప్పిగా ఉంది.", "naaku talanoppigaa undi"], ["ఆసుపత్రి ఎక్కడ ఉంది?", "aasupatri ekkada undi?"], ["డాక్టర్‌ని పిలవండి.", "doctor-ni pilavandi"]],
  },
];

export const lessonsFor = (language: LanguageId): Lesson[] =>
  SOURCES.map((source) => {
    const { id, icon, title, scene, en } = source;
    const said: Said[] = language === "en" ? en.map((text) => [text, ""]) : source[language];
    return { id, icon, title, scene, lines: said.map(([text, roman], i) => ({ en: en[i], text, roman })) };
  });
