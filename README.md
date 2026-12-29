# Yapgrade: Daily English Speaking Coach

An app for daily speaking practice in English, Hindi and Telugu. Built in phases (see PRD.md).
The app runs on your computer. The AI models run at Google, so there is nothing big to download.

## Set up once
Needs Node.js 20.12 or newer (`node -v`) and a free Gemini key from https://aistudio.google.com/apikey.

1. Run `npm install`.
2. Make a file called `.env.local` with one line: `GEMINI_API_KEY=your-key`. Never commit or share it.

## Run it
```bash
npm run dev
```

Then open http://localhost:3000. Press Ctrl+C to stop.

## The models
| Job | Model | If it is busy |
|---|---|---|
| Stories, chat, corrections, speech to text | `gemini-3.5-flash-lite` | `gemini-3.1-flash-lite` |
| Pronunciation (English) | `gemini-3.1-flash-lite` | `gemini-3.5-flash-lite` |
| Voice | `gemini-3.8-flash-lite-tts` | `gemini-3.8-flash-tts`, `gemini-3.1-flash-tts-preview` |

- The lists are in `lib/ai/gemini.ts`. That is also the only file that reads the key, and it runs on the server only.
- The free key has daily limits. They reset at midnight Pacific time.
- **Privacy:** your recordings and everything you type go to Google. On the free plan Google may use them to improve its products.
- Voices are kept in `.cache/voice`, so the same story is not made twice. You can delete that folder at any time.

## Put it online (Vercel)
Import the GitHub repository at https://vercel.com/new, and before you press Deploy add two Environment Variables:

| Name | Value |
|---|---|
| `GEMINI_API_KEY` | your Gemini key |
| `ACCESS_CODE` | a code you make up, 12 characters or more |

- Mark both as Sensitive, and never start their names with `NEXT_PUBLIC_`.
- You enter the access code once in each browser. It lasts 90 days. Change `ACCESS_CODE` and redeploy to lock everyone out.
- Without `ACCESS_CODE` the online app stays locked. On your own computer it is optional.
- The check is in `lib/access.ts` and `lib/guard.ts`. Every new API route must call `guard()` first.

## Chat with Yap
Tap the robot in the header. Yap first works out what you want (`lib/ai/intent.ts`), then answers to match:

- **"I want to learn bus talk in Telugu"**: four stories to pick from, in that language.
- **"How do I say good night in Hindi?"**: the line, how it sounds, and a Listen button.
- **Anything else**: a chat, questions to practise with, and corrections.

`npx tsx scripts/intent-check.mts` measures how well Yap understands.

The Topics screen has 100 hand-written topics in `lib/topics.ts` and about 1,000 more, built from collections,
in `lib/packs.ts`.

## Learn and Improve
Pick English, Hindi or Telugu in the header. The home screen has these sections:

- **Learn:** pick a situation or a topic. You get a story of two or three paragraphs: English,
  then the new language, then how it sounds. In English you get just the story, with useful phrases explained. Listen to it, then say five of its lines back for stars. The stars compare
  the words we heard with the line; they do not judge your accent.
- **Improve:** talk freely or answer a question in that language, and get your mistakes corrected.
- **Idioms** (English only): 121 idioms with a meaning and an example, written by hand in `lib/idioms.ts`. Listen, read a story with one, or use it yourself.
- **Grammar**: short lessons, 34 for English and 16 each for Hindi and Telugu, on parts of speech and words people mix up (has/have/had, in/on/at), written by hand in `lib/grammar.ts`,
  `lib/grammarHindi.ts` and `lib/grammarTelugu.ts`.
  After your first lesson a daily quiz appears, with a streak. Questions you got wrong come back in it (`lib/useDaily.ts`).

After a story, after your corrections in an idiom and in a grammar lesson you can take a quiz of up to ten questions: pick, listen, type, and put words in order.
Each idiom and each grammar lesson has its quiz inside, after you have read it. What you miss can be practised again. `lib/quiz.ts` builds most questions from what you have just read; the coach writes the rest
and then checks them (`lib/ai/quiz.ts`, two requests). Idiom and grammar quizzes use no requests.

How it works:

- Each story is written, then proofread, by the coach (two requests; one for English), and kept in your browser. It can still contain
  mistakes. `npx tsx scripts/proof-check.mts` measures the proofreading.
- The icons come from a small font with only the emoji we use. After adding a new one, run `python3 scripts/emoji-font.py`.
- Eight situations also have hand-written lines in `lib/lessons.ts`, for when the coach cannot be reached.
- To try another text model, add `GEMINI_MODEL=...` to `.env.local`.
- The whole story is read in one recording (`lib/ai/speak.ts`), which is then cut into its lines.

To add a language, start at `lib/languages.ts`.

## Pronunciation
In English, every recording is also checked for words that were said wrong, like "wed-nes-day" (`lib/ai/pronounce.ts`).
An accent is not a mistake, and small differences are filtered out. It can miss a word or be wrong now and then.
Hindi and Telugu do not have it: the free models missed most mistakes there.

## Compare models
```bash
npm run eval            # English
npm run eval -- te      # or hi
GEMINI_MODEL=<other-model> npm run eval
```

Settings are in `.env.local`. Restart `npm run dev` after changing them.
