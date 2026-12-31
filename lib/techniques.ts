// Ways to build a clear answer, step by step. Improve suggests one for each question, and the feedback checks its steps.
// To add one: add it here. The plan, the menu, the prompt and the feedback all read this list.
import type { LanguageId } from "./languages";

// ask = shown to you before you speak. find = tells the model which words belong to this step.
// start = a way to begin the step, shown when you missed it.
export type Step = { name: string; ask: string; find: string; start: Record<LanguageId, string> };
export type Technique = { name: string; use: string; steps: Step[] };

const step = (name: string, ask: string, find: string, en: string, hi: string, te: string): Step => ({ name, ask, find, start: { en, hi, te } });

export const TECHNIQUE_IDS = ["prep", "answer", "three", "what", "time", "simple", "star", "but", "solve", "aida", "sbi", "desc"] as const;
export type TechniqueId = (typeof TECHNIQUE_IDS)[number];

export const TECHNIQUES: Record<TechniqueId, Technique> = {
  prep: { name: "PREP", use: "Opinions and sudden questions", steps: [
    step("Point", "What do you think?", "their main point or opinion", "I think…", "मुझे लगता है कि…", "నా అభిప్రాయం ఏమిటంటే…"),
    step("Reason", "Why?", "why they think so", "The main reason is…", "इसकी मुख्य वजह यह है कि…", "దానికి ముఖ్య కారణం ఏమిటంటే…"),
    step("Example", "When did you see this?", "an example, a story or a detail that shows it", "For example…", "उदाहरण के लिए…", "ఉదాహరణకు…"),
    step("Point again", "Say your point once more", "the closing words that come back to the main point, like \"So that is why I ...\". A last detail or fact is not that: then it is \"\"", "So that is why I…", "इसीलिए मैं…", "అందుకే నేను…"),
  ] },
  answer: { name: "Answer first", use: "Direct questions and requests", steps: [
    step("Answer", "Say it in one sentence", "the direct answer to the question, or the request itself", "The short answer is…", "सीधा जवाब यह है कि…", "సూటిగా చెప్పాలంటే…"),
    step("Details", "What else should they know?", "details that explain or support the answer or the request", "To give you more detail…", "थोड़ा और बताऊँ तो…", "ఇంకొంచెం వివరంగా చెప్పాలంటే…"),
  ] },
  three: { name: "Rule of three", use: "Strengths, descriptions, lists", steps: [
    step("First point", "Your strongest one", "the first separate point", "First…", "पहली बात…", "మొదటిది…"),
    step("Second point", "Something different", "a second, different point", "Second…", "दूसरी बात…", "రెండోది…"),
    step("Third point", "One they will remember", "a third, different point", "And finally…", "और आख़िरी बात…", "చివరిగా…"),
  ] },
  what: { name: "What? So what? Now what?", use: "Updates and lessons", steps: [
    step("What?", "What happened?", "the fact: what happened or what the situation is", "Here is what happened…", "हुआ यह कि…", "జరిగింది ఏమిటంటే…"),
    step("So what?", "Why does it matter?", "why the fact matters: its effect or what it means", "This matters because…", "यह ज़रूरी है क्योंकि…", "ఇది ముఖ్యం, ఎందుకంటే…"),
    step("Now what?", "What comes next?", "the next step: what they or others will do now", "The next step is…", "अब अगला कदम यह है कि…", "ఇప్పుడు చేయాల్సింది ఏమిటంటే…"),
  ] },
  time: { name: "Past, present, future", use: "Talking about yourself", steps: [
    step("Past", "How did it start?", "how things were before", "I started by…", "शुरुआत में…", "మొదట్లో…"),
    step("Present", "How is it now?", "how things are now", "Right now…", "अभी…", "ప్రస్తుతం…"),
    step("Future", "What do you want next?", "plans, hopes or what comes next", "Next, I want to…", "आगे चलकर मैं…", "ఇక ముందు నేను…"),
  ] },
  simple: { name: "Explain it simply", use: "Making hard things easy", steps: [
    step("Simple idea", "What is it, in easy words?", "what the thing is, in easy words", "Put simply, it is…", "आसान शब्दों में…", "సులభంగా చెప్పాలంటే…"),
    step("Comparison", "What is it like?", "a comparison with something from everyday life", "It is a bit like…", "यह कुछ ऐसा है जैसे…", "ఇది ఎలా ఉంటుందంటే…"),
    step("Example", "Where would you see it?", "one real example of it. A comparison is not an example", "For example…", "उदाहरण के लिए…", "ఉదాహరణకు…"),
  ] },
  star: { name: "STAR", use: "Real stories from work and life", steps: [
    step("Situation", "Where and when was it?", "the background: where, when or what was going on", "Last year, when I was…", "पिछले साल जब मैं…", "గత సంవత్సరం నేను…"),
    step("Task", "What was your job?", "what they were responsible for or had to achieve. The background alone is not a task", "I had to…", "मेरी ज़िम्मेदारी थी…", "నా బాధ్యత ఏమిటంటే…"),
    step("Action", "What did you do?", "what they themselves did about it", "So I…", "इसलिए मैंने…", "అందుకని నేను…"),
    step("Result", "How did it end?", "what came out of it", "In the end…", "आख़िर में…", "చివరికి…"),
  ] },
  but: { name: "And, but, therefore", use: "Short stories", steps: [
    step("And", "Who, where, and what was normal?", "the setting: who, where and what was going on", "I was… and…", "मैं… और…", "నేను… ఇంకా…"),
    step("But", "What went wrong or changed?", "the problem, surprise or change", "But then…", "लेकिन तभी…", "కానీ అప్పుడే…"),
    step("Therefore", "What happened because of it?", "what happened because of the problem or change", "So…", "इसलिए…", "అందువల్ల…"),
  ] },
  solve: { name: "Problem, solution, benefit", use: "Suggesting an idea", steps: [
    step("Problem", "What is wrong today?", "what is wrong or missing", "The problem is…", "समस्या यह है कि…", "సమస్య ఏమిటంటే…"),
    step("Solution", "What do you suggest?", "what they suggest doing", "What I suggest is…", "मेरा सुझाव है कि…", "నా సలహా ఏమిటంటే…"),
    step("Benefit", "What do we gain?", "what gets better because of the suggestion", "That way, we…", "इससे हमें…", "దీనివల్ల మనకు…"),
  ] },
  aida: { name: "AIDA", use: "Selling and presenting", steps: [
    step("Attention", "Open with a surprise", "an opening that catches the listener: a question, a surprising fact or a bold line", "Did you know that…", "क्या आप जानते हैं कि…", "మీకు తెలుసా…"),
    step("Interest", "Why is it about them?", "why the topic matters to the listener", "You probably know the feeling…", "आपके साथ भी ऐसा होता होगा…", "మీకూ ఇలా అనిపించే ఉంటుంది…"),
    step("Desire", "What will they love?", "what makes the offer or idea attractive", "Imagine…", "ज़रा सोचिए…", "ఒక్కసారి ఊహించండి…"),
    step("Action", "What should they do now?", "what the listener is asked to do", "So today, try…", "तो आज ही…", "కాబట్టి ఈరోజే…"),
  ] },
  sbi: { name: "SBI", use: "Giving kind feedback", steps: [
    step("Situation", "When and where was it?", "when and where it happened", "In the meeting yesterday…", "कल की मीटिंग में…", "నిన్నటి మీటింగ్‌లో…"),
    step("Behaviour", "What did they do?", "what the other person did or said", "I noticed that you…", "मैंने देखा कि आपने…", "మీరు… చేయడం నేను గమనించాను"),
    step("Impact", "What did it cause?", "the effect it had on people or on the work", "Because of that…", "इसकी वजह से…", "దానివల్ల…"),
  ] },
  desc: { name: "DESC", use: "Saying no, solving a conflict", steps: [
    step("Describe", "What are the facts?", "the facts of the situation, without blame", "At the moment…", "इस समय…", "ప్రస్తుతం…"),
    step("Express", "How do you feel about it?", "how they feel or why it is a problem for them", "I feel…", "मुझे लगता है…", "నాకు… అనిపిస్తోంది"),
    step("Specify", "What do you want instead?", "what they ask for or offer instead", "What I would like is…", "मैं चाहता/चाहती हूँ कि…", "నేను కోరేది ఏమిటంటే…"),
    step("Consequence", "What gets better then?", "what will happen or improve if that is done", "That way…", "इससे…", "అలా చేస్తే…"),
  ] },
};

