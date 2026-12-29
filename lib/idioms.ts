// English idioms, written by hand: icon and idiom | what it means | an example, with the idiom between stars.
// Idioms with a similar meaning belong in the same group, because the quiz takes its wrong answers from other groups.
export type Idiom = { id: string; icon: string; text: string; meaning: string; before: string; used: string; after: string; group: string };

const GROUPS: { name: string; items: string }[] = [
  { name: "Talking to people", items: `
🧊 break the ice|make people feel relaxed when they first meet|I told a joke to *break the ice* on the first day.
🐈 let the cat out of the bag|tell a secret by accident|It was a surprise party, so please don't *let the cat out of the bag*.
🫘 spill the beans|tell a secret|Come on, *spill the beans*! Who got the job?
🔨 hit the nail on the head|say exactly the right thing|You *hit the nail on the head*. That is the real problem.
🥜 in a nutshell|in very few words|*In a nutshell*, we need more time.
🐘 the elephant in the room|a big problem that everyone avoids talking about|Money was *the elephant in the room* at dinner.
🌳 beat around the bush|avoid saying what you really mean|Don't *beat around the bush*. Just tell me the price.
♠ call a spade a spade|say the truth plainly, even if it is not polite|Let's *call a spade a spade*: the plan failed.
👂 be all ears|listen with full attention|Tell me about your trip. I'll *be all ears*.
👅 bite your tongue|stop yourself from saying something|I wanted to complain, but I had to *bite my tongue*.
👄 word of mouth|news that spreads when people tell each other|We found this café by *word of mouth*.
👣 put your foot in your mouth|say something embarrassing by mistake|I always *put my foot in my mouth* when I meet new people.
🐴 straight from the horse's mouth|from the person who really knows|It's true. I heard it *straight from the horse's mouth*.
🧠 pick someone's brain|ask someone for ideas because they know a lot|Can I *pick your brain* about buying a laptop?
🔔 ring a bell|sound familiar|Does the name Asha *ring a bell*?
🤥 a white lie|a small lie told to be kind|I told *a white lie* and said I loved the gift.` },
  { name: "Feelings", items: `
☁ on cloud nine|extremely happy|She has been *on cloud nine* since the wedding.
🌍 over the moon|very pleased about something|I was *over the moon* when I passed my exam.
💙 feel blue|be sad|I *feel blue* when it rains all week.
🟢 green with envy|very jealous|My brother was *green with envy* when he saw my new bike.
🥶 get cold feet|become too nervous to do what you planned|He was going to sing, but he may *get cold feet*.
🦋 butterflies in your stomach|a nervous feeling before something important|I had *butterflies in my stomach* before the interview.
🥒 as cool as a cucumber|very calm, even under pressure|Everyone was shouting, but she stayed *as cool as a cucumber*.
🐜 ants in your pants|being too excited or restless to sit still|The kids have *ants in their pants* today. They can't sit still.
💔 wear your heart on your sleeve|show your feelings openly|I *wear my heart on my sleeve*, so everyone knows when I'm upset.
🐊 crocodile tears|fake sadness|Those are *crocodile tears*. He isn't sorry at all.
🐐 get someone's goat|annoy someone a lot|People who jump the queue really *get my goat*.
🍎 the apple of my eye|the person I love most|My little daughter is *the apple of my eye*.` },
  { name: "Work and effort", items: `
🍰 a piece of cake|very easy|The test was *a piece of cake*. I finished early.
📚 hit the books|study hard|I have an exam on Monday, so I need to *hit the books*.
🧥 roll up your sleeves|get ready to work hard|Let's *roll up our sleeves* and clean this kitchen.
🐝 as busy as a bee|very busy|Mum has been *as busy as a bee* all morning.
🕯 burn the candle at both ends|get too tired by working late and starting early|You look tired. Don't *burn the candle at both ends*.
🐦 kill two birds with one stone|get two things done with one action|I'll walk to the shop and *kill two birds with one stone*: exercise and milk.
✂ cut corners|do a job badly to save time or money|Don't *cut corners* when you build a house.
🎯 hit the mark|do exactly what was wanted|Your speech really *hit the mark*. Everyone loved it.
🏅 the gold standard|the best example, which others are compared with|Their customer service is *the gold standard*.
🎬 behind the scenes|where the public cannot see it|A lot of people work hard *behind the scenes*.
🟥 red tape|too many official rules and forms|Opening a shop took months because of all the *red tape*.
🧱 hit a brick wall|reach a point where you cannot make progress|We *hit a brick wall* because nobody would lend us the money.
🎭 steal the show|get the most attention and praise|The little girl's dance will *steal the show*.
💡 a light bulb moment|the second when you suddenly understand or get an idea|I had *a light bulb moment* in the shower and fixed the problem.` },
  { name: "Time and rest", items: `
🌙 once in a blue moon|almost never|We eat out *once in a blue moon*. It's too expensive.
⏳ in the nick of time|just before it is too late|We reached the station *in the nick of time*.
🕰 against the clock|very fast, because there is little time|We worked *against the clock* to finish by five.
⌛ kill time|do something while you wait|I read a magazine to *kill time* at the airport.
📅 call it a day|stop working for today|I'm tired. Let's *call it a day*.
🌅 at the crack of dawn|very early in the morning|We left *at the crack of dawn* to avoid the traffic.
🦉 a night owl|someone who likes to stay up late|I'm *a night owl*. I do my best work after midnight.
🛏 hit the sack|go to bed|It's late, so I'm going to *hit the sack*.
🔋 recharge your batteries|rest until you have energy again|Take a week off and *recharge your batteries*.
🐌 at a snail's pace|very slowly|The traffic moved *at a snail's pace*.
🐴 hold your horses|wait and slow down|*Hold your horses*! We haven't paid yet.
🎩 at the drop of a hat|immediately, without needing a reason|He starts singing *at the drop of a hat*.` },
  { name: "Trouble and risk", items: `
🌧 under the weather|a little ill|I'm feeling *under the weather*, so I'll stay home.
🦷 by the skin of your teeth|only just|I passed the exam *by the skin of my teeth*.
🧵 hang by a thread|be in danger of ending or failing|After the big loss, the company's future will *hang by a thread*.
🖐 get out of hand|become impossible to control|Don't let the party *get out of hand*.
🔥 add fuel to the fire|make a bad situation worse|They're already angry. Don't *add fuel to the fire*.
🔥 play with fire|do something dangerous|If you lie to the police, you *play with fire*.
🏔 make a mountain out of a molehill|treat a small problem like a big one|It's only a scratch. Don't *make a mountain out of a molehill*.
🧊 the tip of the iceberg|a small part of a much bigger problem|These complaints are only *the tip of the iceberg*.
🥔 a hot potato|a subject nobody wants to deal with|The new tax is *a hot potato* for every politician.
🥚 walk on eggshells|be very careful not to upset someone|When the boss is angry, we all *walk on eggshells*.
🎵 face the music|accept the unpleasant results of what you did|I broke the window, so now I have to *face the music*.
🌱 nip it in the bud|stop a problem while it is still small|He has started skipping class. Let's *nip it in the bud*.
🐂 take the bull by the horns|deal with a hard problem directly and bravely|I decided to *take the bull by the horns* and ask for more money.
🎒 back to square one|at the beginning again, because something failed|The plan didn't work, so we're *back to square one*.
🚤 miss the boat|lose a chance by being too slow|Buy your ticket today or you'll *miss the boat*.
🌉 burn your bridges|leave in a way that makes it impossible to go back|Leave your job politely. Don't *burn your bridges*.` },
  { name: "People", items: `
👁 see eye to eye|agree completely|My sister and I don't *see eye to eye* about money.
⛵ in the same boat|having the same problem as someone else|Don't worry about the exam. We're all *in the same boat*.
🐑 the black sheep of the family|the one relative who is different or disapproved of|He became a rock singer, so he's *the black sheep of the family*.
🥄 born with a silver spoon|from a very rich family|She has never worked. She was *born with a silver spoon* in her mouth.
👑 rule the roost|be the one who makes all the decisions at home|In our house, my grandmother will always *rule the roost*.
🎺 blow your own trumpet|praise yourself|I don't like to *blow my own trumpet*, but I cook very well.
🥁 march to your own drum|do things your own way and ignore what others do|Artists often *march to their own drum*.
🐟 like a fish out of water|uncomfortable in a strange place|I felt *like a fish out of water* at the fancy party.
🐠 a big fish in a small pond|someone important, but only in a small place|In my village I was *a big fish in a small pond*.
💪 twist someone's arm|persuade a person who does not want to do something|I didn't want dessert, but they managed to *twist my arm*.
👀 turn a blind eye|pretend not to notice something wrong|The guard may *turn a blind eye* if you're only a minute late.
🐒 monkey business|silly or dishonest behaviour|No *monkey business* while I'm out, kids!
🫖 not my cup of tea|not something I enjoy|Horror films are *not my cup of tea*.` },
  { name: "Choices and change", items: `
🏀 the ball is in your court|it is your turn to decide|I made an offer. Now *the ball is in your court*.
👂 play it by ear|decide as you go, without a plan|We have no plan for Sunday. Let's *play it by ear*.
🎲 roll the dice|take a chance and see what happens|Nobody knows if it will work. Let's *roll the dice*.
🃏 play your cards right|act cleverly to get what you want|If you *play your cards right*, you could be a manager soon.
🚦 give the green light|allow something to start|The bank should *give the green light* to our loan this week.
⚽ move the goalposts|change the rules unfairly after something has started|We did what they asked, but they always *move the goalposts*.
🌉 cross that bridge when we come to it|worry about a problem only if it really happens|What if it rains? We'll *cross that bridge when we come to it*.
🍃 turn over a new leaf|start to behave better|From today I'll *turn over a new leaf* and wake up early.
🧹 a clean slate|a fresh start, with old mistakes forgotten|Let's forget the argument and begin with *a clean slate*.
👢 the shoe is on the other foot|the situation is now reversed|He used to be my boss. Now *the shoe is on the other foot*.
🪙 the other side of the coin|a different way to look at the same situation|The pay is great. *The other side of the coin* is the long hours.
🗡 a double-edged sword|something that both helps and harms|Working from home is *a double-edged sword*.
🍎 compare apples and oranges|judge two things that are too different|A bus and a bicycle? You can't *compare apples and oranges*.
🧂 take it with a pinch of salt|don't believe all of it|He loves to exaggerate, so *take it with a pinch of salt*.
🐟 a red herring|something that takes attention away from what matters|The phone call was *a red herring*. The real clue was the key.
🧩 the missing piece of the puzzle|the last thing needed to understand or finish something|Her photo was *the missing piece of the puzzle*.
👍 a rule of thumb|a simple guide that is usually right|As *a rule of thumb*, drink water before you feel thirsty.` },
  { name: "Good things", items: `
💰 cost an arm and a leg|be very expensive|That phone must *cost an arm and a leg*.
🍒 the icing on the cake|an extra good thing on top of something good|I loved the job, and the free lunch was *the icing on the cake*.
🍞 the best thing since sliced bread|a wonderful new thing|Dad thinks his new phone is *the best thing since sliced bread*.
🌶 spice things up|make something more exciting|Let's *spice things up* with some music.
🚀 the sky is the limit|there is no limit to what you can do|With your talent, *the sky is the limit*.
🦵 break a leg|good luck, said before a performance|You're on stage in five minutes. *Break a leg*!
🤞 keep your fingers crossed|hope for good luck|My results come out today, so *keep your fingers crossed*.
🏠 home sweet home|it is good to be back in my own place|*Home sweet home*! I missed my own bed.` },
  { name: "Wise sayings", items: `
🪱 the early bird catches the worm|people who start early get the best chances|Get there at eight. *The early bird catches the worm*.
⏰ better late than never|doing something late is still good|You finally called me! *Better late than never*.
🌩 every cloud has a silver lining|there is something good in every bad situation|I lost my job but found a better one. *Every cloud has a silver lining*.
⛈ the calm before the storm|a quiet time just before trouble or hard work|The shop is empty now, but this is *the calm before the storm*.
☔ it never rains but it pours|problems often come all together|First the car broke down, then my phone died. *It never rains but it pours*.
🐕 let sleeping dogs lie|don't bring up an old problem again|They've stopped arguing, so *let sleeping dogs lie*.
🐶 you can't teach an old dog new tricks|it is hard to change someone's old habits|Grandpa still writes cheques. *You can't teach an old dog new tricks*.
🐔 don't count your chickens before they hatch|don't rely on something until it has really happened|You haven't got the job yet. *Don't count your chickens before they hatch*.
🍲 too many cooks spoil the broth|a job goes badly when too many people help|Let two people plan it. *Too many cooks spoil the broth*.
🥛 don't cry over spilt milk|don't be upset about what you cannot change|The vase is broken. *Don't cry over spilt milk*.
🌿 the grass is always greener on the other side|other people's lives always seem better than yours|I envy her job and she envies mine. *The grass is always greener on the other side*.
🪞 look before you leap|think carefully before you act|Read the contract first. *Look before you leap*.
📖 don't judge a book by its cover|don't decide what something is like from how it looks|The café looks old, but the food is great. *Don't judge a book by its cover*.` },
];

export const IDIOM_GROUPS: { name: string; idioms: Idiom[] }[] = GROUPS.map(({ name, items }) => ({
  name,
  idioms: items.trim().split("\n").map((row) => {
    const [title, meaning, example] = row.split("|");
    const space = title.indexOf(" ");
    const text = title.slice(space + 1);
    const [before, used, after] = example.split("*");
    return { id: `idiom-${text.replace(/[^a-z0-9]+/g, "-")}`, icon: title.slice(0, space), text, meaning, before, used, after, group: name };
  }),
}));

export const IDIOMS: Idiom[] = IDIOM_GROUPS.flatMap((g) => g.idioms);
