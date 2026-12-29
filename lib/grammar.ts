// The Grammar section: parts of speech, and small words that people mix up. Written by hand.
// English is here; Hindi and Telugu have their own lessons, because people mix up other things there.
// rules:  word | when to use it | an example, with the word between stars
// drills: a sentence with the answer between stars | wrong answers | why (left out when the answer is one of the rules)
// Only ONE of the answers may be right in a drill, so add a clue such as "now" or "yesterday".
import { HINDI_MIXUPS, HINDI_PARTS } from "./grammarHindi";
import { TELUGU_MIXUPS, TELUGU_PARTS } from "./grammarTelugu";
import type { LanguageId } from "./languages";

type Source = { id: string; icon: string; title: string; idea: string; rules: string; trap: [wrong: string, right: string]; drills: string };

// In Hindi and Telugu everything also says how it sounds, and what it means. A word and its sound are written word=sound.
// rules:  word=sound | when to use it | example | how it sounds | in English
// drills: sentence | how it sounds | in English | wrong answers | why
export type ForeignSource = Omit<Source, "trap"> & { sound: string; trap: [wrong: [string, string], right: [string, string]] };

type Marked = { before: string; used: string; after: string };
type Extra = { roman?: Marked; en?: string }; // for Hindi and Telugu
export type Rule = Marked & Extra & { word: string; sound?: string; when: string };
// part = the drill asks what kind of word it is, compare = when to use the wrong answers, for the ones the lesson explains
export type Drill = Marked & Extra & { id: string; lesson: string; wrong: { text: string; roman?: string }[]; why: string; compare: Rule[]; part?: string; parts?: string[] };
export type GrammarLesson = { id: string; icon: string; title: string; sound?: string; idea: string; rules: Rule[]; trap: { text: string; roman?: string }[]; drills: Drill[]; group: string };

// In these the marked word is the only one of its kind in the sentence, because the quiz also asks you to find it.
const PARTS: Source[] = [
  { id: "noun", icon: "🏠", title: "Noun", idea: "names a person, place, thing or idea",
    rules: `person or animal|someone or some creature|My *teacher* is kind.\nplace|somewhere you can be|We live in a *city*.\nthing|something you can touch or see|The *phone* is ringing.\nidea or feeling|something you cannot touch|*Honesty* matters.`,
    trap: ["I need some advices.", "I need some advice."],
    drills: `The *dog* barked loudly.\nShe bought a new *car*.\n*Happiness* is important.\nThey painted the *kitchen* yellow.\nHe quickly closed the *door*.\nOur *doctor* was very patient.` },
  { id: "pronoun", icon: "👤", title: "Pronoun", idea: "stands in for a noun, so you don't repeat it",
    rules: `I, you, he, she, it, we, they|the one who does it|*She* called Ravi.\nme, him, her, us, them|the one it happens to|Ravi called *her*.\nmine, yours, his, hers, ours, theirs|shows who owns it, without the noun|This bag is *mine*.\nmyself, yourself, himself|the same person again|I cut *myself*.`,
    trap: ["My brother he is a doctor.", "My brother is a doctor."],
    drills: `*They* arrived late.\nThe teacher helped *us*.\nRavi saw *her* yesterday.\n*We* cooked dinner together.\nThe red umbrella is *mine*.\nPlease call *him* tonight.` },
  { id: "verb", icon: "🏃", title: "Verb", idea: "says what someone does or is",
    rules: `action|something you do|They *play* cricket.\nbeing|am, is, are, was, were|The tea *is* hot.\nfeeling or thinking|something in your mind|I *know* the answer.\nhelping verb|goes before the main verb|She *can* swim.`,
    trap: ["She happy today.", "She is happy today."],
    drills: `Birds *fly* south in winter.\nMy sister *cooked* rice.\nThe soup *is* cold.\nWe *walked* home slowly.\nRavi *knows* the answer.\nThe baby *slept* quietly.` },
  { id: "adjective", icon: "🎨", title: "Adjective", idea: "describes a noun: what kind, what colour, what size",
    rules: `before a noun|the usual place|It's a *big* house.\nafter is, looks, feels, seems|describes the subject|The house is *big*.\nnever with an s|even when there are many|They have *big* houses.`,
    trap: ["They have two reds cars.", "They have two red cars."],
    drills: `She wore a *beautiful* dress.\nThe water is *cold*.\nHe told us a *funny* story.\nIt was a *long* journey.\nThe *old* bridge collapsed suddenly.\nThey live in a *quiet* village.` },
  { id: "adverb", icon: "🐢", title: "Adverb", idea: "tells you how, when, how often or how much",
    rules: `how|often ends in -ly|He drives *carefully*.\nhow often|always, usually, often, never|I *always* drink tea.\nwhen|soon, now, yesterday, already|They left *yesterday*.\nhow much|very, too, quite, really|The tea is *very* hot.`,
    trap: ["She sings beautiful.", "She sings beautifully."],
    drills: `She sings *beautifully*.\nHe *never* eats meat.\nThe train moved *slowly*.\nWe *often* visit them.\nThey spoke *softly* to the child.\nI *always* carry water.` },
  { id: "preposition", icon: "📦", title: "Preposition", idea: "shows where, when or how two things are connected",
    rules: `place|in, on, at, under, behind, between|The cat is *under* the table.\ntime|in, on, at, before, after, during|We left *before* lunch.\nmovement|to, into, through, across, from|She walked *across* the road.\nother links|with, without, about, by, for|I came *with* my sister.`,
    trap: ["We discussed about the plan.", "We discussed the plan."],
    drills: `The cat slept *under* the bed.\nWe walked *through* the park.\nHe hid *behind* the curtain.\nThe shop is *between* two banks.\nI drink coffee *without* sugar.\nThey talked *about* the film.` },
  { id: "conjunction", icon: "🔗", title: "Conjunction", idea: "joins words or parts of a sentence",
    rules: `and|adds something|I ate rice *and* dal.\nbut|shows a difference|It's old *but* strong.\nor|gives a choice|Tea *or* coffee?\nbecause|gives the reason|I stayed in *because* it rained.\nif|gives the condition|Call me *if* you need help.`,
    trap: ["Although it rained, but we went out.", "Although it rained, we went out."],
    drills: `I like tea *and* coffee.\nShe is small *but* strong.\nWe stayed home *because* it rained.\nCall me *if* you need help.\nHe smiled *although* he was tired.\nDo you want rice *or* bread?` },
  { id: "interjection", icon: "😮", title: "Interjection", idea: "is a short burst of feeling that stands on its own",
    rules: `Wow|surprise or joy|*Wow*! That's huge.\nOuch|pain|*Ouch*! That hurts.\nOops|a small mistake|*Oops*! I dropped it.\nHmm|thinking|*Hmm*, let me check.`,
    trap: ["I wow at the view.", "Wow! What a view!"],
    drills: `*Wow*, this view is amazing!\n*Ouch*, that needle hurts!\n*Oops*, I dropped the glass.\n*Hey*, wait for me!\n*Yay*, we won the match!\n*Ugh*, this milk smells terrible.` },
];