// Simple rules, in order: the first match wins. No request needed.
// Anything else, like "Order a coffee", gets "Answer first": say what you want, then the details.
const RULES: [RegExp, TechniqueId][] = [
  [/hire you|a (teacher|neighbour) you|\b(usual|typical)\b.*(trip|day)/i, "three"],
  [/^tell a .*story/i, "but"],
  [/says no\. what do you say|end a disagreement/i, "desc"],
  [/^apologi[sz]e|^(say|tell) .*\b(late|missed|wrong|broken|cancel)/i, "what"],
  [/^ask for a (promotion|raise)|^(compare|if you)\b|argue the other side|agree or disagree/i, "prep"],
  [/^change .*mind|^invent a better/i, "solve"],
  [/speech|toast|a few words|perfect .*\bday\b|^(plan|recommend)\b/i, "three"],
  [/^explain (that|something|a change|what happens|how you will)\b|^tell .* that something/i, "what"],
  [/^(give|share)\b.*\bfeedback/i, "sbi"],
  [/^(say no|refuse|turn down|complain|calm)\b|politely (refuse|say no|disagree)|\b(unhappy|angry) (client|customer|guest)|disagree with (your|a) (boss|manager)/i, "desc"],
  [/about yourself|introduce yourself|your career|see yourself|your (work )?journey|in (two|five|ten) years|how has .* changed/i, "time"],
  [/^tell me about (helping|leading|solving|working)\b|\b(a|the) time (you|when)|mistake you made|challenging project|disagreement|conflict|problem you (have )?solved|under pressure|proud of|hardest (bug|project|problem)/i, "star"],
  [/^(open|start) a (talk|speech|presentation)|^(sell|advertise)\b/i, "aida"],
  [/^(persuade|convince|pitch|suggest|propose)\b|your solution|problem with/i, "solve"],
  [/\bupdate\b|progress|is done and|what happened|(you|have) learned|taught you|^explain (a|the) (delay|graph)/i, "what"],
  [/^tell me the story|^(describe|tell me about) .*\b(trip|journey|day|dream|disaster|adventure|surprise|accident)\b|went wrong|ruined|best day|your worst|funniest|last (sunday|weekend)|you remember/i, "but"],
  [/^explain why|^why\b|\bwhy\?|\bwhy or why not|^(should|would|could|is|are|does|do|can|will)\b|better than|^which\b|favourite|do you (prefer|think)/i, "prep"],
  [/^(explain|teach)\b/i, "simple"],
  [/strengths|good at|^what makes|qualities|^describe\b|^talk about\b/i, "three"],
];
export const suggest = (question: string): TechniqueId => RULES.find(([rule]) => rule.test(question.trim()))?.[1] ?? "answer";

// "So what?" → "so_what": the name of the field the model fills in.
export const keyOf = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
