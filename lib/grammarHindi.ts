// Hindi grammar lessons, for people who read English. Lists are described in lib/grammar.ts.
import type { ForeignSource } from "./grammar";

export const HINDI_MIXUPS: ForeignSource[] = [
  { id: "hi-hoon-hai-hain", icon: "🪞", title: "हूँ, है, हो or हैं?", sound: "hoon, hai, ho, hain", idea: "Am, is and are. The person decides.",
    rules: `हूँ=hoon|only with मैं (main), I|मैं ठीक *हूँ*।|main theek *hoon*|I am fine.
है=hai|one person or thing: यह (yah), वह (vah), a name|चाय गरम *है*।|chaay garam *hai*|The tea is hot.
हो=ho|with तुम (tum), a friend|तुम कहाँ *हो*?|tum kahaan *ho*?|Where are you?
हैं=hain|हम (ham), आप (aap), many people, or someone you respect|हम तैयार *हैं*।|ham taiyaar *hain*|We are ready.`,
    trap: [["आप कैसे है?", "aap kaise hai?"], ["आप कैसे हैं?", "aap kaise hain?"]],
    drills: `मैं घर पर *हूँ*।|main ghar par *hoon*|I am at home.|है=hai,हैं=hain
पानी ठंडा *है*।|paani thanda *hai*|The water is cold.|हूँ=hoon,हैं=hain
हम भारत से *हैं*।|ham bhaarat se *hain*|We are from India.|हूँ=hoon,है=hai
आप कहाँ *हैं*?|aap kahaan *hain*?|Where are you? (polite)|हूँ=hoon,हो=ho
तुम मेरे दोस्त *हो*।|tum mere dost *ho*|You are my friend.|हूँ=hoon,है=hai
मैं बहुत खुश *हूँ*।|main bahut khush *hoon*|I am very happy.|है=hai,हो=ho` },
  { id: "hi-paas-mujhe", icon: "🤲", title: "How to say “have”", sound: "mere paas, mujhe, meri", idea: "Hindi has no verb for have. It depends on what you have.",
    rules: `मेरे पास=mere paas|things you own, and time or money|*मेरे पास* एक फ़ोन है।|*mere paas* ek phone hai|I have a phone.
मुझे=mujhe|illness and feelings: fever, cold, hunger|*मुझे* बुखार है।|*mujhe* bukhaar hai|I have a fever.
मेरी=meri|one female relative|*मेरी* एक बहन है।|*meri* ek bahan hai|I have a sister.
मेरा=mera|one male relative|*मेरा* एक भाई है।|*mera* ek bhaai hai|I have a brother.`,
    trap: [["मैं एक कार है।", "main ek car hai"], ["मेरे पास एक कार है।", "mere paas ek car hai"]],
    drills: `*मेरे पास* एक किताब है।|*mere paas* ek kitaab hai|I have a book.|मुझे=mujhe,मैं=main
*मुझे* सर्दी है।|*mujhe* sardi hai|I have a cold.|मेरे पास=mere paas,मैं=main
*मेरी* एक बेटी है।|*meri* ek beti hai|I have a daughter.|मेरा=mera,मुझे=mujhe
*मेरे पास* समय नहीं है।|*mere paas* samay nahin hai|I don't have time.|मुझे=mujhe,मैं=main
*मेरा* एक बेटा है।|*mera* ek beta hai|I have a son.|मेरी=meri,मुझे=mujhe
*मुझे* सिरदर्द है।|*mujhe* sirdard hai|I have a headache.|मैं=main,मेरे पास=mere paas` },
  { id: "hi-tha-the-thi", icon: "⏪", title: "था, थी or थे?", sound: "tha, thi, the", idea: "Was and were. They change for man, woman and many.",
    rules: `था=tha|one male person or a masculine thing|राहुल घर पर *था*।|Rahul ghar par *tha*|Rahul was at home.
थी=thi|one female person or a feminine thing|सीता घर पर *थी*।|Seeta ghar par *thi*|Seeta was at home.
थे=the|हम (ham), many people, or a man you respect|हम घर पर *थे*।|ham ghar par *the*|We were at home.`,
    trap: [["मेरी बहन बीमार था।", "meri bahan beemaar tha"], ["मेरी बहन बीमार थी।", "meri bahan beemaar thi"]],
    drills: `मेरा भाई बीमार *था*।|mera bhaai beemaar *tha*|My brother was ill.|थी=thi,थे=the
मेरी माँ की चाय अच्छी *थी*।|meri maan ki chaay achchhi *thi*|My mother's tea was good.|था=tha,थे=the
बच्चे बाहर *थे*।|bachche baahar *the*|The children were outside.|था=tha,थी=thi
कल बहुत काम *था*।|kal bahut kaam *tha*|There was a lot of work yesterday.|थी=thi,थे=the|काम (kaam) is masculine, so use था.
फिल्म लंबी *थी*।|film lambi *thi*|The film was long.|था=tha,थे=the|फिल्म (film) is feminine, so use थी.
मेरे पिताजी डॉक्टर *थे*।|mere pitaaji doctor *the*|My father was a doctor.|था=tha,थी=thi|You respect your father, so use थे.` },
  { id: "hi-ka-ke-ki", icon: "🔗", title: "का, के or की?", sound: "ka, ke, ki", idea: "They work like 's. Look at the thing that is owned, not the owner.",
    rules: `का=ka|the owned thing is masculine and only one|राम *का* घर|Raam *ka* ghar|Ram's house
की=ki|the owned thing is feminine|राम *की* गाड़ी|Raam *ki* gaadi|Ram's car
के=ke|the owned things are masculine and many, or a small word comes after|राम *के* जूते|Raam *ke* joote|Ram's shoes`,
    trap: [["सीता की भाई", "Seeta ki bhaai"], ["सीता का भाई", "Seeta ka bhaai"]],
    drills: `यह सीता *का* भाई है।|yah Seeta *ka* bhaai hai|This is Seeta's brother.|की=ki,के=ke
यह राम *की* बहन है।|yah Raam *ki* bahan hai|This is Ram's sister.|का=ka,के=ke
ये राम *के* बच्चे हैं।|ye Raam *ke* bachche hain|These are Ram's children.|का=ka,की=ki
राहुल *का* कमरा बड़ा है।|Rahul *ka* kamra bada hai|Rahul's room is big.|की=ki,के=ke
सीता *की* किताब नई है।|Seeta *ki* kitaab nayi hai|Seeta's book is new.|का=ka,के=ke
पिताजी *के* जूते काले हैं।|pitaaji *ke* joote kaale hain|Father's shoes are black.|का=ka,की=ki` },
  { id: "hi-mera-meri-mere", icon: "🙋", title: "मेरा, मेरी or मेरे?", sound: "mera, meri, mere", idea: "They all mean my. The thing you own decides, not you.",
    rules: `मेरा=mera|one masculine person or thing|*मेरा* घर|*mera* ghar|my house
मेरी=meri|feminine, one or many|*मेरी* माँ|*meri* maan|my mother
मेरे=mere|many masculine things, or a man you respect|*मेरे* दोस्त यहाँ हैं।|*mere* dost yahaan hain|My friends are here.`,
    trap: [["मेरा माँ", "mera maan"], ["मेरी माँ", "meri maan"]],
    drills: `*मेरा* नाम रवि है।|*mera* naam Ravi hai|My name is Ravi.|मेरी=meri,मेरे=mere
*मेरी* बहन दिल्ली में है।|*meri* bahan Dilli mein hai|My sister is in Delhi.|मेरा=mera,मेरे=mere
*मेरे* जूते कहाँ हैं?|*mere* joote kahaan hain?|Where are my shoes?|मेरा=mera,मेरी=meri
*मेरी* चाय ठंडी है।|*meri* chaay thandi hai|My tea is cold.|मेरा=mera,मेरे=mere
*मेरे* पिताजी घर पर हैं।|*mere* pitaaji ghar par hain|My father is at home.|मेरा=mera,मेरी=meri
*मेरा* कमरा छोटा है।|*mera* kamra chhota hai|My room is small.|मेरी=meri,मेरे=mere` },
  { id: "hi-mein-par-se-ko", icon: "📍", title: "में, पर, से or को?", sound: "mein, par, se, ko", idea: "In, on, from and to. In Hindi they come after the word.",
    rules: `में=mein|in, inside|दूध फ्रिज *में* है।|doodh fridge *mein* hai|The milk is in the fridge.
पर=par|on, at|किताब मेज़ *पर* है।|kitaab mez *par* hai|The book is on the table.
से=se|from, by, with a tool|मैं मुंबई *से* हूँ।|main Mumbai *se* hoon|I am from Mumbai.
को=ko|to a person, or on a day|राम *को* पानी दो।|Raam *ko* paani do|Give water to Ram.`,
    trap: [["मैं में दिल्ली रहता हूँ।", "main mein Dilli rahta hoon"], ["मैं दिल्ली में रहता हूँ।", "main Dilli mein rahta hoon"]],
    drills: `चाबी मेरे बैग *में* है।|chaabi mere bag *mein* hai|The key is in my bag.|को=ko,से=se
फ़ोन मेज़ *पर* है।|phone mez *par* hai|The phone is on the table.|को=ko,से=se
मैं बस *से* आता हूँ।|main bas *se* aata hoon|I come by bus.|में=mein,को=ko
सीता *को* यह किताब दीजिए।|Seeta *ko* yah kitaab deejiye|Please give this book to Seeta.|में=mein,पर=par
वह दिल्ली *में* रहती है।|vah Dilli *mein* rahti hai|She lives in Delhi.|को=ko,पर=par
सोमवार *को* छुट्टी है।|somvaar *ko* chhutti hai|There is a holiday on Monday.|पर=par,से=se` },
  { id: "hi-ne", icon: "✅", title: "मैं or मैंने?", sound: "main, mainne", idea: "ने (ne) goes after the person in the finished past, when the verb acts on something.",
    rules: `मैंने=mainne|the finished past, with a thing you ate, saw, bought or did|*मैंने* खाना खाया।|*mainne* khaana khaaya|I ate food.
मैं=main|now and the future|*मैं* खाना खाता हूँ।|*main* khaana khaata hoon|I eat food.
मैं=main|the past of going, coming, sleeping and sitting|*मैं* घर गया।|*main* ghar gaya|I went home.`,
    trap: [["मैं चाय पी।", "main chaay pee"], ["मैंने चाय पी।", "mainne chaay pee"]],
    drills: `*मैंने* एक फिल्म देखी।|*mainne* ek film dekhi|I watched a film.|मैं=main,मुझे=mujhe|You watched something, and it is finished, so use मैंने.
*मैं* बाज़ार गया।|*main* baazaar gaya|I went to the market.|मैंने=mainne,मुझे=mujhe|जाना (go) does not take ने.
*उसने* किताब पढ़ी।|*usne* kitaab padhi|He read the book.|वह=vah,उसे=use|वह + ने becomes उसने in the finished past.
*वह* जल्दी सो गया।|*vah* jaldi so gaya|He fell asleep early.|उसने=usne,उसे=use|सो जाना (fall asleep) does not take ने.
*मैं* कल आऊँगा।|*main* kal aaoonga|I will come tomorrow.|मैंने=mainne,मुझे=mujhe|It is the future, so there is no ने.
*हमने* नया घर खरीदा।|*hamne* naya ghar khareeda|We bought a new house.|हम=ham,हमें=hamen|You bought something, and it is finished, so use हमने.` },
  { id: "hi-ta-ti-te", icon: "🔁", title: "जाता, जाती or जाते?", sound: "jaata, jaati, jaate", idea: "For things you do often. The ending shows man, woman or many.",
    rules: `जाता=jaata|a man or boy|राहुल स्कूल *जाता* है।|Rahul school *jaata* hai|Rahul goes to school.
जाती=jaati|a woman or girl|सीता स्कूल *जाती* है।|Seeta school *jaati* hai|Seeta goes to school.
जाते=jaate|हम (ham), many people, or a man you respect|हम स्कूल *जाते* हैं।|ham school *jaate* hain|We go to school.`,
    trap: [["मेरी बहन काम करता है।", "meri bahan kaam karta hai"], ["मेरी बहन काम करती है।", "meri bahan kaam karti hai"]],
    drills: `मेरा भाई क्रिकेट *खेलता* है।|mera bhaai cricket *khelta* hai|My brother plays cricket.|खेलती=khelti,खेलते=khelte|One boy, so use the -ता (-ta) ending.
मेरी माँ चाय *बनाती* है।|meri maan chaay *banaati* hai|My mother makes tea.|बनाता=banaata,बनाते=banaate|A woman, so use the -ती (-ti) ending.
बच्चे दूध *पीते* हैं।|bachche doodh *peete* hain|The children drink milk.|पीता=peeta,पीती=peeti|Many children, so use the -ते (-te) ending.
सीता दिल्ली में *रहती* है।|Seeta Dilli mein *rahti* hai|Seeta lives in Delhi.|रहता=rahta,रहते=rahte|A woman, so use the -ती (-ti) ending.
पिताजी अखबार *पढ़ते* हैं।|pitaaji akhbaar *padhte* hain|Father reads the newspaper.|पढ़ता=padhta,पढ़ती=padhti|You respect your father, so use the -ते (-te) ending.
राहुल हिंदी *बोलता* है।|Rahul Hindi *bolta* hai|Rahul speaks Hindi.|बोलती=bolti,बोलते=bolte|One man, so use the -ता (-ta) ending.` },
  { id: "hi-raha-rahi-rahe", icon: "🏃", title: "रहा, रही or रहे?", sound: "raha, rahi, rahe", idea: "Like -ing in English: something is happening right now.",
    rules: `रहा=raha|one man, or a masculine thing|राहुल सो *रहा* है।|Rahul so *raha* hai|Rahul is sleeping.
रही=rahi|one woman, or a feminine thing|सीता सो *रही* है।|Seeta so *rahi* hai|Seeta is sleeping.
रहे=rahe|हम (ham), many people, or a man you respect|हम सो *रहे* हैं।|ham so *rahe* hain|We are sleeping.`,
    trap: [["सीता आ रहा है।", "Seeta aa raha hai"], ["सीता आ रही है।", "Seeta aa rahi hai"]],
    drills: `मेरी बहन गा *रही* है।|meri bahan ga *rahi* hai|My sister is singing.|रहा=raha,रहे=rahe
मेरा बेटा खेल *रहा* है।|mera beta khel *raha* hai|My son is playing.|रही=rahi,रहे=rahe
बच्चे हँस *रहे* हैं।|bachche hans *rahe* hain|The children are laughing.|रहा=raha,रही=rahi
बारिश हो *रही* है।|baarish ho *rahi* hai|It is raining.|रहा=raha,रहे=rahe|बारिश (rain) is feminine, so use रही.
मेरे दोस्त खाना खा *रहे* हैं।|mere dost khaana kha *rahe* hain|My friends are eating.|रहा=raha,रही=rahi
राहुल फ़ोन पर बात कर *रहा* है।|Rahul phone par baat kar *raha* hai|Rahul is talking on the phone.|रही=rahi,रहे=rahe` },
  { id: "hi-tum-aap", icon: "🙏", title: "तुम or आप?", sound: "tum, aap", idea: "Both mean you. The verb changes too.",
    rules: `आप=aap|elders, strangers, at work. Always safe|*आप* बैठिए।|*aap* baithiye|Please sit down.
तुम=tum|friends and younger people|*तुम* बैठो।|*tum* baitho|Sit down.
-इए=-iye|the polite ending for asking|यहाँ *आइए*।|yahaan *aaiye*|Please come here.
-ओ=-o|the friendly ending for asking|यहाँ *आओ*।|yahaan *aao*|Come here.`,
    trap: [["आप कैसे हो?", "aap kaise ho?"], ["आप कैसे हैं?", "aap kaise hain?"]],
    drills: `*आप* क्या करते हैं?|*aap* kya karte hain?|What do you do? (to a stranger)|तुम=tum,मैं=main|A stranger, and हैं in the verb, so use आप.
*तुम* कहाँ जा रहे हो?|*tum* kahaan ja rahe ho?|Where are you going? (to a friend)|आप=aap,मैं=main|A friend, and हो in the verb, so use तुम.
दादीजी, यहाँ *बैठिए*।|daadiji, yahaan *baithiye*|Grandma, please sit here.|बैठो=baitho,बैठता=baithta|She is older, so use the polite -इए ending.
तुम जल्दी *आओ*।|tum jaldi *aao*|Come quickly. (to a friend)|आइए=aaiye,आता=aata|With तुम, use the -ओ ending.
सर, आप मेरी मदद *कीजिए*।|sir, aap meri madad *keejiye*|Sir, please help me.|करो=karo,करता=karta|With आप, use the polite form: कीजिए.
क्या *आप* चाय पिएँगे?|kya *aap* chaay piyenge?|Will you have tea? (to a guest)|तुम=tum,मैं=main|A guest, so use आप.` },
  { id: "hi-ga-gi-ge", icon: "🔮", title: "-गा, -गी or -गे?", sound: "-ga, -gi, -ge", idea: "The ending for will. It shows man, woman or many.",
    rules: `-गा=-ga|one man|राहुल कल *आएगा*।|Rahul kal *aayega*|Rahul will come tomorrow.
-गी=-gi|one woman|सीता कल *आएगी*।|Seeta kal *aayegi*|Seeta will come tomorrow.
-गे=-ge|हम (ham), आप (aap), or many people|हम कल *आएँगे*।|ham kal *aayenge*|We will come tomorrow.`,
    trap: [["सीता कल जाएगा।", "Seeta kal jaayega"], ["सीता कल जाएगी।", "Seeta kal jaayegi"]],
    drills: `मेरी माँ खाना *बनाएगी*।|meri maan khaana *banaayegi*|My mother will cook.|बनाएगा=banaayega,बनाएँगे=banaayenge|One woman, so use -गी.
राहुल गाड़ी *चलाएगा*।|Rahul gaadi *chalaayega*|Rahul will drive.|चलाएगी=chalaayegi,चलाएँगे=chalaayenge|One man, so use -गा.
हम कल *मिलेंगे*।|ham kal *milenge*|We will meet tomorrow.|मिलेगा=milega,मिलेगी=milegi|With हम, use -गे.
बच्चे पार्क *जाएँगे*।|bachche park *jaayenge*|The children will go to the park.|जाएगा=jaayega,जाएगी=jaayegi|Many children, so use -गे.
सीता गाना *गाएगी*।|Seeta gaana *gaayegi*|Seeta will sing a song.|गाएगा=gaayega,गाएँगे=gaayenge|One woman, so use -गी.
मेरा भाई फ़ोन *करेगा*।|mera bhaai phone *karega*|My brother will call.|करेगी=karegi,करेंगे=karenge|One man, so use -गा.` },
];