const VERBS: Source[] = [
  { id: "has-have-had", icon: "🤲", title: "Has, have or had?", idea: "Has and have are for now. Had is for the past.",
    rules: `has|now, with he, she, it or one name|She *has* a new phone.\nhave|now, with I, you, we or they. Also after do, does, did, will and to|They *have* two cats.\nhad|the past, with everyone|I *had* a fever last week.`,
    trap: ["Does she has a car?", "Does she have a car?"],
    drills: `She *has* a meeting right now.|have,had\nThey *have* two children now.|has,had\nI *had* a bad cold last week.|have,has\nDoes he *have* a car?|has,had\nMy phone *has* a new screen now.|have,had\nWe *had* a big dog when we were kids.|have,has\nDid you *have* breakfast this morning?|had,has\nRavi *has* already left, so you can't meet him now.|have,having` },
  { id: "am-is-are", icon: "🪞", title: "Am, is or are?", idea: "The person or thing before it decides which one you need.",
    rules: `am|only with I|I *am* ready.\nis|one person or thing: he, she, it, Ravi, the bus|The bus *is* late.\nare|you, we, they, and more than one|My shoes *are* wet.`,
    trap: ["My parents is at home.", "My parents are at home."],
    drills: `I *am* very hungry.|is,are\nMy brothers *are* at school today.|is,am\nThe food *is* ready.|are,am\nYou *are* early today.|is,am\nRavi and Asha *are* married.|is,am\nEverybody *is* here now.|are,am|Everybody counts as one, so use is.\nThe news *is* good today.|are,am|News looks like many, but it counts as one.\n*Are* the shops open?|Is,Am|Shops are more than one, so use are.` },
  { id: "was-were", icon: "⏪", title: "Was or were?", idea: "They are the past of am, is and are.",
    rules: `was|the past, with I, he, she, it or one thing|I *was* at home yesterday.\nwere|the past, with you, we, they or many things|They *were* late yesterday.`,
    trap: ["We was very tired.", "We were very tired."],
    drills: `I *was* asleep when you called.|were,am\nThey *were* at the beach yesterday.|was,are\nThe film *was* boring last night.|were,is\nWhere *were* you last night?|was,are\nMy keys *were* on the table this morning.|was,is\nIt *was* very hot last summer.|were,is\nThere *were* many people at the wedding last week.|was,are\nMy father *was* a teacher before he retired.|were,are` },
  { id: "do-does-did", icon: "❓", title: "Do, does or did?", idea: "They help you ask and say no. The verb after them never changes.",
    rules: `do|now, with I, you, we or they|*Do* you like tea?\ndoes|now, with he, she, it or one name|*Does* she like tea?\ndid|the past, with everyone|*Did* you sleep well last night?`,
    trap: ["Did you went there?", "Did you go there?"],
    drills: `*Does* your sister live here now?|Do,Is\n*Did* you see the match last night?|Do,Does\nThey *do* not eat meat these days.|does,are\nHe *does* not like loud music.|do,is\nWhere *do* you work these days?|does,are\nWe *did* not go out yesterday.|do,does\nDid she *call* you yesterday?|called,calls|After did, use the basic verb: call.\nDoes it *work* now?|works,worked|After does, use the basic verb: work.` },
  { id: "did-or-have-done", icon: "📅", title: "I went or I have gone?", idea: "Is the time finished, or does it matter now?",
    rules: `went, saw, ate|a finished time: yesterday, last year, in 2020|I *saw* her yesterday.\nhave or has + seen, eaten|no exact time: ever, never, just, already, yet, since|I *have seen* this film before.`,
    trap: ["I have seen him yesterday.", "I saw him yesterday."],
    drills: `I *saw* her yesterday.|have seen,seen|Yesterday is a finished time, so use saw.\nWe *have lived* here since 2019.|lived,are living|Since 2019 means it is still true, so use have lived.\nThey *bought* the house in 2015.|have bought,buy|In 2015 is a finished time, so use bought.\nHave you ever *eaten* sushi?|ate,eat|After have, use the third form: eaten.\nShe *left* ten minutes ago.|has left,leaves|Ago needs the simple past: left.\nI have never *been* to Goa.|went,go|After have, use the third form: been.\nWe *met* last Friday.|have met,meet|Last Friday is a finished time, so use met.\nHe has *gone* home, so he isn't here now.|went,go|After has, use the third form: gone.` },
  { id: "can-could", icon: "💪", title: "Can or could?", idea: "Can is for now. Could is for the past, and for being extra polite.",
    rules: `can|you are able to do it now|I *can* swim.\ncould|you were able to do it in the past|I *could* swim when I was five.\ncould you|a polite request|*Could* you help me, please?`,
    trap: ["She can to drive.", "She can drive."],
    drills: `My baby *can* walk now.|could,cans\nWhen I was young, I *could* run fast.|can,am\nI couldn't sleep last night, but now I *can*.|could,am\nShe can *speak* three languages.|speaks,to speak|After can, use the basic verb: speak.\nYesterday we *could* see the hills clearly.|can,are\nHe could *read* when he was four.|reads,to read|After could, use the basic verb: read.\nI'm sorry, I *can't* come today.|couldn't,don't can|It is about today, so use can't.\nShe lost her key last night and *couldn't* get in.|can't,doesn't|It happened last night, so use couldn't.` },
  { id: "to-or-ing", icon: "🔀", title: "To do or doing?", idea: "The first verb decides what the second one looks like.",
    rules: `to do|after want, need, decide, hope, plan, learn|I want *to go* home.\ndoing|after enjoy, finish, avoid, keep, mind|I enjoy *cooking*.\ndoing after a small word|after at, in, of, about, for, without|She is good at *singing*.\ndo|after can, will, should, must, let, make|Let me *help* you.`,
    trap: ["I enjoy to cook.", "I enjoy cooking."],
    drills: `I want *to learn* English.|learning,learn|After want, use to: want to learn.\nShe enjoys *dancing*.|to dance,dance|After enjoy, use -ing: enjoys dancing.\nHave you finished *eating*?|to eat,eat|After finish, use -ing: finished eating.\nWe decided *to stay* at home.|staying,stay|After decide, use to: decided to stay.\nHe is good at *drawing*.|to draw,draw|After at, use -ing: good at drawing.\nLet me *carry* that bag.|to carry,carrying|After let me, use the basic verb: carry.\nYou should *see* a doctor.|to see,seeing|After should, use the basic verb: see.\nThank you for *helping* me.|to help,help|After for, use -ing: for helping.` },
];

