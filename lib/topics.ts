import { PACKS } from "./packs";

// The first topic of each hand-written group is its headliner: it shares the group's id and has
// its own drawn character. Every other topic has an icon.
export type Topic = { id: string; icon: string; name: string; group: string; quip: string; questions: string[] };

type Entry = Pick<Topic, "id" | "name" | "questions"> & { icon?: string };
const GROUPED: { quip: string; topics: Entry[] }[] = [
  { quip: "Even breakfast counts as a story.", topics: [
    { id: "daily-life", icon: "☀", name: "Daily life", questions: ["What did you do this morning?", "How do you usually spend your weekend?", "What habit would you like to build?", "Describe your neighbourhood.", "What made you happy recently?"] },
    { id: "morning-routine", icon: "⏰", name: "Morning routine", questions: ["What is the first thing you do after waking up?", "Are you a morning person? Why or why not?", "Describe your perfect slow morning.", "What would you change about your mornings?", "How do you get going on a bad day?"] },
    { id: "home-and-neighbours", icon: "🏡", name: "Home and neighbours", questions: ["Describe the place where you live.", "What is your favourite corner of your home?", "Tell me about a neighbour you remember.", "What would your dream home look like?", "How do you share the housework?"] },
    { id: "weather-and-seasons", icon: "⛅", name: "Weather and seasons", questions: ["What is the weather like today?", "Which season do you enjoy most, and why?", "Describe a day when the weather ruined your plans.", "What do you like doing when it rains?", "How does the weather change your mood?"] },
    { id: "sleep-and-rest", icon: "😴", name: "Sleep and rest", questions: ["How well did you sleep last night?", "What helps you relax before bed?", "Describe a strange dream you remember.", "Are naps a good idea?", "What keeps you awake at night?"] },
    { id: "health-and-fitness", icon: "💪", name: "Health and fitness", questions: ["How do you stay active?", "Describe your last visit to a doctor.", "What healthy habit is hardest to keep?", "Explain a simple exercise to a beginner.", "What does being healthy mean to you?"] },
    { id: "money-and-saving", icon: "🐷", name: "Money and saving", questions: ["How do you keep track of your spending?", "What was the last thing you saved up for?", "What is the best money advice you have heard?", "Is it better to spend on things or experiences?", "What would you do with a surprise bonus?"] },
    { id: "pets-and-animals", icon: "🐶", name: "Pets and animals", questions: ["Do you have a pet, or would you like one?", "Describe the funniest animal you have met.", "Should pets be allowed in offices?", "What animal are you most like, and why?", "How would you convince your family to get a dog?"] },
    { id: "getting-around", icon: "🚌", name: "Getting around", questions: ["How do you usually travel around your city?", "Describe a terrible traffic jam.", "What do you do while you travel to work?", "How could public transport be better where you live?", "Would you rather drive or be driven?"] },
    { id: "weekend-plans", icon: "📅", name: "Weekend plans", questions: ["What are you doing this weekend?", "Describe your best weekend this year.", "Do you prefer busy or lazy weekends?", "What did you do last Sunday?", "Plan a perfect weekend for a friend."] },
  ] },
  { quip: "Deep breath. Your sofa is not judging you.", topics: [
    { id: "job-interviews", icon: "💼", name: "Job interviews", questions: ["Tell me about yourself.", "What are your strengths?", "Describe a challenging project.", "Why do you want this job?", "Where do you see yourself in five years?"] },
    { id: "your-career-story", icon: "📖", name: "Your career story", questions: ["Walk me through your career so far.", "Why did you choose this field?", "What was your first job like?", "What has been your biggest turning point?", "What are you most proud of at work?"] },
    { id: "strengths-and-weaknesses", icon: "🦸", name: "Strengths and weaknesses", questions: ["What are you really good at?", "What is a weakness you are working on?", "How would a colleague describe you?", "Tell me about a skill you taught yourself.", "What feedback do you often receive?"] },
    { id: "changing-jobs", icon: "🚪", name: "Changing jobs", questions: ["Why are you leaving your current job?", "What are you looking for in your next role?", "What would make you stay in a job for years?", "Explain a gap in your career.", "How do you decide if a company is right for you?"] },
    { id: "salary-talk", icon: "💰", name: "Salary talk", questions: ["What salary are you expecting?", "How would you ask for a higher offer?", "Explain why you deserve a raise.", "What matters to you besides pay?", "How would you turn down a low offer politely?"] },
    { id: "difficult-interview-questions", icon: "❓", name: "Difficult interview questions", questions: ["Tell me about a time you failed.", "Why should we hire you?", "Describe a conflict and how you solved it.", "Tell me about a decision you regret.", "What would you do in your first month here?"] },
    { id: "teamwork-stories", icon: "🧩", name: "Teamwork stories", questions: ["Describe a team you loved working with.", "Tell me about helping a struggling teammate.", "What role do you usually take in a team?", "Describe a time you disagreed with the group.", "How do you build trust with new people?"] },
    { id: "leadership-stories", icon: "👑", name: "Leadership stories", questions: ["Tell me about a time you led others.", "How do you motivate a tired team?", "Describe a leader you admire.", "How do you give someone hard feedback?", "When did you have to make an unpopular choice?"] },
    { id: "first-job", icon: "🎓", name: "First job", questions: ["What did you study, and why?", "How has college prepared you for work?", "Describe a project you did as a student.", "What do you want to learn in your first job?", "What kind of manager would help you grow?"] },
    { id: "questions-for-the-interviewer", icon: "🙋", name: "Questions for the interviewer", questions: ["Ask what a normal day looks like in this role.", "Ask how success is measured.", "Ask about the team you would join.", "Ask what the interviewer enjoys about the company.", "Ask politely about the next steps."] },
  ] },
  { quip: "Like a stand-up, but you can stay seated.", topics: [
    { id: "workplace", icon: "🏢", name: "Workplace", questions: ["What are you working on today?", "How would you ask for more time on a task?", "Describe a disagreement with a teammate.", "How would you ask for help?", "Give an update on a delayed task."] },
    { id: "daily-stand-up", icon: "✅", name: "Daily stand-up", questions: ["What did you do yesterday, and what is next?", "Explain something that is blocking you.", "Tell the team your work is finished.", "Say that you need help from another team.", "Explain a change in your plan for today."] },
    { id: "working-from-home", icon: "🏠", name: "Working from home", questions: ["Do you prefer working from home or in an office?", "Describe your work space.", "How do you stay focused at home?", "Tell a funny story from a video call.", "How do you switch off after work?"] },
    { id: "deadlines-and-pressure", icon: "⏳", name: "Deadlines and pressure", questions: ["How do you handle a tight deadline?", "Tell your manager that you will be late.", "Describe your busiest week ever.", "How do you choose what to do first?", "What helps you stay calm?"] },
    { id: "talking-to-your-manager", icon: "💬", name: "Talking to your manager", questions: ["Ask your manager for a day off.", "Share an idea to improve your team.", "Ask for feedback on your work.", "Say that you have too much on your plate.", "Explain a mistake you made."] },
    { id: "giving-feedback", icon: "👍", name: "Giving feedback", questions: ["Tell a teammate they did a great job.", "Suggest an improvement without hurting feelings.", "How do you like to receive feedback?", "Describe feedback that changed you.", "Tell someone their report needs more work."] },
    { id: "office-small-talk", icon: "☕", name: "Office small talk", questions: ["Ask a colleague about their weekend.", "Chat with someone in the lift.", "Talk about lunch plans.", "Welcome a new person to the team.", "Say goodbye to a colleague who is leaving."] },
    { id: "running-a-meeting", icon: "📋", name: "Running a meeting", questions: ["Open a meeting and share the agenda.", "Bring a wandering discussion back on track.", "Invite a quiet person to speak.", "Sum up what was decided.", "End a meeting that is running late."] },
    { id: "career-growth", icon: "📈", name: "Career growth", questions: ["What do you want to be doing in two years?", "Which skill would help you most right now?", "Ask for a promotion.", "Describe someone whose career you admire.", "What does success at work mean to you?"] },
    { id: "work-and-life-balance", icon: "⚖", name: "Work and life balance", questions: ["How do you separate work and home?", "What do you do to recharge?", "Should people answer messages after hours?", "Describe a time you were close to burning out.", "What would a four-day week change for you?"] },
  ] },
  { quip: "Smile. They can hear it.", topics: [
    { id: "client-meetings", icon: "📞", name: "Client meetings", questions: ["Introduce yourself to a new client.", "Explain your project's progress.", "How would you handle an unhappy client?", "Explain why a deadline must move.", "How would you politely refuse a request?"] },
    { id: "discovery-calls", icon: "🔍", name: "Discovery calls", questions: ["Ask a client about their biggest problem.", "Ask what they have already tried.", "Repeat their needs in your own words.", "Ask about their budget politely.", "Explain what happens after this call."] },
    { id: "presenting-a-proposal", icon: "📊", name: "Presenting a proposal", questions: ["Introduce your solution in one minute.", "Explain why your approach is different.", "Describe the steps of the project.", "Present the cost with confidence.", "Ask for the client's opinion."] },
    { id: "negotiation", icon: "🤝", name: "Negotiation", questions: ["Respond to a request for a discount.", "Suggest a middle ground.", "Explain why the price is fair.", "Ask for more time to decide.", "Close the deal politely."] },
    { id: "giving-a-demo", icon: "💻", name: "Giving a demo", questions: ["Welcome everyone to the demo.", "Show the most useful feature.", "Explain what to do when something breaks live.", "Answer a question you did not expect.", "End with a clear next step."] },
    { id: "status-updates", icon: "🚦", name: "Status updates", questions: ["Share good news about the project.", "Explain what is done and what is left.", "Describe a risk you can see coming.", "Tell a client that something went wrong.", "Confirm the plan for next week."] },
    { id: "handling-complaints", icon: "😤", name: "Handling complaints", questions: ["Calm down an angry customer.", "Apologise without making excuses.", "Explain how you will fix the problem.", "Offer something to make up for a mistake.", "Follow up after a complaint."] },
    { id: "changing-requirements", icon: "🔄", name: "Changing requirements", questions: ["Explain that a new request costs extra.", "Ask why a change is needed.", "Agree to a small change.", "Say no to a last-minute change.", "Describe how changes affect the timeline."] },
    { id: "networking-events", icon: "🎫", name: "Networking events", questions: ["Introduce your work in thirty seconds.", "Ask someone about their company.", "Join a group that is already talking.", "Swap contact details politely.", "Leave a conversation nicely."] },
    { id: "phone-calls", icon: "📞", name: "Phone calls", questions: ["Answer a business call.", "Ask someone to repeat what they said.", "Leave a clear voice message.", "Say that you will call back later.", "Fix a bad connection politely."] },
  ] },
  { quip: "No passport needed. Just your mouth.", topics: [
    { id: "travel", icon: "✈", name: "Travel", questions: ["Describe a memorable trip.", "Where would you like to visit, and why?", "Ask for directions to a station.", "Check in at a hotel.", "Explain a problem with your booking."] },
    { id: "at-the-airport", icon: "🛫", name: "At the airport", questions: ["Check in for your flight.", "Ask about a delayed flight.", "Explain that your bag is missing.", "Answer questions at immigration.", "Ask for a window seat."] },
    { id: "hotels", icon: "🏨", name: "Hotels", questions: ["Ask for a quieter room.", "Complain that the shower is broken.", "Ask for tips about the area.", "Ask to check out late.", "Describe the best hotel you have stayed in."] },
    { id: "lost-in-a-city", icon: "🗺", name: "Lost in a city", questions: ["Ask a stranger for directions.", "Explain where you are on the phone.", "Describe how to get to your home.", "Tell me about a time you got lost.", "Ask which bus goes to the centre."] },
    { id: "beach-or-mountains", icon: "🏔", name: "Beach or mountains", questions: ["Would you choose the beach or the mountains?", "Describe a view you will never forget.", "What do you pack for the mountains?", "Plan a day at the beach.", "Which place in nature calms you?"] },
    { id: "road-trips", icon: "🚗", name: "Road trips", questions: ["Describe your dream road trip.", "What music do you play on the road?", "Who would you take with you, and why?", "Tell me about a journey that went wrong.", "What snacks are essential?"] },
    { id: "travelling-alone", icon: "🎒", name: "Travelling alone", questions: ["Would you travel alone? Why or why not?", "What would worry you about a solo trip?", "How do you meet people while travelling?", "Describe a brave thing you did on a trip.", "Give advice to a first-time solo traveller."] },
    { id: "culture-shock", icon: "😲", name: "Culture shock", questions: ["What surprised you in a new place?", "Explain one of your customs to a visitor.", "What should tourists know about your country?", "Describe a misunderstanding caused by culture.", "Which country's way of life interests you?"] },
    { id: "planning-a-trip", icon: "🧭", name: "Planning a trip", questions: ["Plan a three-day trip to your city.", "How do you choose where to go?", "Do you prefer a plan or surprises?", "How do you travel on a small budget?", "Convince a friend to join your trip."] },
    { id: "taxis-and-trains", icon: "🚕", name: "Taxis and trains", questions: ["Tell a taxi driver where to go.", "Buy a train ticket.", "Ask if a seat is free.", "Say that you missed your train.", "Chat with a friendly driver."] },
  ] },
  { quip: "Careful, this one makes people hungry.", topics: [
    { id: "food-and-shopping", icon: "🛒", name: "Food and shopping", questions: ["What is your favourite dish?", "Order a meal at a restaurant.", "Explain how to cook something simple.", "Return a faulty product.", "Compare online and in-store shopping."] },
    { id: "eating-out", icon: "🍽", name: "Eating out", questions: ["Book a table for four.", "Ask what the chef recommends.", "Say that your order is wrong.", "Ask for the bill and split it.", "Describe the best meal you have eaten out."] },
    { id: "cooking-at-home", icon: "🍳", name: "Cooking at home", questions: ["What can you cook without a recipe?", "Describe a kitchen disaster.", "Teach me your family's best recipe.", "Who is the best cook in your family?", "What would you cook to impress someone?"] },
    { id: "street-food", icon: "🌮", name: "Street food", questions: ["What street food do you love?", "Describe a famous snack from your city.", "Is street food safe?", "Take a visitor on a food tour.", "What is the strangest thing you have eaten?"] },
    { id: "coffee-and-tea", icon: "☕", name: "Coffee and tea", questions: ["Are you a coffee or a tea person?", "Describe how you make the perfect cup.", "Order a complicated coffee.", "What is your favourite café like?", "Could you live without caffeine?"] },
    { id: "diets-and-allergies", icon: "🥦", name: "Diets and allergies", questions: ["Explain a food allergy to a waiter.", "Have you ever tried a diet?", "What do you think about eating less meat?", "Which food could you never give up?", "Ask what is in a dish."] },
    { id: "clothes-shopping", icon: "👕", name: "Clothes shopping", questions: ["Ask for a different size.", "Describe your style.", "Tell a friend honestly that a shirt looks bad.", "What is the best thing you ever bought?", "Do you follow fashion?"] },
    { id: "buying-groceries", icon: "🛒", name: "Buying groceries", questions: ["Describe your usual grocery trip.", "Ask where to find something in a shop.", "How do you avoid wasting food?", "What is always in your fridge?", "Do you make a list or buy what you see?"] },
    { id: "bargains-and-sales", icon: "🏷", name: "Bargains and sales", questions: ["Bargain for a better price at a market.", "Tell me about the best deal you ever got.", "Do sales make people buy too much?", "Have you ever regretted buying something?", "How do you know if a price is fair?"] },
    { id: "gifts", icon: "🎁", name: "Gifts", questions: ["Describe the best gift you have received.", "How do you choose a gift for someone difficult?", "Do you prefer giving or receiving?", "Pretend to love a terrible gift.", "What would you give your best friend?"] },
  ] },
  { quip: "Try turning your English off and on again.", topics: [
    { id: "technology", icon: "💻", name: "Technology", questions: ["Which app do you use most?", "Explain your job to a child.", "How has AI changed your work?", "Describe a bug you fixed.", "Should people limit screen time?"] },
    { id: "smartphones", icon: "📱", name: "Smartphones", questions: ["How many hours a day do you use your phone?", "Could you live without your phone for a week?", "What is on your home screen?", "Describe your very first phone.", "What should phones do next?"] },
    { id: "artificial-intelligence", icon: "🧠", name: "Artificial intelligence", questions: ["How do you use AI in your life?", "What worries you about AI?", "Which job will AI never do well?", "Explain AI to your grandparents.", "Should students use AI for homework?"] },
    { id: "social-media", icon: "🤳", name: "Social media", questions: ["Which social media app do you like most?", "Does social media make us happier?", "Describe a post that made you laugh.", "Have you ever taken a break from it?", "What advice would you give a new user?"] },
    { id: "gaming", icon: "🎮", name: "Gaming", questions: ["What is your favourite game?", "Explain the rules of a game you know.", "Are video games good for the brain?", "Describe an exciting moment in a game.", "Should gaming be an Olympic sport?"] },
    { id: "online-safety", icon: "🔒", name: "Online safety", questions: ["How do you keep your passwords safe?", "Describe a scam you have seen.", "What should children know about the internet?", "How much do you share online?", "Explain what to do after being hacked."] },
    { id: "coding-and-building", icon: "🔨", name: "Coding and building", questions: ["What was the first thing you built?", "Explain an API to a friend.", "Describe the hardest bug you have met.", "What would you build with unlimited time?", "How do you learn a new programming language?"] },
    { id: "gadgets", icon: "⌚", name: "Gadgets", questions: ["What gadget do you use every day?", "Describe something you bought but never use.", "What gadget do you wish existed?", "Help someone set up a new device.", "Do we own too many gadgets?"] },
    { id: "tech-support", icon: "🔧", name: "Tech support", questions: ["Explain that your internet is not working.", "Describe a problem with your laptop.", "Help a parent fix their phone.", "Ask for a refund on a broken device.", "Tell me about a computer disaster."] },
    { id: "the-future", icon: "🚀", name: "The future", questions: ["What will life be like in fifty years?", "Would you live on Mars?", "Would you ride in a car with no driver?", "What invention would you like to see?", "Are you hopeful about the future?"] },
  ] },
  { quip: "Homework, but you do all the talking.", topics: [
    { id: "education", icon: "📚", name: "Education and learning", questions: ["What are you learning now?", "Why are you improving your English?", "Describe a teacher you remember.", "How do you learn a new skill?", "Are online courses effective?"] },
    { id: "school-memories", icon: "🏫", name: "School memories", questions: ["What was your favourite subject, and why?", "Describe your school to me.", "Tell me about a time you got into trouble.", "Who was your best friend at school?", "What would you change about school?"] },
    { id: "learning-english", icon: "🔤", name: "Learning English", questions: ["What is the hardest thing about English?", "How do you practise speaking?", "Tell a story about a funny language mistake.", "Which English word do you love?", "How would better English change your life?"] },
    { id: "books-and-reading", icon: "📚", name: "Books and reading", questions: ["What are you reading at the moment?", "Describe a book that stayed with you.", "Do you prefer paper or screens?", "Tell me the story of your favourite book.", "How would you get a child to love reading?"] },
    { id: "exams-and-stress", icon: "📝", name: "Exams and stress", questions: ["How do you prepare for an exam?", "Describe your worst exam.", "Do exams show how smart people are?", "How do you deal with bad results?", "Give a nervous student some advice."] },
    { id: "university-life", icon: "🎓", name: "University life", questions: ["What was, or would be, your ideal course?", "Describe a typical day at university.", "Is a degree still worth it?", "Tell me about living with roommates.", "What did you learn outside the classroom?"] },
    { id: "teaching-others", icon: "🍎", name: "Teaching others", questions: ["Teach me something in one minute.", "What makes a great teacher?", "Describe a time you helped someone understand.", "How would you teach a very shy student?", "Would you enjoy being a teacher?"] },
    { id: "history", icon: "🏺", name: "History", questions: ["Which time in history would you visit?", "Describe a historical person you admire.", "Tell me about an old place you have visited.", "Why should we learn history?", "What will people say about our time?"] },
    { id: "science-and-nature", icon: "🔬", name: "Science and nature", questions: ["What science fact amazes you?", "Explain why the sky is blue in your own words.", "Would you go to space?", "What can we do to protect nature?", "Which scientist would you like to meet?"] },
    { id: "learning-from-mistakes", icon: "💡", name: "Learning from mistakes", questions: ["Describe a mistake that taught you a lot.", "Why are people afraid of mistakes?", "How do you react when someone corrects you?", "Tell me about something you gave up too early.", "What would you tell your younger self?"] },
  ] },
  { quip: "Small talk, minus the awkward snacks.", topics: [
    { id: "social", icon: "💬", name: "Social conversations", questions: ["Introduce yourself at a party.", "Describe a close friend.", "What movie did you enjoy recently?", "How would you invite someone to dinner?", "What do you do to relax?"] },
    { id: "making-friends", icon: "👋", name: "Making friends", questions: ["How did you meet your closest friend?", "Start a chat with someone new.", "Is it harder to make friends as an adult?", "What makes a good friend?", "Invite a new colleague for coffee."] },
    { id: "family", icon: "👪", name: "Family", questions: ["Tell me about your family.", "Who are you most like in your family?", "Describe a family tradition.", "What do you argue about at home?", "What have your parents taught you?"] },
    { id: "movies-and-shows", icon: "🎬", name: "Movies and shows", questions: ["What are you watching at the moment?", "Tell me the plot of your favourite film.", "Which character are you most like?", "Recommend a show and explain why.", "Do you prefer the cinema or your sofa?"] },
    { id: "music", icon: "🎵", name: "Music", questions: ["What kind of music do you like?", "Describe a concert you enjoyed.", "Which song brings back memories?", "If you were in a band, what would you play?", "What do you listen to when you are sad?"] },
    { id: "sports", icon: "⚽", name: "Sports", questions: ["Which sport do you enjoy watching?", "Describe a match you will never forget.", "Did you play sports as a child?", "Explain cricket to someone who has never seen it.", "Why do people love their teams so much?"] },
    { id: "festivals-and-holidays", icon: "🎆", name: "Festivals and holidays", questions: ["What is your favourite festival?", "Describe how your family celebrates.", "Explain a festival to a foreign friend.", "What food do you eat on special days?", "How were holidays different when you were young?"] },
    { id: "weddings-and-parties", icon: "💒", name: "Weddings and parties", questions: ["Describe the last wedding you attended.", "Give a short toast to a happy couple.", "Do you enjoy big parties?", "Plan a surprise birthday party.", "Leave a party early without being rude."] },
    { id: "dating-and-relationships", icon: "💘", name: "Dating and relationships", questions: ["What makes a relationship last?", "Describe a perfect first date.", "How do you say sorry after an argument?", "Is honesty always the best policy?", "How do you show people that you care?"] },
    { id: "feelings", icon: "😊", name: "Feelings", questions: ["How are you really feeling today?", "What always cheers you up?", "Describe a time you felt proud.", "How do you handle anger?", "Comfort a friend who had a bad day."] },
  ] },
  { quip: "Picture the audience in silly hats.", topics: [
    { id: "public-speaking", icon: "🎤", name: "Public speaking", questions: ["Give a one-minute talk about your hobby.", "Persuade us to exercise daily.", "Describe a person who inspires you.", "Share a lesson from a mistake.", "What would you change about your city?"] },
    { id: "introducing-yourself-on-stage", icon: "🎤", name: "Introducing yourself on stage", questions: ["Introduce yourself to a hundred people.", "Open a talk with a surprising fact.", "Tell the audience why you are here.", "Share one thing people do not know about you.", "Welcome a guest speaker."] },
    { id: "telling-a-story", icon: "📜", name: "Telling a story", questions: ["Tell me about the best day of your life.", "Tell a story that ends with a surprise.", "Describe a time you were very scared.", "Tell a funny story about yourself.", "Tell a story about a stranger's kindness."] },
    { id: "debates", icon: "⚔", name: "Debates", questions: ["Is it better to be rich or famous?", "Should voting be compulsory?", "Are zoos a good thing?", "Is city life better than village life?", "Should homework be banned?"] },
    { id: "persuading-people", icon: "📣", name: "Persuading people", questions: ["Convince me to wake up at five.", "Sell me the pen in your hand.", "Persuade your boss to try a new idea.", "Convince a friend to stop smoking.", "Ask people to support a good cause."] },
    { id: "beating-stage-fright", icon: "😱", name: "Beating stage fright", questions: ["How do you feel before speaking in public?", "Describe a time you had to speak to a crowd.", "What helps you calm your nerves?", "Give a nervous speaker some advice.", "What is the worst that could happen on stage?"] },
    { id: "explaining-ideas-simply", icon: "💡", name: "Explaining ideas simply", questions: ["Explain your work in one minute.", "Explain the internet to someone from 1800.", "Describe how a bicycle works.", "Explain a word that only exists in your language.", "Explain a graph you have seen recently."] },
    { id: "speeches-and-toasts", icon: "🥂", name: "Speeches and toasts", questions: ["Give a farewell speech for a colleague.", "Thank your team after a big win.", "Give a birthday speech for a friend.", "Accept an award.", "Say a few words at a family dinner."] },
    { id: "big-questions", icon: "🤔", name: "Big questions", questions: ["What makes a good life?", "Is it more important to be kind or clever?", "What would you do if you could not fail?", "Does money buy happiness?", "What do you want to be remembered for?"] },
    { id: "opinions-on-the-news", icon: "📰", name: "Opinions on the news", questions: ["Tell me about a news story you followed.", "How do you know if news is true?", "What problem should the world solve first?", "What good news have you heard lately?", "Do we read too much news?"] },
  ] },
];

