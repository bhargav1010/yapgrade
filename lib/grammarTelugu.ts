// Telugu grammar lessons, for people who read English. Lists are described in lib/grammar.ts.
import type { ForeignSource } from "./grammar";

export const TELUGU_MIXUPS: ForeignSource[] = [
  { id: "te-unnaanu-undi", icon: "🪞", title: "ఉన్నాను, ఉంది or ఉన్నారు?", sound: "unnaanu, undi, unnaaru", idea: "Am, is and are, for where or how someone is. The person decides.",
    rules: `ఉన్నాను=unnaanu|with నేను (nenu), I|నేను ఇంట్లో *ఉన్నాను*.|nenu intlo *unnaanu*|I am at home.
ఉన్నాడు=unnaadu|one man or boy|రవి ఇంట్లో *ఉన్నాడు*.|Ravi intlo *unnaadu*|Ravi is at home.
ఉంది=undi|one woman, or a thing|పుస్తకం ఇక్కడ *ఉంది*.|pustakam ikkada *undi*|The book is here.
ఉన్నారు=unnaaru|మీరు (meeru), many people, or someone you respect|మీరు ఎలా *ఉన్నారు*?|meeru elaa *unnaaru*?|How are you?`,
    trap: [["నేను బాగున్నారు.", "nenu baagunnaaru"], ["నేను బాగున్నాను.", "nenu baagunnaanu"]],
    drills: `నేను ఆఫీసులో *ఉన్నాను*.|nenu office-lo *unnaanu*|I am at the office.|ఉంది=undi,ఉన్నారు=unnaaru
నీళ్ళ సీసా అక్కడ *ఉంది*.|neella seesaa akkada *undi*|The water bottle is there.|ఉన్నాను=unnaanu,ఉన్నాడు=unnaadu
మా తమ్ముడు బయట *ఉన్నాడు*.|maa tammudu bayata *unnaadu*|My younger brother is outside.|ఉంది=undi,ఉన్నాను=unnaanu
పిల్లలు స్కూల్లో *ఉన్నారు*.|pillalu school-lo *unnaaru*|The children are at school.|ఉంది=undi,ఉన్నాడు=unnaadu
మీరు ఎక్కడ *ఉన్నారు*?|meeru ekkada *unnaaru*?|Where are you? (polite)|ఉన్నాను=unnaanu,ఉంది=undi
మా చెల్లి ఇంట్లో *ఉంది*.|maa chelli intlo *undi*|My younger sister is at home.|ఉన్నాడు=unnaadu,ఉన్నాను=unnaanu` },
  { id: "te-naaku-undi", icon: "🤲", title: "How to say “have”", sound: "naaku ... undi", idea: "Telugu says “to me there is”. Start with నాకు (naaku), and let the thing decide the ending.",
    rules: `ఉంది=undi|you have one thing, or a fever or a cold|నాకు ఒక కారు *ఉంది*.|naaku oka car *undi*|I have a car.
ఉన్నాయి=unnaayi|you have many things|నాకు రెండు కార్లు *ఉన్నాయి*.|naaku rendu carlu *unnaayi*|I have two cars.
ఉన్నారు=unnaaru|you have many people in your family|నాకు ఇద్దరు పిల్లలు *ఉన్నారు*.|naaku iddaru pillalu *unnaaru*|I have two children.`,
    trap: [["నేను ఒక కారు ఉంది.", "nenu oka car undi"], ["నాకు ఒక కారు ఉంది.", "naaku oka car undi"]],
    drills: `నాకు జ్వరం *ఉంది*.|naaku jvaram *undi*|I have a fever.|ఉన్నాయి=unnaayi,ఉన్నారు=unnaaru
నాకు మూడు పుస్తకాలు *ఉన్నాయి*.|naaku moodu pustakaalu *unnaayi*|I have three books.|ఉంది=undi,ఉన్నారు=unnaaru
నాకు ఇద్దరు అక్కలు *ఉన్నారు*.|naaku iddaru akkalu *unnaaru*|I have two older sisters.|ఉంది=undi,ఉన్నాయి=unnaayi
*నాకు* ఒక ఇల్లు ఉంది.|*naaku* oka illu undi|I have a house.|నేను=nenu,నన్ను=nannu|Have is “to me there is”, so start with నాకు.
*నాకు* సమయం ఉంది.|*naaku* samayam undi|I have time.|నేను=nenu,నన్ను=nannu|Have is “to me there is”, so start with నాకు.
నాకు రెండు కుక్కలు *ఉన్నాయి*.|naaku rendu kukkalu *unnaayi*|I have two dogs.|ఉంది=undi,ఉన్నారు=unnaaru|Animals count as things here, so use ఉన్నాయి.` },
  { id: "te-kaadu-ledu", icon: "🚫", title: "కాదు or లేదు?", sound: "kaadu, ledu", idea: "Two kinds of no. One says what something is not, the other says it isn't there.",
    rules: `కాదు=kaadu|it is not that: names, jobs, what something is|ఇది నా ఫోన్ *కాదు*.|idi naa phone *kaadu*|This is not my phone.
లేదు=ledu|it is not there, or you don't have it|నా దగ్గర ఫోన్ *లేదు*.|naa daggara phone *ledu*|I don't have a phone with me.
లేదు=ledu|it did not happen|నేను వెళ్ళ*లేదు*.|nenu vella*ledu*|I did not go.`,
    trap: [["నేను డాక్టర్ లేదు.", "nenu doctor ledu"], ["నేను డాక్టర్ కాదు.", "nenu doctor kaadu"]],
    drills: `ఇది నా ఇల్లు *కాదు*.|idi naa illu *kaadu*|This is not my house.|లేదు=ledu
ఇంట్లో పాలు *లేవు*.|intlo paalu *levu*|There is no milk at home.|కాదు=kaadu,కావు=kaavu|పాలు (milk) counts as many, so లేదు becomes లేవు.
నాకు సమయం *లేదు*.|naaku samayam *ledu*|I don't have time.|కాదు=kaadu
అతను నా తమ్ముడు *కాదు*.|atanu naa tammudu *kaadu*|He is not my younger brother.|లేదు=ledu
ఇక్కడ బస్సు *లేదు*.|ikkada bassu *ledu*|There is no bus here.|కాదు=kaadu
ఇది కాఫీ *కాదు*, టీ.|idi coffee *kaadu*, tea|This is not coffee, it's tea.|లేదు=ledu` },
  { id: "te-nenu-naaku-nannu", icon: "🙋", title: "నేను, నా, నాకు or నన్ను?", sound: "nenu, naa, naaku, nannu", idea: "I, my, to me and me.",
    rules: `నేను=nenu|I: you do it|*నేను* వస్తాను.|*nenu* vastaanu|I will come.
నా=naa|my: before the thing|*నా* పేరు రవి.|*naa* peru Ravi|My name is Ravi.
నాకు=naaku|to me: want, like, know, have|*నాకు* టీ కావాలి.|*naaku* tea kaavaali|I want tea.
నన్ను=nannu|me: someone calls, sees or asks you|అమ్మ *నన్ను* పిలిచింది.|amma *nannu* pilichindi|Mother called me.`,
    trap: [["నేను టీ కావాలి.", "nenu tea kaavaali"], ["నాకు టీ కావాలి.", "naaku tea kaavaali"]],
    drills: `*నాకు* నీళ్ళు కావాలి.|*naaku* neellu kaavaali|I want water.|నేను=nenu,నన్ను=nannu
*నేను* రేపు వెళ్తాను.|*nenu* repu veltaanu|I will go tomorrow.|నాకు=naaku,నన్ను=nannu
*నా* ఫోన్ ఎక్కడ ఉంది?|*naa* phone ekkada undi?|Where is my phone?|నేను=nenu,నన్ను=nannu
రవి *నన్ను* చూశాడు.|Ravi *nannu* choosaadu|Ravi saw me.|నేను=nenu,నా=naa
*నాకు* ఈ పాట ఇష్టం.|*naaku* ee paata ishtam|I like this song.|నేను=nenu,నన్ను=nannu
*నేను* తెలుగు నేర్చుకుంటున్నాను.|*nenu* telugu nerchukuntunnaanu|I am learning Telugu.|నాకు=naaku,నా=naa` },
  { id: "te-lo-ki-nundi", icon: "📍", title: "-లో, -కి, నుండి or -తో?", sound: "-lo, -ki, nundi, -to", idea: "In, to, from and with. In Telugu they come after the word, and most of them join it.",
    rules: `-లో=-lo|in|నేను *హైదరాబాద్‌లో* ఉన్నాను.|nenu *Hyderabad-lo* unnaanu|I am in Hyderabad.
-కి=-ki|to. After some words you will hear -కు (-ku) instead|నేను *హైదరాబాద్‌కి* వెళ్తాను.|nenu *Hyderabad-ki* veltaanu|I will go to Hyderabad.
నుండి=nundi|from|నేను హైదరాబాద్ *నుండి* వచ్చాను.|nenu Hyderabad *nundi* vachchaanu|I came from Hyderabad.
-తో=-to|with|నేను *రవితో* వెళ్తాను.|nenu *Ravi-to* veltaanu|I will go with Ravi.`,
    trap: [["నేను ఆఫీసులో వెళ్తాను.", "nenu office-lo veltaanu"], ["నేను ఆఫీసుకి వెళ్తాను.", "nenu office-ki veltaanu"]],
    drills: `మేము *చెన్నైలో* ఉంటాము.|memu *Chennai-lo* untaamu|We live in Chennai.|చెన్నైకి=Chennai-ki,చెన్నైతో=Chennai-to|Live in, so use -లో.
నేను *స్టేషన్‌కి* వెళ్తున్నాను.|nenu *station-ki* veltunnaanu|I am going to the station.|స్టేషన్‌లో=station-lo,స్టేషన్‌తో=station-to|Going to, so use -కి.
అతను ఢిల్లీ *నుండి* వచ్చాడు.|atanu Delhi *nundi* vachchaadu|He came from Delhi.|తో=to,లో=lo
నేను *అమ్మతో* మాట్లాడాను.|nenu *amma-to* maatlaadaanu|I talked with Mother.|అమ్మలో=amma-lo,అమ్మ నుండి=amma nundi|Talk with, so use -తో.
పాలు *ఫ్రిజ్‌లో* ఉన్నాయి.|paalu *fridge-lo* unnaayi|The milk is in the fridge.|ఫ్రిజ్‌కి=fridge-ki,ఫ్రిజ్‌తో=fridge-to|In the fridge, so use -లో.
ఈ పుస్తకం *రవికి* ఇవ్వండి.|ee pustakam *Ravi-ki* ivvandi|Please give this book to Ravi.|రవిలో=Ravi-lo,రవితో=Ravi-to|Give to someone, so use -కి.` },
  { id: "te-past", icon: "⏪", title: "వెళ్ళాను, వెళ్ళాడు or వెళ్ళింది?", sound: "vellaanu, vellaadu, vellindi", idea: "The past. The end of the verb tells you who did it.",
    rules: `-ఆను=-aanu|నేను (nenu), I|నేను *వెళ్ళాను*.|nenu *vellaanu*|I went.
-ఆడు=-aadu|one man or boy|రవి *వెళ్ళాడు*.|Ravi *vellaadu*|Ravi went.
-ఇంది=-indi|one woman, or a thing|సీత *వెళ్ళింది*.|Seeta *vellindi*|Seeta went.
-ఆరు=-aaru|మీరు (meeru), many people, or someone you respect|వాళ్ళు *వెళ్ళారు*.|vaallu *vellaaru*|They went.`,
    trap: [["నేను వెళ్ళాడు.", "nenu vellaadu"], ["నేను వెళ్ళాను.", "nenu vellaanu"]],
    drills: `నేను నిన్న సినిమా *చూశాను*.|nenu ninna cinema *choosaanu*|I watched a film yesterday.|చూశాడు=choosaadu,చూసింది=choosindi|With నేను, the verb ends in -ఆను.
మా అన్నయ్య కారు *కొన్నాడు*.|maa annayya car *konnaadu*|My older brother bought a car.|కొన్నాను=konnaanu,కొన్నది=konnadi|One man, so the verb ends in -ఆడు.
సీత పాట *పాడింది*.|Seeta paata *paadindi*|Seeta sang a song.|పాడాడు=paadaadu,పాడాను=paadaanu|One woman, so the verb ends in -ఇంది.
పిల్లలు అన్నం *తిన్నారు*.|pillalu annam *tinnaaru*|The children ate rice.|తిన్నాను=tinnaanu,తిన్నాడు=tinnaadu|Many people, so the verb ends in -ఆరు.
బస్సు ఆలస్యంగా *వచ్చింది*.|bassu aalasyangaa *vachchindi*|The bus came late.|వచ్చాడు=vachchaadu,వచ్చాను=vachchaanu|A thing takes the same ending as a woman: -ఇంది.
మీరు ఎప్పుడు *వచ్చారు*?|meeru eppudu *vachchaaru*?|When did you come? (polite)|వచ్చాను=vachchaanu,వచ్చింది=vachchindi|With మీరు, the verb ends in -ఆరు.` },
  { id: "te-future", icon: "🔮", title: "వస్తాను, వస్తాడు or వస్తుంది?", sound: "vastaanu, vastaadu, vastundi", idea: "One form for both “I come” and “I will come”. The ending shows who.",
    rules: `-తాను=-taanu|నేను (nenu), I|నేను రేపు *వస్తాను*.|nenu repu *vastaanu*|I will come tomorrow.
-తాడు=-taadu|one man or boy|రవి రేపు *వస్తాడు*.|Ravi repu *vastaadu*|Ravi will come tomorrow.
-తుంది=-tundi|one woman, or a thing|సీత రేపు *వస్తుంది*.|Seeta repu *vastundi*|Seeta will come tomorrow.
-తారు=-taaru|మీరు (meeru), many people, or someone you respect|వాళ్ళు రేపు *వస్తారు*.|vaallu repu *vastaaru*|They will come tomorrow.`,
    trap: [["సీత రేపు వస్తాడు.", "Seeta repu vastaadu"], ["సీత రేపు వస్తుంది.", "Seeta repu vastundi"]],
    drills: `నేను రోజూ టీ *తాగుతాను*.|nenu rojoo tea *taagutaanu*|I drink tea every day.|తాగుతాడు=taagutaadu,తాగుతుంది=taagutundi|With నేను, the verb ends in -తాను.
మా నాన్న రేపు *వస్తారు*.|maa naanna repu *vastaaru*|My father will come tomorrow. (with respect)|వస్తాను=vastaanu,వస్తుంది=vastundi|You respect your father, so the verb ends in -తారు.
సీత బాగా *పాడుతుంది*.|Seeta baagaa *paadutundi*|Seeta sings well.|పాడుతాడు=paadutaadu,పాడుతాను=paadutaanu|One woman, so the verb ends in -తుంది.
మా తమ్ముడు క్రికెట్ *ఆడతాడు*.|maa tammudu cricket *aadataadu*|My younger brother plays cricket.|ఆడతాను=aadataanu,ఆడుతుంది=aadutundi|One boy, so the verb ends in -తాడు.
రైలు పది గంటలకు *వస్తుంది*.|railu padi gantalaku *vastundi*|The train comes at ten o'clock.|వస్తాడు=vastaadu,వస్తాను=vastaanu|A thing takes the same ending as a woman: -తుంది.
మీరు ఏం *చేస్తారు*?|meeru em *chestaaru*?|What do you do? (polite)|చేస్తాను=chestaanu,చేస్తాడు=chestaadu|With మీరు, the verb ends in -తారు.` },
  { id: "te-now", icon: "🏃", title: "చేస్తున్నాను or చేస్తున్నారు?", sound: "chestunnaanu, chestunnaaru", idea: "Like -ing in English: something is happening right now.",
    rules: `-తున్నాను=-tunnaanu|నేను (nenu), I|నేను పని *చేస్తున్నాను*.|nenu pani *chestunnaanu*|I am working.
-తున్నాడు=-tunnaadu|one man or boy|రవి పని *చేస్తున్నాడు*.|Ravi pani *chestunnaadu*|Ravi is working.
-తోంది=-tondi|one woman, or a thing|సీత పని *చేస్తోంది*.|Seeta pani *chestondi*|Seeta is working.
-తున్నారు=-tunnaaru|మీరు (meeru), many people, or someone you respect|వాళ్ళు పని *చేస్తున్నారు*.|vaallu pani *chestunnaaru*|They are working.`,
    trap: [["పిల్లలు ఆడుతున్నాడు.", "pillalu aadutunnaadu"], ["పిల్లలు ఆడుతున్నారు.", "pillalu aadutunnaaru"]],
    drills: `నేను పుస్తకం *చదువుతున్నాను*.|nenu pustakam *chaduvutunnaanu*|I am reading a book.|చదువుతున్నాడు=chaduvutunnaadu,చదువుతున్నారు=chaduvutunnaaru|With నేను, the verb ends in -తున్నాను.
పిల్లలు *నవ్వుతున్నారు*.|pillalu *navvutunnaaru*|The children are laughing.|నవ్వుతున్నాడు=navvutunnaadu,నవ్వుతున్నాను=navvutunnaanu|Many people, so the verb ends in -తున్నారు.
మా తమ్ముడు *నిద్రపోతున్నాడు*.|maa tammudu *nidrapotunnaadu*|My younger brother is sleeping.|నిద్రపోతున్నాను=nidrapotunnaanu,నిద్రపోతోంది=nidrapotondi|One boy, so the verb ends in -తున్నాడు.
వర్షం *పడుతోంది*.|varsham *padutondi*|It is raining.|పడుతున్నాడు=padutunnaadu,పడుతున్నాను=padutunnaanu|Rain is a thing, so the verb ends in -తోంది.
మీరు ఎక్కడికి *వెళ్తున్నారు*?|meeru ekkadiki *veltunnaaru*?|Where are you going? (polite)|వెళ్తున్నాను=veltunnaanu,వెళ్తోంది=veltondi|With మీరు, the verb ends in -తున్నారు.
అక్క వంట *చేస్తోంది*.|akka vanta *chestondi*|My older sister is cooking.|చేస్తున్నాడు=chestunnaadu,చేస్తున్నాను=chestunnaanu|One woman, so the verb ends in -తోంది.` },
  { id: "te-nuvvu-meeru", icon: "🙏", title: "నువ్వు or మీరు?", sound: "nuvvu, meeru", idea: "Both mean you. The verb changes too.",
    rules: `మీరు=meeru|elders, strangers, at work, or many people. Always safe|*మీరు* కూర్చోండి.|*meeru* koorchondi|Please sit down.
నువ్వు=nuvvu|friends and younger people|*నువ్వు* కూర్చో.|*nuvvu* koorcho|Sit down.
-ండి=-ndi|the polite ending for asking|ఇక్కడికి *రండి*.|ikkadiki *randi*|Please come here.`,
    trap: [["మీరు ఎలా ఉన్నావు?", "meeru elaa unnaavu?"], ["మీరు ఎలా ఉన్నారు?", "meeru elaa unnaaru?"]],
    drills: `*మీరు* ఏం చేస్తున్నారు?|*meeru* em chestunnaaru?|What are you doing? (to an elder)|నువ్వు=nuvvu,నేను=nenu|An elder, and -ఆరు in the verb, so use మీరు.
*నువ్వు* ఎక్కడ ఉన్నావు?|*nuvvu* ekkada unnaavu?|Where are you? (to a friend)|మీరు=meeru,నేను=nenu|A friend, and -ఆవు in the verb, so use నువ్వు.
సార్, ఒక టీ *ఇవ్వండి*.|saar, oka tea *ivvandi*|Sir, please give me one tea.|ఇవ్వు=ivvu,ఇచ్చాను=ichchaanu|You are being polite, so use the -ండి ending.
మీరు లోపలికి *రండి*.|meeru lopaliki *randi*|Please come in.|రా=raa,వచ్చాను=vachchaanu|With మీరు, use the polite form: రండి.
నువ్వు త్వరగా *రా*.|nuvvu tvaragaa *raa*|Come quickly. (to a friend)|రండి=randi,వచ్చాను=vachchaanu|With నువ్వు, use the short form: రా.
నువ్వు టీ *తాగుతావా*?|nuvvu tea *taagutaavaa*?|Will you have tea? (to a friend)|తాగుతారా=taagutaaraa,తాగుతానా=taagutaanaa|With నువ్వు, the verb has -తావు, which becomes -తావా in a question.` },
  { id: "te-idi-adi", icon: "👉", title: "ఇది, అది, ఇవి or అవి?", sound: "idi, adi, ivi, avi", idea: "This, that, these and those. ఇ (i) is near, అ (a) is far.",
    rules: `ఇది=idi|one thing, near|*ఇది* నా ఫోన్.|*idi* naa phone|This is my phone.
అది=adi|one thing, far|*అది* మా ఇల్లు.|*adi* maa illu|That is our house.
ఇవి=ivi|many things, near|*ఇవి* నా పుస్తకాలు.|*ivi* naa pustakaalu|These are my books.
అవి=avi|many things, far|*అవి* పక్షులు.|*avi* pakshulu|Those are birds.
ఈ=ee|this or these, before a noun. For far things use ఆ (aa)|*ఈ* పుస్తకం బాగుంది.|*ee* pustakam baagundi|This book is good.`,
    trap: [["ఇది పుస్తకం బాగుంది.", "idi pustakam baagundi"], ["ఈ పుస్తకం బాగుంది.", "ee pustakam baagundi"]],
    drills: `*ఇది* నా కారు.|*idi* naa car|This is my car.|ఇవి=ivi,ఈ=ee
*అవి* మా కుర్చీలు.|*avi* maa kurcheelu|Those are our chairs.|అది=adi,ఇది=idi
*ఇవి* మామిడి పండ్లు.|*ivi* maamidi pandlu|These are mangoes.|ఇది=idi,అది=adi
*అది* పెద్ద గుడి.|*adi* pedda gudi|That is a big temple.|అవి=avi,ఇవి=ivi
*ఈ* టీ చాలా వేడిగా ఉంది.|*ee* tea chaalaa vedigaa undi|This tea is very hot.|ఇది=idi,ఇవి=ivi
*ఆ* ఇల్లు ఎవరిది?|*aa* illu evaridi?|Whose is that house?|అది=adi,అవి=avi|Before a noun, that is ఆ.` },
  { id: "te-one-many", icon: "📚", title: "One or many?", sound: "-lu", idea: "Add -లు (-lu) for more than one. The verb changes too.",
    rules: `పుస్తకం=pustakam|one book|ఒక *పుస్తకం*|oka *pustakam*|one book
పుస్తకాలు=pustakaalu|many: -ం (-am) becomes -ాలు (-aalu)|రెండు *పుస్తకాలు*|rendu *pustakaalu*|two books
కుక్కలు=kukkalu|many: most words only add -లు (-lu)|మూడు *కుక్కలు*|moodu *kukkalu*|three dogs
ఇద్దరు=iddaru|two people. For things it is రెండు (rendu)|*ఇద్దరు* పిల్లలు|*iddaru* pillalu|two children`,
    trap: [["రెండు పుస్తకం", "rendu pustakam"], ["రెండు పుస్తకాలు", "rendu pustakaalu"]],
    drills: `నా దగ్గర మూడు *పుస్తకాలు* ఉన్నాయి.|naa daggara moodu *pustakaalu* unnaayi|I have three books with me.|పుస్తకం=pustakam,పుస్తకంలు=pustakamlu
అక్కడ ఒక *కుక్క* ఉంది.|akkada oka *kukka* undi|There is one dog there.|కుక్కలు=kukkalu,కుక్కాలు=kukkaalu|ఒక means one, so use the short form.
నాకు *ఇద్దరు* తమ్ముళ్ళు ఉన్నారు.|naaku *iddaru* tammullu unnaaru|I have two younger brothers.|రెండు=rendu,ఒక=oka
ఇక్కడ *రెండు* కుర్చీలు ఉన్నాయి.|ikkada *rendu* kurcheelu unnaayi|There are two chairs here.|ఇద్దరు=iddaru,ఒక=oka|Chairs are things, so use రెండు.
పండ్లు చాలా తియ్యగా *ఉన్నాయి*.|pandlu chaalaa tiyyagaa *unnaayi*|The fruits are very sweet.|ఉంది=undi,ఉన్నాడు=unnaadu|Many things, so use ఉన్నాయి.
ఈ పండు తియ్యగా *ఉంది*.|ee pandu tiyyagaa *undi*|This fruit is sweet.|ఉన్నాయి=unnaayi,ఉన్నారు=unnaaru|One thing, so use ఉంది.` },
];