const SMALL: Source[] = [
  { id: "a-an-the", icon: "🍎", title: "A, an or the?", idea: "Is it any one, or the one we both know?",
    rules: `a|any one, before a consonant sound|I saw *a* dog.\nan|any one, before a vowel sound|I ate *an* apple.\nthe|we both know which one, or there is only one|*The* sun is hot.`,
    trap: ["He is an university student.", "He is a university student."],
    drills: `She ate *an* orange.|a,on\nI have *a* brother and two sisters.|an,these\n*The* moon is very bright tonight.|A,An\nWait for me for *an* hour.|a,at|The h in hour is silent, so it starts with a vowel sound: an hour.\nHe goes to *a* university in Delhi.|an,on|University starts with a “yoo” sound, so use a.\nI bought a shirt, but *the* shirt was too small.|a,an\nMy father is *an* engineer.|a,these\nPlease close *the* door behind you.|an,these` },
  { id: "in-on-at-time", icon: "⏰", title: "In, on or at? (time)", idea: "Go from big to small: in a month, on a day, at an hour.",
    rules: `in|months, years, seasons, and the morning|We met *in* June.\non|days and dates|See you *on* Monday.\nat|clock times, and at night|Wake me *at* six.`,
    trap: ["I'll see you in Monday.", "I'll see you on Monday."],
    drills: `The shop opens *at* nine o'clock.|in,on\nMy birthday is *in* March.|on,at\nWe have a holiday *on* Friday.|in,at\nI drink tea *in* the morning.|on,at\nShe was born *in* 1998.|on,at\nThe wedding is *on* 12 May.|in,at\nI can't sleep *at* night.|in,on\nIt gets very hot *in* summer.|on,at` },
  { id: "in-on-at-place", icon: "📍", title: "In, on or at? (place)", idea: "In is inside, on is touching the top or side, at is a point.",
    rules: `in|inside something, or in a city or country|The milk is *in* the fridge.\non|touching a surface|The book is *on* the table.\nat|a point, or a place where you do something|Meet me *at* the bus stop.`,
    trap: ["I live at India.", "I live in India."],
    drills: `The keys are *in* my pocket.|on,at\nThere's a picture *on* the wall.|in,at\nShe lives *in* Hyderabad.|on,at\nSomeone is *at* the door.|in,over\nThe cat is sitting *on* the roof.|in,at\nMy cousin lives *in* Canada.|on,at\nTurn left *at* the traffic lights.|in,into\nPut the plates *on* the table.|in,at` },
  { id: "since-for-ago", icon: "⏳", title: "Since, for or ago?", idea: "A starting point, a length of time, or counting back from now.",
    rules: `since|when it started|I've been here *since* Monday.\nfor|how long it lasts|I've been here *for* three days.\nago|how far back from now|I came here three days *ago*.`,
    trap: ["I live here since five years.", "I have lived here for five years."],
    drills: `I have worked here *for* two years.|since,ago\nShe has been ill *since* Sunday.|for,ago\nThey left an hour *ago*.|since,for\nWe have known each other *since* 2010.|for,ago\nHe slept *for* ten hours.|since,ago\nI met him a long time *ago*.|since,for\nIt has been raining *since* this morning.|for,ago\nWait here *for* five minutes.|since,ago` },
  { id: "much-many", icon: "🍚", title: "Much or many?", idea: "Can you count it: one, two, three?",
    rules: `many|things you can count|How *many* eggs do we have?\nmuch|things you cannot count|How *much* milk do we have?\na lot of|both kinds|We have *a lot of* eggs and milk.`,
    trap: ["How much people came?", "How many people came?"],
    drills: `How *many* sisters do you have?|much,more\nHow *much* water do you drink?|many,more\nThere aren't *many* chairs in here.|much,a lot\nWe don't have *much* time.|many,a lot\nHow *much* does this cost?|many,more|Much asks about a price.\nToo *many* people were on the bus.|much,lot\nThere is too *much* salt in this soup.|many,lot\nI don't have *much* money with me.|many,a lot` },
  { id: "few-little", icon: "🤏", title: "A few or a little?", idea: "Both mean “some”. Few is for things you can count.",
    rules: `a few|some, for things you can count|I have *a few* friends here.\na little|some, for things you cannot count|I speak *a little* Hindi.\nfew, little|without a: almost none|There is *little* hope.`,
    trap: ["I have a little friends here.", "I have a few friends here."],
    drills: `Add *a little* sugar to the tea.|a few,many\nI'll be back in *a few* minutes.|a little,much\nShe asked *a few* questions.|a little,much\nThere is *a little* milk left.|a few,many\nCan you wait *a few* days?|a little,much\nHe speaks *a little* English.|a few,many\nI read *a few* pages before bed.|a little,much\nI need *a little* help.|a few,many` },
  { id: "some-any", icon: "🧺", title: "Some or any?", idea: "Some says yes. Any is for “not” and most questions.",
    rules: `some|in sentences that say yes, and when you offer|I bought *some* fruit.\nany|with not, and in most questions|I didn't buy *any* fruit.\nno|means not any, without not|There is *no* fruit.`,
    trap: ["I don't have some money.", "I don't have any money."],
    drills: `I don't have *any* money.|some,no\nWe bought *some* bread this morning.|any,many\nThere isn't *any* sugar left.|some,no\nShe gave me *some* good advice.|any,many\nHe never makes *any* mistakes.|some,no|Never works like not, so use any.\nThere is *no* water in the bottle.|any,not\nI made *some* tea for you.|any,many\nThey didn't ask *any* questions.|some,no` },
  { id: "this-that", icon: "👉", title: "This, that, these or those?", idea: "Two questions: is it near, and is it one or many?",
    rules: `this|one thing, near you|*This* cup in my hand is hot.\nthese|many things, near you|*These* shoes on my feet are new.\nthat|one thing, far away|*That* house over there is old.\nthose|many things, far away|*Those* birds in the sky are eagles.`,
    trap: ["I like this shoes.", "I like these shoes."],
    drills: `*These* shoes I'm wearing hurt.|This,That\n*That* mountain over there is very high.|This,Those\n*This* book in my hand is great.|These,Those\nLook at *those* stars far away!|this,that\n*These* mangoes here are sweet.|This,That\nWho is *that* man across the road?|those,these\n*Those* clouds over there look dark.|That,This\nCome here and taste *this* soup.|these,those` },
];

