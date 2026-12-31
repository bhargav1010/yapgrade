# PRD: Daily English Speaking Coach (local MVP)

## 1. Goal
Help me speak richer, clearer, more natural English through daily practice.
Loop: pick a question, speak, check transcript, get feedback, try again.

## 2. Users
Me and one friend. It runs locally first. No login, no database.

## 3. Screens
**Home**
- Greeting with my name (asked once, saved in the browser) and a short description
- "How's your day going?" free talk card
- "Ask your own topic" text field
- Search across topics and questions
- 1,000+ topics with icons in one scrolling list. A card opens its 5 questions
- Sticky header. Chat, opened by the robot in the header: writes questions for any topic, corrects messages

**Practice**
- Question, level (Beginner, Intermediate, Advanced), suggested duration (30, 60, 90 s)
- Record, Stop, Play, Re-record, Transcribe
- Editable transcript, then "Get feedback"
- Left: original, corrected, polished (more natural and richer)
- Right: up to 4 mistakes, each with original, improved, explanation, example
- One strength and one next step
- "Try again" (same question) and "Next question"

**How you spoke** (after every talk)
- Speed, long pauses, filler words, repeated words, the ups and downs of the voice; the answer in three tones
- Speaking techniques (PREP, STAR and 10 more): one suggested for every topic question, its steps shown while you speak, then checked in the feedback

**Ways to practise** (in Improve)
- Role play with follow-up questions and a review; 30-second challenge; the same talk in 2 minutes, 90 and 60 seconds
- My mistakes: they come back after 1, 3, 7 and 14 days. Progress: charts from numbers saved in the browser

**Learning another language** (Hindi, Telugu; menus stay in English)
- For complete beginners: a situation in English, the line in the language, how it sounds in English letters
- Listen (normal or slow), say it back, get up to 3 stars, then a short listening round
- Say a whole paragraph after listening: the words that were not heard are marked. The voice is drawn beside Yap's
- Best stars for each situation are saved in the browser

**Voice** (inside Learn and Improve, all three languages)
- Improve: after a talk, Yap says the corrected answer with clear ups and downs. Say it again and see before and after
- Learn: the same words said in different ways: feelings, up or down at the end; in English also word stress and speaking to people
- Listen, say it, see your voice beside Yap's and what to change. Recordings are measured in the browser and not sent anywhere

**Idioms** (English only)
- Next to Learn and Improve: meaning, example, voice, a story with the idiom

**Grammar** (each language has its own lessons)
- Parts of speech and confusing words: when to use each, an example, a common mistake
- A daily quiz from completed lessons, with a streak; missed questions come back

**Quiz**
- Up to ten questions in different directions after a story, after corrections, and inside each idiom and grammar lesson
- Missed questions can be practised again

**History**
- Past rounds grouped by day, with a daily streak and a delete button

## 4. Rules
- Recording stops at 120 s. Reject empty transcripts
- Audio is never saved; temporary files are deleted
- Keep my meaning. Never add facts
- Valid Indian and British English is not a mistake
- Casual talk stays casual
- No mistakes is a valid result: show a short positive message
- Level changes the duration and the depth of feedback
- No accent or confidence scoring. Lesson stars only check which words were heard
- Show clear errors: mic blocked, service not running, invalid AI reply

## 5. Design
| Token | Value |
|---|---|
| Background / Quiet panel | #F8FAFC / #F1F5F9 |
| Surface | #FFFFFF |
| Text / Muted | #0F172A / #475569 |
| Primary (buttons, chosen) | #2563EB on white, #EFF6FF behind |
| Welcome panel | #0B1220 with two blue lights, #60A5FA for the blue words |
| Card groups (tile / icon) | #DBEAFE / #1D4ED8, #CCFBF1 / #0F766E, #EDE9FE / #6D28D9, #FEF3C7 / #B45309, #FFE4E6 / #BE123C |
| Error | #B91C1C on #FEF2F2 |
| Success | #166534 on #DCFCE7 |
| Border | #E2E8F0 |

Lato for body, Lato Black (900) for headings, with the last words of a big title in blue. Minimum text 14 px.
Clean and bold, like the reel: 20 px card corners, 12 px buttons, soft shadows, a soft blue light at the top of the page, no cartoons, one line style for icons. Movement means something: voice waves, lines being read, a correction happening, quiz answers. No bouncing. Works on desktop and mobile widths.
Mark mistakes with strikethrough and arrows, not colour alone.

## 6. Stack
| Need | Choice |
|---|---|
| App | Next.js (App Router), React, TypeScript, Tailwind |
| Recording | MediaRecorder |
| Speech to text | Gemini (online, free key) |
| Coach | Gemini (online, free key) |
| Voice | Gemini (online, free key) |
| Validation | Zod |
| Storage | localStorage |

Later, optional: Vercel deployment with an access code.

## 7. Flow
Browser → POST /api/transcribe → Gemini (16 kHz mono WAV, made in the browser)
Browser → POST /api/analyze → Gemini (JSON schema) → Zod check → browser

## 8. AI response
```json
{
  "corrected": "string",
  "polished": "string",
  "items": [
    {
      "category": "grammar | vocabulary | structure | expression | communication",
      "type": "error | style",
      "original": "exact phrase from the transcript",
      "improved": "string",
      "explanation": "one simple sentence",
      "example": "string"
    }
  ],
  "strength": "string",
  "nextStep": "string"
}
```

## 9. Starter questions
**Daily life:** What did you do this morning? / How do you usually spend your weekend? / What habit would you like to build? / Describe your neighbourhood. / What made you happy recently?

**Job interviews:** Tell me about yourself. / What are your strengths? / Describe a challenging project. / Why do you want this job? / Where do you see yourself in five years?

**Workplace:** What are you working on today? / How would you ask for more time on a task? / Describe a disagreement with a teammate. / How would you ask for help? / Give an update on a delayed task.

**Client meetings:** Introduce yourself to a new client. / Explain your project's progress. / How would you handle an unhappy client? / Explain why a deadline must move. / How would you politely refuse a request?

**Travel:** Describe a memorable trip. / Where would you like to visit, and why? / Ask for directions to a station. / Check in at a hotel. / Explain a problem with your booking.

**Food and shopping:** What is your favourite dish? / Order a meal at a restaurant. / Explain how to cook something simple. / Return a faulty product. / Compare online and in-store shopping.

**Technology:** Which app do you use most? / Explain your job to a child. / How has AI changed your work? / Describe a bug you fixed. / Should people limit screen time?

**Education and learning:** What are you learning now? / Why are you improving your English? / Describe a teacher you remember. / How do you learn a new skill? / Are online courses effective?

**Social conversations:** Introduce yourself at a party. / Describe a close friend. / What movie did you enjoy recently? / How would you invite someone to dinner? / What do you do to relax?

**Public speaking:** Give a one-minute talk about your hobby. / Persuade us to exercise daily. / Describe a person who inspires you. / Share a lesson from a mistake. / What would you change about your city?

## 10. Not in this version
Login, database, live transcription,
pronunciation scoring, LangChain, payments.

## 11. Done when
I can pick a question or free talk, record, fix the transcript, see corrections and
mistakes, try again, and find the round in History, all running on my Mac.

## 12. Mac setup
```bash
brew install node
npm install
npm run dev      # needs GEMINI_API_KEY in .env.local
```