export const TELUGU_PARTS: ForeignSource[] = [
  { id: "te-noun", icon: "🏠", title: "Noun", sound: "నామవాచకం, naamavaachakam", idea: "names a person, place, thing or idea",
    rules: `అమ్మ=amma|a person|*అమ్మ* వచ్చింది.|*amma* vachchindi|Mother came.
ఊరు=ooru|a place|మా *ఊరు* చిన్నది.|maa *ooru* chinnadi|Our village is small.
పుస్తకం=pustakam|a thing|*పుస్తకం* కొత్తది.|*pustakam* kottadi|The book is new.`,
    trap: [["మూడు పుస్తకం", "moodu pustakam"], ["మూడు పుస్తకాలు", "moodu pustakaalu"]],
    drills: `*కుక్క* వేగంగా పరిగెత్తింది.|*kukka* vegangaa parigettindi|The dog ran fast.
*బస్సు* ఆలస్యంగా వచ్చింది.|*bassu* aalasyangaa vachchindi|The bus came late.
నేను *పుస్తకం* చదివాను.|nenu *pustakam* chadivaanu|I read a book.
ఎర్ర *కారు* ఆగింది.|erra *car* aagindi|The red car stopped.` },
  { id: "te-pronoun", icon: "👤", title: "Pronoun", sound: "సర్వనామం, sarvanaamam", idea: "stands in for a noun, so you don't repeat it",
    rules: `నేను=nenu|I|*నేను* వచ్చాను.|*nenu* vachchaanu|I came.
మేము=memu|we, but not you|*మేము* వెళ్తున్నాము.|*memu* veltunnaamu|We are going, without you.
మనం=manam|we, and you too|*మనం* వెళ్దాం.|*manam* veldaam|Let's go together.`,
    trap: [["మేము వెళ్దాం.", "memu veldaam"], ["మనం వెళ్దాం.", "manam veldaam"]],
    drills: `*వాళ్ళు* నిన్న వచ్చారు.|*vaallu* ninna vachchaaru|They came yesterday.
*నేను* త్వరగా లేచాను.|*nenu* tvaragaa lechaanu|I got up early.
*ఆమె* పాట పాడింది.|*aame* paata paadindi|She sang a song.
*మీరు* బాగా మాట్లాడారు.|*meeru* baagaa maatlaadaaru|You spoke well.` },
  { id: "te-verb", icon: "🏃", title: "Verb", sound: "క్రియ, kriya", idea: "says what someone does",
    rules: `తిన్నాను=tinnaanu|the past|నేను అన్నం *తిన్నాను*.|nenu annam *tinnaanu*|I ate rice.
తింటాను=tintaanu|often, or in the future|నేను అన్నం *తింటాను*.|nenu annam *tintaanu*|I eat rice.
తింటున్నాను=tintunnaanu|right now|నేను అన్నం *తింటున్నాను*.|nenu annam *tintunnaanu*|I am eating rice.`,
    trap: [["నేను తిన్నాను అన్నం.", "nenu tinnaanu annam"], ["నేను అన్నం తిన్నాను.", "nenu annam tinnaanu"]],
    drills: `రవి నీళ్ళు *తాగాడు*.|Ravi neellu *taagaadu*|Ravi drank water.
పిల్లలు బయట *ఆడారు*.|pillalu bayata *aadaaru*|The children played outside.
సీత పాట *పాడింది*.|Seeta paata *paadindi*|Seeta sang a song.
నేను నెమ్మదిగా *నడిచాను*.|nenu nemmadigaa *nadichaanu*|I walked slowly.` },
  { id: "te-adjective", icon: "🎨", title: "Adjective", sound: "విశేషణం, visheshanam", idea: "describes a noun, and never changes for man, woman or many",
    rules: `పెద్ద=pedda|big|*పెద్ద* ఇల్లు|*pedda* illu|a big house
మంచి=manchi|good|*మంచి* పుస్తకాలు|*manchi* pustakaalu|good books
ఎర్ర=erra|red|*ఎర్ర* కారు|*erra* car|a red car`,
    trap: [["ఇల్లు పెద్ద", "illu pedda"], ["పెద్ద ఇల్లు", "pedda illu"]],
    drills: `రవి *కొత్త* కారు కొన్నాడు.|Ravi *kotta* car konnaadu|Ravi bought a new car.
సీత *ఎర్ర* చీర కట్టుకుంది.|Seeta *erra* cheera kattukundi|Seeta wore a red sari.
*చిన్న* పిల్లలు ఆడారు.|*chinna* pillalu aadaaru|The small children played.
నేను *మంచి* సినిమా చూశాను.|nenu *manchi* cinema choosaanu|I watched a good film.` },
  { id: "te-adverb", icon: "🐢", title: "Adverb", sound: "క్రియా విశేషణం, kriyaa visheshanam", idea: "tells you how or when, and often ends in -గా (-gaa)",
    rules: `నెమ్మదిగా=nemmadigaa|slowly|*నెమ్మదిగా* మాట్లాడండి.|*nemmadigaa* maatlaadandi|Please speak slowly.
బాగా=baagaa|well|సీత *బాగా* పాడుతుంది.|Seeta *baagaa* paadutundi|Seeta sings well.
రేపు=repu|tomorrow|నేను *రేపు* వస్తాను.|nenu *repu* vastaanu|I will come tomorrow.`,
    trap: [["సీత మంచి పాడుతుంది.", "Seeta manchi paadutundi"], ["సీత బాగా పాడుతుంది.", "Seeta baagaa paadutundi"]],
    drills: `రవి *వేగంగా* పరిగెత్తాడు.|Ravi *vegangaa* parigettaadu|Ravi ran fast.
బస్సు *నెమ్మదిగా* వెళ్ళింది.|bassu *nemmadigaa* vellindi|The bus went slowly.
పిల్లలు *బాగా* ఆడారు.|pillalu *baagaa* aadaaru|The children played well.
అమ్మ *నిన్న* వచ్చింది.|amma *ninna* vachchindi|Mother came yesterday.` },
];
