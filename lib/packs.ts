// Themed collections. Every item gets its collection's five questions, with the item in place of {x}
// ({X} starts with a capital letter). Items are written the way they read inside a sentence.
export type Pack = { id: string; name: string; quip: string; ask: string[]; items: string };

export const PACKS: Pack[] = [
  {
    id: "countries", name: "Countries", quip: "No visa, no queue, no jet lag.",
    ask: [
      "What comes to mind when you think of {x}?",
      "Would you like to visit {x}? Why or why not?",
      "What food or tradition from {x} do you know about?",
      "Plan a one-week trip to {x}.",
      "Compare {x} with the place where you live.",
    ],
    items: "🗼 Japan|🐘 India|🥐 France|🍕 Italy|💃 Spain|🏰 Germany|☕ the United Kingdom|🍀 Ireland|🌷 the Netherlands|🍫 Switzerland|🎻 Austria|🏛 Greece|🧿 Turkey|🐫 Egypt|🦁 Kenya|🐧 South Africa|🥁 Nigeria|🌍 Ghana|🏜 Morocco|⛰ Ethiopia|🦓 Tanzania|🗽 the United States|🍁 Canada|🌮 Mexico|⚽ Brazil|🥩 Argentina|🦙 Peru|🌶 Chile|🌺 Colombia|🎺 Cuba|🌴 Jamaica|🦘 Australia|🥝 New Zealand|🐼 China|🎤 South Korea|🐯 Thailand|🍜 Vietnam|🌋 Indonesia|🏙 Singapore|🦋 Malaysia|🏝 the Philippines|🏔 Nepal|🍵 Sri Lanka|🐅 Bangladesh|🧘 Bhutan|🐠 the Maldives|🐎 Mongolia|🏗 the United Arab Emirates|🕌 Saudi Arabia|⚓ Oman|🫓 Jordan|🕊 Israel|🍇 Georgia|🪆 Russia|🌻 Ukraine|🥟 Poland|🍺 the Czech Republic|🎼 Hungary|🧛 Romania|🏖 Croatia|🐟 Portugal|🧇 Belgium|🚲 Denmark|🛶 Norway|👑 Sweden|🎅 Finland|❄ Iceland|🐢 Ecuador|🌈 Costa Rica|🚢 Panama|🐒 Madagascar|🦍 Uganda|🦏 Namibia|🐆 Botswana|🌊 Fiji",
  },
  {
    id: "cities", name: "Famous cities", quip: "Mind the gap, and the traffic.",
    ask: [
      "What do you know about {x}?",
      "Would you rather live in {x} or just visit? Why?",
      "Describe a perfect day in {x}.",
      "Ask a local in {x} for directions.",
      "Convince a friend to spend a weekend in {x}.",
    ],
    items: "🎡 London|🥖 Paris|🏟 Rome|🗽 New York|🗼 Tokyo|⛩ Kyoto|🎭 Venice|🦎 Barcelona|🚲 Amsterdam|🎨 Berlin|🎹 Vienna|🌉 San Francisco|🎬 Los Angeles|🎰 Las Vegas|🎷 New Orleans|🌬 Chicago|🏛 Athens|🐈 Istanbul|🐪 Cairo|🏙 Dubai|🥟 Hong Kong|🐼 Beijing|🌃 Shanghai|🎧 Seoul|🛺 Bangkok|🎥 Mumbai|🌶 Delhi|💻 Bengaluru|🚋 Kolkata|🏖 Goa|🥻 Jaipur|🍛 Hyderabad|🌊 Chennai|🏄 Sydney|☕ Melbourne|⛰ Cape Town|🦒 Nairobi|🎶 Lagos|🎉 Rio de Janeiro|🥩 Buenos Aires|🌮 Mexico City|🍁 Toronto|🌲 Vancouver|⛸ Montreal|🏰 Prague|🧖 Budapest|🚋 Lisbon|🧜 Copenhagen|📚 Dublin|🏰 Edinburgh|⚽ Manchester|🎸 Liverpool|🎓 Oxford|🪆 Moscow|🖼 Florence|👗 Milan|🌋 Reykjavik|🛕 Kathmandu|🍲 Hanoi",
  },
  {
    id: "food", name: "Food and drink", quip: "Warning: may cause snacking.",
    ask: [
      "When did you last have {x}?",
      "Describe {x} to someone who has never tried it.",
      "How do you like your {x}?",
      "Explain how {x} is made, or guess.",
      "Could you live without {x}? Why or why not?",
    ],
    items: "🍕 pizza|🍔 burgers|🍟 French fries|🌭 hot dogs|🌮 tacos|🌯 wraps|🥪 sandwiches|🥗 salad|🍝 pasta|🍜 noodles|🍣 sushi|🍛 curry|🍚 rice|🥟 dumplings|🍲 soup|🥘 stew|🍗 fried chicken|🥩 steak|🥓 bacon|🍖 barbecue|🐟 grilled fish|🍤 prawns|🦀 crab|🦞 lobster|🥚 eggs|🍳 omelettes|🥞 pancakes|🧇 waffles|🥐 croissants|🍞 fresh bread|🥖 garlic bread|🥨 pretzels|🥯 bagels|🧀 cheese|🧈 butter|🥣 porridge|🍯 honey|🍓 strawberries|🥭 mangoes|🍌 bananas|🍎 apples|🍊 oranges|🍇 grapes|🍉 watermelon|🍍 pineapple|🥥 coconut|🥑 avocado|🍋 lemons|🍒 cherries|🍑 peaches|🥝 kiwi fruit|🍅 tomatoes|🥔 potatoes|🥕 carrots|🌽 corn|🍆 aubergines|🥒 cucumbers|🧅 onions|🧄 garlic|🌶 spicy food|🍄 mushrooms|🥦 broccoli|🥬 leafy greens|🥜 peanuts|🍫 chocolate|🍪 biscuits|🍩 doughnuts|🎂 birthday cake|🧁 cupcakes|🥧 apple pie|🍦 ice cream|🍮 pudding|🍬 sweets|🍭 candy floss|🍿 popcorn|🍘 crackers|☕ coffee|🍵 green tea|🫖 masala chai|🥛 milk|🧃 fruit juice|🥤 fizzy drinks|🧋 bubble tea|💧 water|🍹 mocktails|🍷 wine|🍺 beer|🧊 iced coffee|🥫 tinned food|🍱 packed lunches|🧂 salt|🌿 fresh herbs|🫓 flatbread|🫘 lentils and beans|🥡 takeaway food|🍢 kebabs|🫕 melted cheese dishes|🍙 rice balls|🥮 festival sweets|🍽 leftovers",
  },
  {
    id: "jobs", name: "Jobs people do", quip: "Try a career for five minutes.",
    ask: [
      "Would you be good at being {x}? Why?",
      "What does {x} do all day?",
      "What is the hardest part of being {x}?",
      "You are {x}. Tell me about your day.",
      "What would you ask {x} at a party?",
    ],
    items: "🚒 a firefighter|👮 a police officer|🩺 a doctor|💉 a nurse|🦷 a dentist|🐶 a vet|💊 a pharmacist|🧠 a psychologist|🚑 a paramedic|🍎 a teacher|🎓 a professor|📚 a librarian|⚖ a lawyer|🔨 a judge|🧮 an accountant|🏦 a banker|📈 a stock trader|💼 a business owner|🚀 a startup founder|💻 a software developer|🐛 a software tester|🎨 a graphic designer|📐 an architect|🏗 a builder|🔧 a mechanic|🚰 a plumber|🔌 an electrician|🪚 a carpenter|🧱 a bricklayer|🖌 a painter|🌾 a farmer|🎣 a fisherman|🌳 a gardener|🌷 a florist|🥖 a baker|🍳 a chef|🍽 a waiter|☕ a barista|🍸 a bartender|🔪 a butcher|🛒 a shop assistant|👔 a tailor|👗 a fashion designer|💄 a make-up artist|💇 a hairdresser|💅 a nail artist|💪 a personal trainer|🧘 a yoga teacher|⚽ a professional footballer|🏏 a professional cricketer|🏅 an Olympic athlete|📣 a sports coach|🎤 a singer|🎸 a rock star|🎻 a violinist|🎧 a DJ|💃 a dancer|🎭 an actor|🎬 a film director|📷 a photographer|🎥 a cameraman|📺 a news reader|🎙 a radio host|📰 a journalist|✍ a novelist|📝 a poet|🌐 a translator|🤡 a clown|🪄 a magician|😂 a stand-up comedian|🕵 a detective|🔭 an astronomer|🚀 an astronaut|🔬 a scientist|🧪 a chemist|🌋 a volcano expert|🦖 a dinosaur expert|🏺 an archaeologist|🌦 a weather forecaster|🗺 a tour guide|🏨 a hotel receptionist|✈ a pilot|🧳 a flight attendant|🚢 a ship's captain|🚂 a train driver|🚕 a taxi driver|🚌 a bus driver|🚚 a lorry driver|📦 a delivery rider|📮 a postal worker|🧹 a cleaner|🗑 a rubbish collector|🏠 an estate agent|📞 a call centre worker|🤝 a recruiter|📊 a project manager|🛡 a security guard|🪖 a soldier|🏛 a politician|👑 a king or queen|📱 a social media influencer|🎮 a game designer|🤖 a robot engineer|🐝 a beekeeper|🦁 a zookeeper|🏊 a lifeguard|🧸 a toy maker|🕰 a watchmaker|👶 a childminder|💒 a wedding planner",
  },
  {
    id: "animals", name: "Animals", quip: "They cannot answer back. Mostly.",
    ask: [
      "What do you like or dislike about {x}?",
      "Describe {x} without saying the name.",
      "Would {x} make good pets? Why or why not?",
      "Tell a short story about {x}.",
      "What could people learn from {x}?",
    ],
    items: "🐶 dogs|🐱 cats|🐰 rabbits|🐹 hamsters|🐭 mice|🐀 rats|🐿 squirrels|🦔 hedgehogs|🦇 bats|🐻 bears|🐼 pandas|🐨 koalas|🐯 tigers|🦁 lions|🐆 leopards|🐘 elephants|🦏 rhinos|🦛 hippos|🦒 giraffes|🦓 zebras|🐪 camels|🦙 llamas|🐴 horses|🫏 donkeys|🐮 cows|🐃 buffaloes|🐷 pigs|🐑 sheep|🐐 goats|🦌 deer|🐺 wolves|🦊 foxes|🦝 raccoons|🐵 monkeys|🦍 gorillas|🦧 orangutans|🦥 sloths|🦦 otters|🦫 beavers|🦡 badgers|🦨 skunks|🦘 kangaroos|🐔 chickens|🐓 roosters|🦆 ducks|🦢 swans|🦉 owls|🦅 eagles|🦜 parrots|🦚 peacocks|🦩 flamingos|🐧 penguins|🕊 pigeons|🐸 frogs|🐢 tortoises|🦎 lizards|🐍 snakes|🐊 crocodiles|🦖 dinosaurs|🐉 dragons|🦄 unicorns|🐳 whales|🐬 dolphins|🦭 seals|🦈 sharks|🐙 octopuses|🦑 squid|🦀 crabs|🐠 goldfish|🐌 snails|🦋 butterflies|🐝 bees|🐜 ants|🕷 spiders|🦂 scorpions|🦟 mosquitoes|🪳 cockroaches|🐞 ladybirds|🦗 crickets|🪱 worms",
  },
  {
    id: "hobbies", name: "Hobbies and skills", quip: "Expert level not required.",
    ask: [
      "Have you ever tried {x}? What happened?",
      "Why do people enjoy {x}?",
      "Explain {x} to a complete beginner.",
      "What would someone need to get started with {x}?",
      "Is {x} better alone or with friends?",
    ],
    items: "🎨 painting|✏ sketching|🖍 colouring in|📷 taking photos|🎥 making videos|🎙 podcasting|✍ creative writing|📓 keeping a diary|📚 reading novels|📖 reading comics|🎸 playing the guitar|🎹 playing the piano|🥁 playing the drums|🎻 playing the violin|🎤 singing karaoke|💃 dancing|🎭 acting|😂 doing stand-up comedy|🪄 learning magic tricks|♟ playing chess|🃏 playing cards|🎲 playing board games|🧩 doing jigsaw puzzles|🔠 solving crosswords|🎮 video gaming|🎯 throwing darts|🎳 going bowling|🎱 playing pool|🧶 knitting|🧵 sewing|🪡 embroidery|🏺 making pottery|📿 making jewellery|🕯 making candles|🧼 making soap|🪵 woodworking|🔨 fixing things at home|🛋 decorating a room|🌱 growing vegetables|🌸 growing flowers|🌵 keeping houseplants|🍞 baking bread|🎂 decorating cakes|☕ making coffee like a barista|🍳 learning to cook|🏕 camping|🥾 hiking|🧗 rock climbing|🎣 fishing|🐦 birdwatching|🔭 stargazing|🧺 having picnics|🏖 building sandcastles|🪁 flying kites|🚁 flying drones|🚗 going for long drives|🏍 riding a motorbike|🚴 cycling at the weekend|🏃 running in the morning|🏊 learning to swim|🧘 doing yoga|🧠 meditating|💪 going to the gym|🛹 skateboarding|🛼 roller skating|⛸ ice skating|⛷ skiing|🏂 snowboarding|🏄 surfing|🤿 scuba diving|🛶 kayaking|⛵ sailing|🪂 skydiving|🎢 riding roller coasters|🏇 horse riding|🪙 collecting coins|💌 collecting stamps|👟 collecting trainers|🧸 collecting toys|🖼 visiting museums|🎟 going to the theatre|🎪 going to live shows|🍿 going to the cinema|🛍 window shopping|🏷 thrift shopping|🌍 learning a language|🤟 learning sign language|💻 learning to code|🤝 volunteering|🧹 organising your home|😴 doing absolutely nothing|☔ walking in the rain|🗞 following the news|🧬 tracing your family history|🥷 learning self-defence",
  },
  {
    id: "sports", name: "Sports", quip: "All the glory, none of the sweat.",
    ask: [
      "Do you follow {x}? Why or why not?",
      "Explain how {x} works to someone new.",
      "Describe an exciting moment in {x}, real or invented.",
      "What makes someone great at {x}?",
      "Commentate on the last minute of a big event in {x}.",
    ],
    items: "⚽ football|🏏 cricket|🏀 basketball|🎾 tennis|🏸 badminton|🏓 table tennis|🏐 volleyball|🏖 beach volleyball|🏈 American football|🏉 rugby|⚾ baseball|🥎 softball|🏑 field hockey|🏒 ice hockey|🥍 lacrosse|⛳ golf|🏊 competitive swimming|🤽 water polo|🤸 gymnastics|🏃 sprinting|👟 marathon running|🏋 weightlifting|🥊 boxing|🤼 wrestling|🥋 karate|🦵 taekwondo|🤺 fencing|🏹 archery|🎯 professional darts|🚴 road cycling|🏎 Formula One|🏍 motorcycle racing|🏇 horse racing|🚣 rowing|⛵ yacht racing|🏄 competitive surfing|🛹 street skateboarding|⛷ downhill skiing|🎿 ski jumping|🛷 bobsleigh|🥌 curling|⛸ figure skating|🧗 speed climbing|🎳 tenpin bowling|🎱 snooker|♟ competitive chess|🎮 esports|🥏 ultimate frisbee|🤾 handball|🤿 free diving|🪢 tug of war|🤼 sumo|🏆 kabaddi|💃 dance sport",
  },
  {
    id: "idioms", name: "Idioms", quip: "English makes no sense. Let's enjoy it.",
    ask: [
      "What do you think “{x}” means?",
      "Tell a story from your life that fits “{x}”.",
      "Use “{x}” in a chat with a colleague.",
      "Is there a saying like “{x}” in your language?",
      "Act out a short scene that uses “{x}”.",
    ],
    items: "🧊 break the ice|🍰 a piece of cake|🌧 under the weather|🐈 let the cat out of the bag|🌙 once in a blue moon|🦵 break a leg|🔨 hit the nail on the head|🛏 hit the sack|📚 hit the books|🫖 not my cup of tea|🥜 in a nutshell|🐘 the elephant in the room|🐦 kill two birds with one stone|🪱 the early bird catches the worm|🕯 burn the candle at both ends|🌉 burn your bridges|🌉 cross that bridge when we come to it|🫘 spill the beans|💰 cost an arm and a leg|🧂 take it with a pinch of salt|🥶 get cold feet|🥒 as cool as a cucumber|🐝 as busy as a bee|🌩 every cloud has a silver lining|⛈ the calm before the storm|☔ it never rains but it pours|☁ on cloud nine|🌍 over the moon|💙 feel blue|🟢 green with envy|🚦 give the green light|🐑 the black sheep of the family|🟥 red tape|🐟 a red herring|🤥 a white lie|🏅 the gold standard|🥄 born with a silver spoon|🏠 home sweet home|🧠 pick someone's brain|👀 turn a blind eye|👁 see eye to eye|👂 play it by ear|👂 be all ears|👅 bite your tongue|👄 word of mouth|🦷 by the skin of your teeth|💔 wear your heart on your sleeve|💪 twist someone's arm|🤞 keep your fingers crossed|👍 a rule of thumb|🖐 get out of hand|👣 put your foot in your mouth|👢 the shoe is on the other foot|🎩 at the drop of a hat|🧥 roll up your sleeves|🎯 hit the mark|⚽ move the goalposts|🏀 the ball is in your court|🎲 roll the dice|🃏 play your cards right|♠ call a spade a spade|🎭 steal the show|🎬 behind the scenes|🎵 face the music|🎺 blow your own trumpet|🥁 march to your own drum|🔔 ring a bell|⏰ better late than never|⏳ in the nick of time|🕰 against the clock|⌛ kill time|📅 call it a day|🌅 at the crack of dawn|🦉 a night owl|🐴 hold your horses|🐴 straight from the horse's mouth|🐂 take the bull by the horns|🐐 get someone's goat|🐕 let sleeping dogs lie|🐶 you can't teach an old dog new tricks|🐒 monkey business|🐊 crocodile tears|🐟 like a fish out of water|🐠 a big fish in a small pond|🐌 at a snail's pace|🦋 butterflies in your stomach|🐜 ants in your pants|🐔 don't count your chickens before they hatch|🥚 walk on eggshells|🍎 the apple of my eye|🍎 compare apples and oranges|🍒 the icing on the cake|🍞 the best thing since sliced bread|🥔 a hot potato|🌶 spice things up|🍲 too many cooks spoil the broth|🥛 don't cry over spilt milk|🌳 beat around the bush|🌱 nip it in the bud|🌿 the grass is always greener on the other side|🍃 turn over a new leaf|🔥 add fuel to the fire|🔥 play with fire|⛵ in the same boat|🚤 miss the boat|🧊 the tip of the iceberg|🏔 make a mountain out of a molehill|🧵 hang by a thread|🪞 look before you leap|🧱 hit a brick wall|📖 don't judge a book by its cover|✂ cut corners|🗡 a double-edged sword|🔋 recharge your batteries|💡 a light bulb moment|🚀 the sky is the limit|🎒 back to square one|🧩 the missing piece of the puzzle|🪙 the other side of the coin|👑 rule the roost|🧹 a clean slate",
  },
  {
    id: "debates", name: "Friendly debates", quip: "Pick a side. Swap it later.",
    ask: [
      "Do you agree or disagree? “{x}.”",
      "Give your strongest reason for this: “{x}.”",
      "Now argue the other side: “{x}.”",
      "Tell a story from your life about this: “{x}.”",
      "Change a stubborn friend's mind: “{x}.”",
    ],
    items: "📝 homework should be banned|📱 children should not have phones|💻 everyone should learn to code|🏠 working from home is better than the office|📅 the weekend should be three days long|👔 dress codes are out of date|🎓 university should be free|📊 exams are unfair|🏫 school should start later|👕 school uniforms are a good idea|✍ handwriting still matters|📚 books are better than films|📖 paper books beat e-books|🎬 the cinema is dying|🎮 video games are a sport|📺 reality TV is harmless|🤳 social media does more harm than good|🕵 privacy is already dead|🤖 robots will take our jobs|🧠 AI makes us lazy|🚗 cars should be banned from city centres|🚲 bicycles are the future of cities|✈ people should fly less|🚌 public transport should be free|🥩 everyone should eat less meat|🍔 junk food should cost more|🥤 sugary drinks should be taxed|🍍 pineapple belongs on pizza|🐶 dogs are better than cats|🦁 zoos should be closed|🐟 fishing is cruel|🧴 single-use plastic should be banned|🌳 planting trees is not enough|☢ nuclear power is the answer|🚀 space travel is a waste of money|👽 aliens have already visited us|👻 ghosts are real|🍀 luck matters more than hard work|💰 money can buy happiness|🏆 winning is everything|🥇 athletes are paid too much|🎨 anyone can be an artist|🎵 old music was better|👶 parents are too protective|👴 old people are wiser|🏡 buying a home is better than renting|🌆 city life beats country life|🏖 beaches are better than mountains|☀ summer is the best season|🌅 waking up early is overrated|😴 naps should be allowed at work|☕ coffee is better than tea|🍳 breakfast is the most important meal|🍳 everyone should know how to cook|💵 tipping should end|💳 cash should disappear|🛍 we all own too much|🎁 giving is better than receiving|🤥 a small lie is sometimes kind|🙊 honesty is always the best policy|💍 marriage is out of date|💑 opposites attract|👯 you only need one good friend|📞 phone calls are better than messages|🔔 notifications should be switched off|📰 the news is too negative|🗳 voting should be compulsory|⚖ rules are made to be broken|👮 there should be more cameras in public|💂 everyone should do national service|🌍 the world needs one language|🧳 travel is the best education|🏨 staying at home is the best holiday|📸 people take too many photos|🎤 celebrities should not give political advice|💼 you should follow your passion|📈 success needs sacrifice|🤝 teamwork beats talent|🍎 experience beats qualifications|💡 failure is good for you|🧘 being busy is a bad habit|🎄 holidays have become too commercial|💅 looks matter too much|🩺 health is mostly luck|🧬 we should live to 150",
  },
  {
    id: "role-plays", name: "Role plays", quip: "Drama school, but in your kitchen.",
    ask: [
      "{X}. Start the conversation.",
      "You try to {x}, but the other person says no. What do you say?",
      "You need to {x} on the phone. What do you say?",
      "You are in a hurry and need to {x}. Keep it short and polite.",
      "Tell a friend what happened when you tried to {x}.",
    ],
    items: "🫖 return a broken kettle|👟 swap shoes that do not fit|🍽 send back a cold meal|🪑 change your restaurant table|🎂 order a birthday cake|🍕 order pizza for ten people|☕ order coffee for your whole team|🧾 question a mistake on a bill|💳 report a lost bank card|🏦 open a bank account|💰 ask a friend to pay you back|🤲 borrow money from a friend|🏠 rent a flat|🔑 tell your landlord about a leak|🔊 ask a neighbour to be quieter|📦 ask a neighbour to take a parcel|🚰 book a plumber|🔧 get your car repaired|⛽ ask for help with a flat tyre|🚗 rent a car|🚕 book an early taxi|🚆 change a train ticket|✈ change your flight|💺 swap seats on a plane|🧳 report a lost suitcase|🛂 explain your trip to an officer|🏨 complain about a noisy hotel|🗺 ask for sightseeing tips|🧭 ask for directions|📷 ask a stranger to take your photo|💊 ask a pharmacist for advice|🩺 book a doctor's appointment|🦷 describe a toothache|🚑 call an ambulance|👮 report a stolen phone|📱 choose a new phone plan|📶 get your internet fixed|💻 ask for technical help|🔐 reset a forgotten password|📺 cancel a subscription|🏋 join a gym|💇 explain the haircut you want|💅 book a salon appointment|👔 have a suit altered|🧺 complain to a dry cleaner|💍 choose an engagement ring|🌹 order flowers|🎁 return an unwanted gift|🧸 find a present for a child|🛒 bargain at a market|🏷 ask for a discount|📚 join a library|🎓 ask a teacher for more time|📝 ask about a bad grade|🏫 speak to your child's teacher|🎒 enrol in a course|💼 call about a job advert|🤒 call in sick|📅 move a meeting|⏰ apologise for being late|🙋 volunteer for a project|💵 ask for a pay rise|🚪 resign from your job|👋 introduce a new colleague|🤝 end a disagreement at work|📈 pitch an idea to your boss|📞 leave a voice message|🎟 get tickets for a sold-out show|🎬 invite a friend to a film|🎉 turn down a party invitation|💌 ask someone on a date|💔 end a relationship kindly|🙏 say sorry to a friend|🤫 share a secret|🐶 ask someone to look after your dog|🐈 report a missing cat|👶 hire a babysitter|💒 invite your boss to your wedding|🥂 make a toast|🏡 host a dinner party|🧓 help an older person with a phone|🗳 ask people to answer a survey|❤ collect money for charity|🎤 interview a celebrity|📰 give a comment to a reporter",
  },
  {
    id: "what-if", name: "What if", quip: "Physics is on holiday.",
    ask: [
      "What would you do if {x}?",
      "What would be the best part if {x}?",
      "What could go wrong if {x}?",
      "How would your friends react if {x}?",
      "Tell a short story that begins: “Imagine that {x}.”",
    ],
    items: "🦅 you could fly|👻 you were invisible|🧠 you could read minds|⏳ you could travel in time|⏸ you could pause time|🔮 you could see the future|🐕 you could talk to animals|🌍 you could speak every language|💪 you were the strongest person alive|⚡ you could run faster than a car|🐜 you were as small as an ant|🦒 you were ten metres tall|🧜 you could breathe under water|😴 you never needed to sleep|🍽 you never felt hungry|🎂 you could choose your age|♾ you could live forever|👯 you had a clone|🤖 you had a robot helper|🧞 a genie gave you three wishes|💰 you won the lottery|💸 money did not exist|👑 you ruled a country for a day|🎬 your life became a film|📖 you woke up inside a book|🎮 you were stuck in a video game|🌟 you became famous overnight|🕵 you were a secret agent|🦸 you were a superhero|🦹 you were a supervillain|👽 aliens landed in your garden|🚀 you were sent to Mars|🌙 people lived on the moon|🏝 you were stuck on an island|🧟 zombies took over your city|🦖 dinosaurs came back|🐱 cats ruled the world|🐘 you had an elephant as a pet|🌧 it rained for a whole year|❄ it snowed in the desert|🌞 the sun never set|🌑 the lights went out everywhere|📵 the internet disappeared|📱 your phone could feel pain|🤥 nobody could tell a lie|🤐 you could not speak for a week|😂 you could only speak in jokes|🎵 you had to sing every sentence|🙃 everything was upside down|🔁 you had to live the same day again|🔄 you swapped lives with your boss|👶 you woke up as a child|👴 you woke up as an old person|🚪 you found a secret door at home|🗺 you found a treasure map|💼 you found a bag full of cash|📬 you got a letter from your future self|📞 you could call anyone in history|🍽 you had dinner with a famous leader|🏫 you had to design a school|🏙 you could build your own city|🎉 you could invent a holiday|⚖ you could make one new law|🗑 you could delete one invention|🍫 chocolate was healthy|☕ coffee ran out forever|🛌 nobody had to work|📅 a day had thirty hours|🎨 the world lost its colours|🔇 there was no music|🪞 your reflection talked back|🧳 you had to leave home today|🚂 you got on the wrong train|🛗 you were stuck in a lift with a celebrity|🎤 you had to give a speech right now|🍳 you had to cook for a hundred people",
  },
  {
    id: "objects", name: "Everyday objects", quip: "You own it. Now sell it.",
    ask: [
      "Describe {x} without saying its name.",
      "Tell a true or invented story about {x}.",
      "Sell me {x} in thirty seconds.",
      "How would life be different without {x}?",
      "Invent a better version of {x}.",
    ],
    items: "☂ an umbrella|⏰ an alarm clock|🔑 a key|🔒 a lock|🪑 a chair|🛏 a bed|🛋 a sofa|🚪 a door|🪟 a window|🪞 a mirror|💡 a light bulb|🕯 a candle|🔦 a torch|🧹 a broom|🧽 a sponge|🧼 a bar of soap|🪥 a toothbrush|🧻 a roll of toilet paper|🛁 a bathtub|🚿 a shower|🧺 a laundry basket|👕 a T-shirt|👖 a pair of jeans|🧦 a pair of socks|👟 a pair of trainers|👠 a pair of high heels|🧥 a coat|🧣 a scarf|🧤 a pair of gloves|🎩 a hat|👓 a pair of glasses|🕶 a pair of sunglasses|⌚ a watch|💍 a ring|👜 a handbag|🎒 a backpack|👛 a wallet|🧳 a suitcase|📱 a mobile phone|🔋 a phone charger|🎧 a pair of headphones|💻 a laptop|🖱 a computer mouse|⌨ a keyboard|🖨 a printer|📺 a television|📻 a radio|📷 a camera|🎮 a game controller|🧸 a teddy bear|🎈 a balloon|🪁 a kite|⚽ a ball|🎲 a pair of dice|✏ a pencil|🖊 a pen|📏 a ruler|✂ a pair of scissors|📎 a paper clip|📓 a notebook|📚 a dictionary|🗺 a paper map|🧭 a compass|✉ a letter|📦 a cardboard box|🍴 a fork|🥄 a spoon|🔪 a kitchen knife|🍽 a plate|☕ a coffee mug|🫖 a teapot|🥢 a pair of chopsticks|🧊 a fridge|🍳 a frying pan|🔨 a hammer|🪛 a screwdriver|🪜 a ladder|🚲 a bicycle|🚗 a car|🪴 a houseplant",
  },
  {
    id: "big-words", name: "Feelings and values", quip: "Deep talk. Snacks allowed.",
    ask: [
      "What does {x} mean to you?",
      "Describe a time when {x} mattered in your life.",
      "Can there be too much {x}?",
      "Who comes to mind when you think of {x}?",
      "Give a one-minute talk about {x}.",
    ],
    items: "❤ love|🤝 friendship|😊 happiness|😢 sadness|😡 anger|😱 fear|🦁 courage|⏳ patience|🙏 gratitude|🎁 generosity|💗 kindness|🤗 empathy|🤔 curiosity|🎨 creativity|🌟 ambition|🎯 focus|💪 discipline|🔥 passion|🏆 success|🧗 failure|🍀 luck|🕊 peace|🗽 freedom|⚖ justice|🤲 equality|🙇 respect|🔐 trust|💎 honesty|🛡 loyalty|🦚 pride|🌱 humility|😳 embarrassment|😒 jealousy|💔 heartbreak|🥀 regret|🤍 forgiveness|🌈 hope|☁ optimism|🌧 pessimism|😰 stress|🧘 calm|🥱 boredom|🏝 loneliness|🚪 privacy|🏠 comfort|🎢 adventure|✨ magic|📜 tradition|🔄 change|🧭 responsibility|👑 power|💰 wealth|🧠 wisdom|🎓 knowledge|😂 humour|💃 confidence|🌸 beauty|🕰 nostalgia|💤 laziness|🎈 fun",
  },
];