const MIXUPS: Source[] = [
  { id: "i-me-my-mine", icon: "🙋", title: "I, me, my or mine?", idea: "Who does it, who gets it, and who owns it.",
    rules: `I|you do the action|*I* called Asha.\nme|the action happens to you, or after a small word like to or with|Asha called *me*.\nmy|before a thing you own|This is *my* bag.\nmine|you own it, with no noun after|This bag is *mine*.`,
    trap: ["Me and Ravi went home.", "Ravi and I went home."],
    drills: `She gave *me* a present.|I,my\nThat blue bike is *mine*.|my,me\nThis is *my* house.|me,mine\nRavi and *I* are friends.|me,my\nCome with *me*.|I,my\nIs this pen yours or *mine*?|my,I\nThey invited Asha and *me*.|I,mine\nHave you seen *my* glasses?|mine,me` },
  { id: "who-which-whose", icon: "🕵", title: "Who, which or whose?", idea: "People, things, or belonging.",
    rules: `who|for people|The man *who* lives here is a doctor.\nwhich|for things and animals|The bus *which* goes to town is late.\nwhose|shows belonging|The girl *whose* bag was lost is crying.\nwhere|for places|The town *where* I grew up is small.`,
    trap: ["The man which called you is here.", "The man who called you is here."],
    drills: `The woman *who* lives next door is a nurse.|which,whose\nThe phone *which* I bought is broken.|who,whose\nThat's the boy *whose* father is a pilot.|who,which\nThis is the school *where* I studied.|who,whose\nI know a man *who* can fix it.|which,whose\nThe film *which* won the prize is on TV.|who,whose\n*Whose* shoes are these?|Who,Where\nThe café *where* we met has closed.|who,whose` },
  { id: "because-so-but", icon: "🧩", title: "Because, so, but or although?", idea: "Pick the link that shows how two ideas fit.",
    rules: `because|the reason comes next|I'm late *because* I missed the bus.\nso|the result comes next|I missed the bus, *so* I'm late.\nbut|a surprise or a difference comes next|It's cheap *but* good.\nalthough|something is true, and the other part is a surprise|*Although* it's cheap, it's good.`,
    trap: ["Because I was ill, so I stayed home.", "I was ill, so I stayed home."],
    drills: `I was tired, *so* I went to bed.|because,although\nShe is crying *because* she lost her cat.|so,but\nHe studied hard, *but* he failed the exam.|so,because\n*Although* it was raining, we played outside.|Because,So\nWe took a taxi *because* we were late.|but,although\nThe shop was closed, *so* we came home.|because,although\nI like the shirt, *but* it's too expensive.|so,because\n*Although* she is rich, she lives simply.|Because,So` },
  { id: "there-their", icon: "👯", title: "There, their or they're?", idea: "They sound the same, but they do different jobs.",
    rules: `there|a place, or there is and there are|Put it *there*.\ntheir|belongs to them|It's *their* car.\nthey're|short for they are|*They're* late.`,
    trap: ["Their is a problem.", "There is a problem."],
    drills: `*There* is a bank near here.|Their,They're\nThey sold *their* house.|there,they're\n*They're* coming at six.|Their,There\nYour bag is over *there*.|their,they're\nThe children lost *their* ball.|there,they're\nI think *they're* very tired.|their,there\nAre *there* any questions?|their,they're\nWhat is *their* phone number?|there,they're` },
  { id: "its-your", icon: "🏷", title: "Its or it's? Your or you're?", idea: "The little mark means a letter is missing: it is, you are.",
    rules: `it's|short for it is or it has|*It's* raining.\nits|belongs to it|The dog hurt *its* leg.\nyou're|short for you are|*You're* right.\nyour|belongs to you|Is this *your* pen?`,
    trap: ["Your welcome!", "You're welcome!"],
    drills: `*It's* very cold today.|Its,Your\nThe cat is licking *its* tail.|it's,you're\nIs this *your* jacket?|you're,it's\nI hope *you're* feeling better.|your,its\nThe company changed *its* name.|it's,you're\nI think *it's* too late now.|its,your\n*You're* my best friend.|Your,Its\nWhat's *your* favourite food?|you're,it's` },
  { id: "good-well", icon: "👍", title: "Good or well?", idea: "Good describes a thing. Well describes how you do it.",
    rules: `good|before a noun, or after is, looks, tastes|She is a *good* singer.\nwell|after an action|She sings *well*.\nwell|healthy|I don't feel *well* today.`,
    trap: ["You speak English very good.", "You speak English very well."],
    drills: `He plays the guitar *well*.|good,goodly|Plays is an action, so use well.\nThis soup tastes *good*.|well,goodly|After tastes you describe the soup itself, so use good.\nThat was a *good* idea.|well,goodly|Idea is a noun, so use good.\nDid you sleep *well*?|good,goodly|Sleep is an action, so use well.\nMy mother drives very *well*.|good,goodly|Drives is an action, so use well.\nYour new haircut looks *good*.|well,goodly|After looks you describe the haircut, so use good.\nShe did *well* in her exam.|good,goodly|Did is an action, so use well.\nHe is a *good* cook.|well,goodly|Cook is a noun here, so use good.` },
  { id: "very-too-enough", icon: "🌡", title: "Very, too or enough?", idea: "Too is a problem. Very is only strong. Enough is the right amount.",
    rules: `very|a lot, and that's fine|The tea is *very* hot, just how I like it.\ntoo|more than you want, so there is a problem|The tea is *too* hot to drink.\nenough|as much as you need. It goes after the describing word|The tea is hot *enough*.`,
    trap: ["He isn't enough tall.", "He isn't tall enough."],
    drills: `This bag is *too* heavy to carry.|very,enough\nShe is not old *enough* to drive.|too,very\nThank you *very* much.|too,enough\nIt's *too* late to call them now.|very,enough\nIs the room big *enough* for ten people?|too,very\nI'm *very* happy to see you!|too,enough\nThese shoes are *too* small to wear.|very,enough\nYou didn't sleep long *enough* to feel rested.|too,very` },
  { id: "say-tell", icon: "🗣", title: "Say or tell?", idea: "Tell needs a listener right after it: tell me, tell Ravi. Say goes straight to the words.",
    rules: `said|when you give the words, without naming the listener first|She *said* that she was busy.\ntold|when the listener comes right after it: told me, told him, told Ravi|She *told* me that she was busy.\nsay to|say needs “to” before a person|What did he *say to* you?\ntell|before the listener, and in fixed phrases: tell a story, a joke, a lie, the truth|Always *tell* the truth.`,
    trap: ["He said me the news.", "He told me the news."],
    drills: `She *told* me a secret.|said,spoke|“Me” is the listener and comes right after the verb, so use told. We never say “said me”.\nHe *said* that he was hungry.|told,talked|“That he was hungry” is what he said. The sentence does not name a listener, so use said. With a listener, it would be: He told me that he was hungry.\nPlease *tell* the truth.|say,speak|“Tell the truth” is a fixed phrase, like tell a lie and tell a joke. Learn it as one piece.\nWhat did you *say*? I didn't hear you.|tell,talk|You are asking about the words, and no listener is named, so use say. With a listener, it would be: What did you tell me?\nCan you *tell* me the time?|say,speak|“Me” is the listener and comes right after the verb, so use tell. We never say “say me”.\nThey *said* goodbye and left.|told,talked|“Goodbye” is the word they spoke, so use said. We also say hello, sorry and thank you.\nMy grandmother *told* us a story.|said,spoke|“Us” is the listener and comes right after the verb, so use told. “Tell a story” is also a fixed phrase.\nHe didn't *say* a word.|tell,talk|“A word” is what you speak, not a listener, so use say. The whole sentence means he stayed silent.` },
  { id: "make-do", icon: "🔨", title: "Make or do?", idea: "Make creates something. Do is for work and tasks.",
    rules: `make|you create something new, like food, a plan or a noise|I *make* breakfast every day.\nmake|a mistake, a decision, a phone call, friends|Everyone can *make* a mistake.\ndo|work, homework, housework, exercise|I *do* my homework at night.\ndo|a favour, your best, business|Always *do* your best.`,
    trap: ["I did a mistake.", "I made a mistake."],
    drills: `I need to *make* a phone call.|do,have|We say make a phone call.\nDid you *do* your homework?|make,made|Homework is a task, so use do.\nShe wants to *make* a cake.|do,does|A cake is something new, so use make.\nCould you *do* me a favour?|make,made|We say do someone a favour.\nDon't *make* so much noise!|do,does|You create noise, so use make.\nJust *do* your best.|make,made|We say do your best.\nWe must *make* a decision today.|do,does|We say make a decision.\nI *do* the housework on Sundays.|make,made|Housework is work, so use do.` },
  { id: "bored-boring", icon: "🥱", title: "Bored or boring?", idea: "-ed is how you feel. -ing is what makes you feel it.",
    rules: `bored, tired, excited|how a person feels|I am *bored*.\nboring, tiring, exciting|the thing that causes the feeling|The film is *boring*.`,
    trap: ["I am very boring in this class.", "I am very bored in this class."],
    drills: `I was *bored*, so I switched off the TV.|boring,bore|It is how I felt, so use -ed.\nThe match was very *exciting*.|excited,excite|The match causes the feeling, so use -ing.\nWe are all *excited* about the trip.|exciting,excite|It is how we feel, so use -ed.\nIt was a long and *tiring* day.|tired,tire|The day causes the feeling, so use -ing.\nI'm *confused*. Can you explain it again?|confusing,confuse|It is how I feel, so use -ed.\nThese instructions are *confusing*.|confused,confuse|The instructions cause the feeling, so use -ing.\nShe was *surprised* by the gift.|surprising,surprise|It is how she felt, so use -ed.\nI read an *interesting* article.|interested,interest|The article causes the feeling, so use -ing.` },
  { id: "bigger-biggest", icon: "📏", title: "Bigger, more or most?", idea: "Two things: -er or more. Three or more: -est or most.",
    rules: `-er than|short words, comparing two|She is *taller* than me.\nmore ... than|long words, comparing two|This is *more useful* than that.\nthe -est, the most|one out of three or more|He is *the tallest* in the class.\nbetter, worse|good and bad change completely|Tea is *better* than coffee.`,
    trap: ["She is more taller than me.", "She is taller than me."],
    drills: `My bag is *heavier* than yours.|more heavy,heaviest|Heavy is a short word, so use heavier.\nThis is the *biggest* room in the house.|bigger,most big|It is one out of many, so use the biggest.\nThis film is *more interesting* than the last one.|interestinger,most interesting|Interesting is a long word, so use more.\nYour English is *better* than mine.|gooder,best|Good changes to better.\nShe is the *most famous* singer in India.|more famous,famousest|One out of many, and a long word: the most famous.\nToday is *hotter* than yesterday.|more hot,hottest|Hot is a short word, so use hotter.\nThe traffic is *worse* than last year.|badder,worst|Bad changes to worse.\nWhat is the *cheapest* phone you have?|cheaper,most cheap|One out of many, so use the cheapest.` },
];