export const HINDI_PARTS: ForeignSource[] = [
  { id: "hi-noun", icon: "🏠", title: "Noun", sound: "संज्ञा, sangya", idea: "names a person, place, thing or idea",
    rules: `लड़का=ladka|a person|*लड़का* आया।|*ladka* aaya|The boy came.
शहर=shahar|a place|*शहर* बड़ा है।|*shahar* bada hai|The city is big.
चाय=chaay|a thing. Every Hindi noun is masculine or feminine, and this one is feminine|*चाय* गरम है।|*chaay* garam hai|The tea is hot.`,
    trap: [["चाय अच्छा है।", "chaay achchha hai"], ["चाय अच्छी है।", "chaay achchhi hai"]],
    drills: `*पानी* ठंडा है।|*paani* thanda hai|The water is cold.
*बच्चा* सो रहा है।|*bachcha* so raha hai|The child is sleeping.
वह *किताब* नई है।|vah *kitaab* nayi hai|That book is new.
*घर* बहुत सुंदर है।|*ghar* bahut sundar hai|The house is very beautiful.` },
  { id: "hi-pronoun", icon: "👤", title: "Pronoun", sound: "सर्वनाम, sarvanaam", idea: "stands in for a noun, so you don't repeat it",
    rules: `मैं=main|I|*मैं* आता हूँ।|*main* aata hoon|I come. (a man speaking)
वह=vah|he, she, it or that. Hindi uses one word for all|*वह* आती है।|*vah* aati hai|She comes.
हम=ham|we|*हम* आते हैं।|*ham* aate hain|We come.`,
    trap: [["मैं को चाय चाहिए।", "main ko chaay chaahiye"], ["मुझे चाय चाहिए।", "mujhe chaay chaahiye"]],
    drills: `*हम* कल जाएँगे।|*ham* kal jaayenge|We will go tomorrow.
*वह* तेज़ दौड़ता है।|*vah* tez daudta hai|He runs fast.
*मैं* दूध पीता हूँ।|*main* doodh peeta hoon|I drink milk.
*आप* कब आए?|*aap* kab aaye?|When did you come?` },
  { id: "hi-verb", icon: "🏃", title: "Verb", sound: "क्रिया, kriya", idea: "says what someone does or is",
    rules: `खाना=khaana|the basic form of eat ends in -ना (-na)|मुझे *खाना* है।|mujhe *khaana* hai|I have to eat.
खाता=khaata|the form for a habit|राम फल *खाता* है।|Raam phal *khaata* hai|Ram eats fruit.
खाया=khaaya|the form for the past|राम ने फल *खाया*।|Raam ne phal *khaaya*|Ram ate a fruit.`,
    trap: [["मैं हूँ ठीक।", "main hoon theek"], ["मैं ठीक हूँ।", "main theek hoon"]],
    drills: `राम कल *आया*।|Raam kal *aaya*|Ram came yesterday.
बच्चे पार्क में *खेले*।|bachche park mein *khele*|The children played in the park.
सीता ने गाना *गाया*।|Seeta ne gaana *gaaya*|Seeta sang a song.
हम धीरे *चले*।|ham dheere *chale*|We walked slowly.` },
  { id: "hi-adjective", icon: "🎨", title: "Adjective", sound: "विशेषण, visheshan", idea: "describes a noun: what kind, what colour, what size",
    rules: `बड़ा=bada|for a masculine noun|*बड़ा* घर|*bada* ghar|a big house
बड़ी=badi|for a feminine noun|*बड़ी* गाड़ी|*badi* gaadi|a big car
लाल=laal|words that don't end in -ा never change|*लाल* गाड़ी|*laal* gaadi|a red car`,
    trap: [["बड़ा गाड़ी", "bada gaadi"], ["बड़ी गाड़ी", "badi gaadi"]],
    drills: `चाय *गरम* है।|chaay *garam* hai|The tea is hot.
राम ने *लाल* कमीज़ पहनी।|Raam ne *laal* kameez pahni|Ram wore a red shirt.
यहाँ एक *पुराना* पेड़ है।|yahaan ek *puraana* ped hai|There is an old tree here.
सीता का घर *छोटा* है।|Seeta ka ghar *chhota* hai|Seeta's house is small.` },
  { id: "hi-postposition", icon: "📦", title: "Postposition", sound: "परसर्ग, parsarg", idea: "is like in, on or from, but it comes after the noun",
    rules: `में=mein|in|घर *में*|ghar *mein*|in the house
पर=par|on|मेज़ *पर*|mez *par*|on the table
से=se|from, by|दिल्ली *से*|Dilli *se*|from Delhi`,
    trap: [["में घर", "mein ghar"], ["घर में", "ghar mein"]],
    drills: `बच्चा कमरे *में* है।|bachcha kamre *mein* hai|The child is in the room.
किताब मेज़ *पर* है।|kitaab mez *par* hai|The book is on the table.
राम दिल्ली *से* आया।|Raam Dilli *se* aaya|Ram came from Delhi.
सीता बस *से* गई।|Seeta bas *se* gayi|Seeta went by bus.` },
];