// Written by hand, ten to a group.
export const CORE_TOPICS: Topic[] = GROUPED.flatMap(({ quip, topics }) =>
  topics.map((topic) => ({ icon: "", ...topic, group: topics[0].id, quip })));

const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

// Built from the collections in packs.ts.
const PACK_TOPICS: Topic[] = PACKS.flatMap((pack) =>
  pack.items.split("|").map((item) => {
    const space = item.indexOf(" ");
    const x = item.slice(space + 1);
    // "a firefighter" is titled "Firefighter", and "you could fly" is titled "If you could fly".
    const plainName = ["jobs", "objects", "countries"].includes(pack.id) ? x.replace(/^(a|an|the) /, "") : x;
    return {
      id: `${pack.id}-${x.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      icon: item.slice(0, space),
      name: pack.id === "what-if" ? `If ${x}` : capital(plainName),
      group: pack.id,
      quip: pack.quip,
      questions: pack.ask.map((q) => q.replaceAll("{x}", x).replaceAll("{X}", capital(x))),
    };
  }));

export const TOPICS: Topic[] = [...CORE_TOPICS, ...PACK_TOPICS];

// The home screen list: the ten headliners first, then each group under its own heading.
export const SECTIONS: { name: string; topics: Topic[] }[] = [
  { name: "Popular", topics: CORE_TOPICS.filter((t) => t.id === t.group) },
  ...GROUPED.map(({ topics }) => ({ name: topics[0].name, topics: CORE_TOPICS.filter((t) => t.group === topics[0].id && t.id !== t.group) })),
  ...PACKS.map((pack) => ({ name: pack.name, topics: PACK_TOPICS.filter((t) => t.group === pack.id) })),
];