const split = (text: string) => { const [before, used, after] = text.split("*"); return { before, used, after }; };
const article = (word: string) => (/^[aeiou]/.test(word) ? "an" : "a");
const said = (pair: string) => { const [text, roman] = pair.split("="); return { text, roman }; };

type Group = { name: string; lessons: GrammarLesson[] };

function build(name: string, sources: (Source | ForeignSource)[], parts = false): Group {
  const names = sources.map((s) => s.title.toLowerCase());
  return {
    name,
    lessons: sources.map((source) => {
      const { id: short, icon, title, idea, rules, drills } = source;
      const foreign = "sound" in source;
      const id = `grammar-${short}`;
      const list = rules.split("\n").map((row): Rule => {
        const [word, when, example, roman, en] = row.split("|");
        const { text, roman: sound } = foreign ? said(word) : { text: word, roman: undefined };
        return { word: text, sound, when, ...split(example), ...(foreign && { roman: split(roman), en }) };
      });
      const part = parts ? title.toLowerCase() : undefined;
      const About = part ? `${article(part) === "an" ? "An" : "A"} ${part} ${idea}.` : idea;
      return {
        id, icon, title, rules: list, group: name, idea: About, sound: foreign ? source.sound : undefined,
        trap: source.trap.map((t) => (typeof t === "string" ? { text: t } : { text: t[0], roman: t[1] })),
        drills: drills.split("\n").map((row, i): Drill => {
          const cells = row.split("|");
          const [sentence, wrong, why] = foreign ? [cells[0], cells[3], cells[4]] : cells;
          const s = split(sentence);
          const ruleFor = (word: string) => list.find((r) => r.word.toLowerCase() === word.toLowerCase());
          const rule = ruleFor(s.used);
          const others = part ? [] : wrong.split(",").map(said);
          return {
            id: `${short}-${i}`, lesson: id, ...s, ...(foreign && { roman: split(cells[1]), en: cells[2] }),
            part, parts: part ? names : undefined,
            wrong: others,
            compare: others.flatMap((o) => ruleFor(o.text) ?? []),
            why: part ? `“${s.used}” is ${article(part)} ${part}. ${About}` : (why ?? (rule ? `“${rule.word}” is right here: ${rule.when}.` : "")),
          };
        }),
      };
    }),
  };
}

