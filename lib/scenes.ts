// Role plays: who you are, who Yap is, and the line Yap starts with. Written by hand, so starting one uses no requests.
import type { LanguageId } from "./languages";

export type Scene = {
  id: string;
  icon: string;
  title: string;
  about: string; // shown to you: who you are and what you want
  me: string; // who you play
  yap: string; // who Yap plays
  goal: string;
  start: Record<LanguageId, string>;
  meaning: string; // the first line in English
};

const scene = (id: string, icon: string, title: string, me: string, yap: string, goal: string, about: string, en: string, hi: string, te: string): Scene =>
  ({ id, icon, title, me, yap, goal, about, start: { en, hi, te }, meaning: en });

export const SCENES: Scene[] = [
  scene("interview", "💼", "Job interview", "someone applying for a job", "a friendly but careful interviewer", "show that you fit the job", "You want the job. Yap asks the questions.",
    "Hello, thanks for coming in today. Please tell me a little about yourself.", "नमस्ते, आने के लिए धन्यवाद। अपने बारे में थोड़ा बताइए।", "నమస్తే, వచ్చినందుకు ధన్యవాదాలు. మీ గురించి కొంచెం చెప్పండి."),
  scene("client", "🤝", "Unhappy client", "the person in charge of a late project", "a client whose project is late", "calm the client and agree on a new date", "The project is late. Keep the client on your side.",
    "Hi. I expected the work last Friday and I still have nothing. What is going on?", "नमस्ते। काम पिछले शुक्रवार को मिलना था, पर अभी तक कुछ नहीं आया। क्या हो रहा है?", "నమస్తే. పని గత శుక్రవారం రావాలి, కానీ ఇంకా ఏమీ రాలేదు. ఏం జరుగుతోంది?"),
  scene("shop", "🛒", "At the shop", "a customer who wants a good price", "a cheerful shopkeeper who does not lower prices easily", "buy something at a price you like", "Find what you need and ask for a better price.",
    "Hello! Come in, come in. What are you looking for today?", "नमस्ते! आइए, आइए। आज आपको क्या चाहिए?", "నమస్తే! రండి, రండి. ఈరోజు మీకు ఏం కావాలి?"),
  scene("doctor", "🩺", "At the doctor", "a patient", "a kind doctor", "explain what is wrong and understand what to do", "You do not feel well. Explain what is wrong.",
    "Good morning. Please sit down. What is the problem?", "नमस्ते। बैठिए। क्या तकलीफ़ है?", "నమస్తే. కూర్చోండి. ఏమి ఇబ్బందిగా ఉంది?"),
  scene("raise", "📊", "Asking for a raise", "an employee who wants more pay", "a fair manager with a small budget", "explain why you should earn more", "You have done good work. Make your case.",
    "Hi, come in. You wanted to talk to me about something?", "आइए, बैठिए। आप मुझसे कुछ बात करना चाहते थे?", "రండి, కూర్చోండి. మీరు నాతో ఏదో మాట్లాడాలన్నారు?"),
  scene("restaurant", "🍽️", "At a restaurant", "a guest", "a waiter in a busy restaurant", "order a meal and ask about the dishes", "Order a meal and ask what is in it.",
    "Good evening! Are you ready to order, or would you like some help?", "नमस्ते! आप ऑर्डर देंगे, या मैं कुछ मदद करूँ?", "నమస్తే! ఆర్డర్ ఇస్తారా, లేదా నేను సహాయం చేయనా?"),
  scene("flat", "🏠", "Renting a flat", "someone looking for a flat", "the owner of the flat", "find out what you need and agree on the rent", "You like the flat. Ask your questions and discuss the rent.",
    "Hello, welcome. This is the flat. What would you like to know?", "नमस्ते, आइए। यह फ्लैट है। आप क्या जानना चाहते हैं?", "నమస్తే, రండి. ఇదే ఫ్లాట్. మీరు ఏం తెలుసుకోవాలనుకుంటున్నారు?"),
  scene("party", "🎉", "Meeting someone new", "a guest at a party who knows nobody", "another guest, open and curious", "keep the conversation going and find something in common", "You know nobody here. Get to know someone.",
    "Hi! I don’t think we have met. How do you know the host?", "नमस्ते! शायद हम पहले नहीं मिले। आप यहाँ किसे जानते हैं?", "నమస్తే! మనం ఇంతకు ముందు కలవలేదు అనుకుంటా. మీకు ఇక్కడ ఎవరు తెలుసు?"),
];

export const ANSWERS = 6; // your turns before the scene ends
export const FEWEST = 2; // turns you need before you can ask for the review