export const GRAMMAR_GROUPS: Record<LanguageId, Group[]> = {
  en: [
    build("Has, had and other verbs", VERBS),
    build("Small words, big mix-ups", SMALL),
    build("Which one is right?", MIXUPS),
    build("Parts of speech", PARTS, true),
  ],
  hi: [build("Which one is right?", HINDI_MIXUPS), build("Parts of speech", HINDI_PARTS, true)],
  te: [build("Which one is right?", TELUGU_MIXUPS), build("Parts of speech", TELUGU_PARTS, true)],
};
export const grammarFor = (language: LanguageId): GrammarLesson[] => GRAMMAR_GROUPS[language].flatMap((g) => g.lessons);
export const GRAMMAR_DAILY = "grammar-daily"; // the address of today's quiz: /#grammar-daily

const DAILY = 10;
const REPEATS = 4; // at most this many you got wrong before
const shuffle = <T,>(list: T[]) => list.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

// Today's quiz: some you missed, then a spread of the lessons you have completed. Never something you have not learned.
export function dailyDrills(lessons: GrammarLesson[], missed: string[], completed: (lesson: string) => boolean): Drill[] {
  const all = shuffle(lessons.filter((l) => completed(l.id)).flatMap((l) => l.drills));
  const picked = all.filter((d) => missed.includes(d.id)).slice(0, REPEATS);
  for (const most of [2, DAILY]) for (const d of all) { // at most two from one lesson, unless you have only done a few
    if (picked.length < DAILY && !picked.includes(d) && picked.filter((x) => x.lesson === d.lesson).length < most) picked.push(d);
  }
  return shuffle([...picked, ...picked.slice(0, DAILY - picked.length)]); // after one lesson, a few are asked twice in different ways
}

// One lesson's quiz. For a part of speech, half the words are of another kind; otherwise every answer would be the same.
export function lessonDrills(lesson: GrammarLesson, lessons: GrammarLesson[]): Drill[] {
  const mine = shuffle(lesson.drills);
  if (!lesson.drills[0].part) return [...mine, ...mine.slice(0, DAILY - mine.length)];
  const others = shuffle(lessons.filter((l) => l.group === lesson.group && l !== lesson).flatMap((l) => l.drills));
  const own = mine.slice(0, DAILY / 2);
  return shuffle([...own, ...others.slice(0, DAILY - own.length)]);
}
