/**
 * Learning studio content: word of the day, short lessons and "things you should know".
 * Written for this app. Political and social topics explain how things work and stay neutral.
 */

export type Category =
  | "Thinking & wisdom"
  | "Psychology"
  | "Economics & money"
  | "Politics & civics"
  | "World affairs"
  | "Society & culture"
  | "History"
  | "Science"
  | "Health"
  | "Technology"
  | "Geography"
  | "Language"
  | "Faith & religion";

export type Question = { q: string; options: string[]; a: number; why?: string };
export type Word = { word: string; pos: string; say: string; meaning: string; example: string; origin: string; synonyms: string[] };
export type Lesson = { category: Category; title: string; body: string[]; takeaway: string; apply: string; quiz: Question[] };
export type Fact = { category: Category; text: string } & Question;

export const WORDS: Word[] = [
  { word: "sagacious", pos: "adjective", say: "suh-GAY-shus", meaning: "Having keen discernment and sound judgement; wise.", example: "Her sagacious advice saved the team from an expensive mistake.", origin: "Latin sagax, 'of keen perception'.", synonyms: ["wise", "shrewd", "astute"] },
  { word: "equanimity", pos: "noun", say: "ek-wuh-NIM-ih-tee", meaning: "Calmness and composure, especially in a difficult situation.", example: "He received the bad news with equanimity and started planning.", origin: "Latin aequus 'even' + animus 'mind'.", synonyms: ["composure", "calm", "poise"] },
  { word: "perspicacious", pos: "adjective", say: "pur-spih-KAY-shus", meaning: "Quick to notice and understand things that are not obvious.", example: "A perspicacious reader spots the gap in the argument.", origin: "Latin perspicax, 'sharp-sighted'.", synonyms: ["perceptive", "insightful", "discerning"] },
  { word: "ubiquitous", pos: "adjective", say: "yoo-BIK-wih-tus", meaning: "Present, appearing or found everywhere.", example: "Smartphones have become ubiquitous in daily life.", origin: "Latin ubique, 'everywhere'.", synonyms: ["omnipresent", "pervasive", "universal"] },
  { word: "pragmatic", pos: "adjective", say: "prag-MAT-ik", meaning: "Dealing with things sensibly and realistically, based on practical results.", example: "We took a pragmatic approach and fixed the biggest problem first.", origin: "Greek pragma, 'deed, act'.", synonyms: ["practical", "realistic", "sensible"] },
  { word: "eloquent", pos: "adjective", say: "EL-uh-kwent", meaning: "Fluent and persuasive in speaking or writing.", example: "She gave an eloquent speech that moved the whole room.", origin: "Latin eloqui, 'to speak out'.", synonyms: ["articulate", "expressive", "persuasive"] },
  { word: "meticulous", pos: "adjective", say: "muh-TIK-yuh-lus", meaning: "Showing great attention to detail; very careful and precise.", example: "His meticulous notes made revision easy.", origin: "Latin meticulosus, originally 'fearful', later 'careful'.", synonyms: ["thorough", "precise", "painstaking"] },
  { word: "resilient", pos: "adjective", say: "rih-ZIL-yent", meaning: "Able to recover quickly from difficulties.", example: "Resilient people treat setbacks as information, not verdicts.", origin: "Latin resilire, 'to leap back'.", synonyms: ["tough", "adaptable", "hardy"] },
  { word: "ephemeral", pos: "adjective", say: "ih-FEM-er-ul", meaning: "Lasting for a very short time.", example: "Social media trends are often ephemeral.", origin: "Greek ephēmeros, 'lasting only a day'.", synonyms: ["fleeting", "transient", "short-lived"] },
  { word: "candour", pos: "noun", say: "KAN-der", meaning: "The quality of being open and honest; frankness.", example: "I appreciated her candour about the risks.", origin: "Latin candor, 'whiteness, purity'.", synonyms: ["honesty", "frankness", "openness"] },
  { word: "discernment", pos: "noun", say: "dih-SURN-ment", meaning: "The ability to judge well, especially between good and bad or true and false.", example: "Choosing friends wisely takes discernment.", origin: "Latin discernere, 'to separate, distinguish'.", synonyms: ["judgement", "insight", "wisdom"] },
  { word: "magnanimous", pos: "adjective", say: "mag-NAN-ih-mus", meaning: "Generous or forgiving, especially towards a rival or someone less powerful.", example: "She was magnanimous in victory and thanked her opponent.", origin: "Latin magnus 'great' + animus 'soul'.", synonyms: ["generous", "big-hearted", "gracious"] },
  { word: "tenacious", pos: "adjective", say: "tuh-NAY-shus", meaning: "Holding firmly to a purpose; persistent and determined.", example: "Tenacious effort turned a rough draft into a published article.", origin: "Latin tenax, 'holding fast'.", synonyms: ["persistent", "determined", "dogged"] },
  { word: "prudent", pos: "adjective", say: "PROO-dent", meaning: "Acting with care and thought for the future.", example: "Keeping an emergency fund is a prudent habit.", origin: "Latin prudens, 'foreseeing'.", synonyms: ["wise", "careful", "sensible"] },
  { word: "cogent", pos: "adjective", say: "KOH-jent", meaning: "Clear, logical and convincing.", example: "He made a cogent case for changing the schedule.", origin: "Latin cogere, 'to compel'.", synonyms: ["convincing", "compelling", "persuasive"] },
  { word: "ambivalent", pos: "adjective", say: "am-BIV-uh-lent", meaning: "Having mixed or contradictory feelings about something.", example: "I'm ambivalent about the job offer: great pay, long commute.", origin: "Latin ambi- 'both' + valere 'be strong'.", synonyms: ["uncertain", "torn", "undecided"] },
  { word: "alacrity", pos: "noun", say: "uh-LAK-rih-tee", meaning: "Brisk and cheerful readiness.", example: "She accepted the challenge with alacrity.", origin: "Latin alacer, 'brisk'.", synonyms: ["eagerness", "willingness", "readiness"] },
  { word: "sanguine", pos: "adjective", say: "SANG-gwin", meaning: "Optimistic, especially in a difficult situation.", example: "Despite the delay, the team stayed sanguine about the launch.", origin: "Latin sanguis, 'blood' (from old ideas about temperament).", synonyms: ["optimistic", "hopeful", "positive"] },
  { word: "laconic", pos: "adjective", say: "luh-KON-ik", meaning: "Using very few words.", example: "His laconic reply was simply: 'Done.'", origin: "Greek Lakōnikos, from Laconia, whose Spartans were famous for short speech.", synonyms: ["brief", "terse", "concise"] },
  { word: "juxtapose", pos: "verb", say: "JUK-stuh-pohz", meaning: "To place two things side by side to compare or contrast them.", example: "The article juxtaposes city life with village life.", origin: "Latin juxta 'next to' + French poser 'to place'.", synonyms: ["contrast", "compare", "set side by side"] },
  { word: "paradigm", pos: "noun", say: "PAIR-uh-dime", meaning: "A typical example, pattern or model; a framework of thinking.", example: "Remote work has shifted the paradigm of office life.", origin: "Greek paradeigma, 'pattern'.", synonyms: ["model", "framework", "pattern"] },
  { word: "integrity", pos: "noun", say: "in-TEG-rih-tee", meaning: "Being honest and having strong moral principles; also, being whole and undivided.", example: "Integrity means doing the right thing when no one is watching.", origin: "Latin integer, 'whole, intact'.", synonyms: ["honesty", "uprightness", "principle"] },
  { word: "lucid", pos: "adjective", say: "LOO-sid", meaning: "Expressed clearly; easy to understand.", example: "Her lucid explanation made the topic simple.", origin: "Latin lucidus, 'bright, clear'.", synonyms: ["clear", "coherent", "understandable"] },
  { word: "mitigate", pos: "verb", say: "MIT-ih-gayt", meaning: "To make something less severe, serious or painful.", example: "Saving monthly helps mitigate the impact of surprise bills.", origin: "Latin mitigare, 'to soften'.", synonyms: ["reduce", "ease", "lessen"] },
  { word: "nuance", pos: "noun", say: "NOO-ahns", meaning: "A subtle difference in meaning, expression or sound.", example: "Good writers pay attention to the nuance of each word.", origin: "French nuance, 'shade of colour'.", synonyms: ["subtlety", "shade", "distinction"] },
  { word: "procrastinate", pos: "verb", say: "proh-KRAS-tih-nayt", meaning: "To delay or postpone action unnecessarily.", example: "When I procrastinate, I commit to just five minutes.", origin: "Latin pro- 'forward' + crastinus 'of tomorrow'.", synonyms: ["delay", "postpone", "put off"] },
  { word: "serendipity", pos: "noun", say: "ser-en-DIP-ih-tee", meaning: "Finding something good by happy chance.", example: "Meeting my mentor at the bus stop was pure serendipity.", origin: "Coined by Horace Walpole in 1754 from a Persian fairy tale, 'The Three Princes of Serendip'.", synonyms: ["chance", "fortune", "happy accident"] },
  { word: "tenet", pos: "noun", say: "TEN-it", meaning: "A principle or belief, especially one of the main principles of a religion or philosophy.", example: "Honesty is a core tenet of the company's culture.", origin: "Latin tenet, 'he holds'.", synonyms: ["principle", "belief", "doctrine"] },
  { word: "verbose", pos: "adjective", say: "ver-BOHS", meaning: "Using more words than needed.", example: "Cut the verbose introduction and get to the point.", origin: "Latin verbum, 'word'.", synonyms: ["wordy", "long-winded", "rambling"] },
  { word: "zealous", pos: "adjective", say: "ZEL-us", meaning: "Having or showing great energy or enthusiasm for a cause or goal.", example: "She was zealous about helping new members feel welcome.", origin: "Greek zēlos, 'zeal'.", synonyms: ["passionate", "fervent", "devoted"] },
  { word: "austere", pos: "adjective", say: "aw-STEER", meaning: "Severe or strict; plain and without luxury.", example: "They lived an austere life to clear their debts faster.", origin: "Greek austēros, 'harsh'.", synonyms: ["strict", "plain", "spartan"] },
  { word: "catalyst", pos: "noun", say: "KAT-uh-list", meaning: "Something that causes or speeds up change; in chemistry, a substance that speeds a reaction without being used up.", example: "A health scare was the catalyst for his new habits.", origin: "Greek katalysis, 'dissolution'.", synonyms: ["trigger", "spark", "stimulus"] },
  { word: "gregarious", pos: "adjective", say: "grih-GAIR-ee-us", meaning: "Fond of company; sociable.", example: "Her gregarious nature made networking easy.", origin: "Latin grex, 'flock'.", synonyms: ["sociable", "outgoing", "friendly"] },
  { word: "innate", pos: "adjective", say: "ih-NAYT", meaning: "Inborn; natural rather than learned.", example: "Curiosity seems innate in children.", origin: "Latin innatus, 'inborn'.", synonyms: ["inborn", "natural", "inherent"] },
  { word: "diligent", pos: "adjective", say: "DIL-ih-jent", meaning: "Showing care and steady effort in one's work or duties.", example: "Diligent saving built her emergency fund in a year.", origin: "Latin diligere, 'to value highly'.", synonyms: ["hard-working", "industrious", "conscientious"] },
  { word: "benevolent", pos: "adjective", say: "buh-NEV-uh-lent", meaning: "Well-meaning and kindly.", example: "A benevolent neighbour helped us move.", origin: "Latin bene 'well' + volens 'wishing'.", synonyms: ["kind", "charitable", "generous"] },
  { word: "obsolete", pos: "adjective", say: "ob-suh-LEET", meaning: "No longer produced or used; out of date.", example: "Fax machines are almost obsolete.", origin: "Latin obsoletus, 'grown old, worn out'.", synonyms: ["outdated", "outmoded", "antiquated"] },
  { word: "fastidious", pos: "adjective", say: "fa-STID-ee-us", meaning: "Very attentive to accuracy and detail; hard to please.", example: "A fastidious editor catches every misplaced comma.", origin: "Latin fastidium, 'loathing'.", synonyms: ["meticulous", "particular", "exacting"] },
  { word: "articulate", pos: "adjective / verb", say: "ar-TIK-yuh-lit (adj.), ar-TIK-yuh-layt (verb)", meaning: "Able to express ideas clearly (adjective); to express an idea clearly (verb).", example: "Writing helps you articulate what you really think.", origin: "Latin articulus, 'small joint'.", synonyms: ["eloquent", "clear", "express"] },
  { word: "empathy", pos: "noun", say: "EM-puh-thee", meaning: "The ability to understand and share the feelings of another person.", example: "Empathy makes feedback easier to hear.", origin: "Greek empatheia, 'passion, feeling in'.", synonyms: ["understanding", "compassion", "fellow feeling"] },
];

export const LESSONS: Lesson[] = [
  {
    category: "Thinking & wisdom", title: "First-principles thinking",
    body: [
      "First-principles thinking means breaking a problem down to the basic truths you are sure of, then reasoning up from there, instead of copying how things are usually done.",
      "Ask: what do I know for certain? What am I only assuming because everyone does it? Then rebuild a solution from the certain parts.",
      "Example: 'I can't afford to study' can become: what does studying actually require? Time, materials, guidance. Which of those can I get cheaply or for free?",
    ],
    takeaway: "Question assumptions; rebuild from what is definitely true.",
    apply: "Take one problem you've labelled 'impossible' and list its basic parts.",
    quiz: [
      { q: "First-principles thinking starts by…", options: ["Copying what experts do", "Breaking a problem into basic truths", "Asking friends for opinions", "Guessing quickly"], a: 1 },
      { q: "Which question best fits first-principles thinking?", options: ["What does everyone else do?", "What is the fastest shortcut?", "What do I know for certain here?", "Who can I blame?"], a: 2 },
    ],
  },
  {
    category: "Psychology", title: "Confirmation bias",
    body: [
      "Confirmation bias is our tendency to notice, believe and remember information that supports what we already think, and to ignore what challenges it.",
      "It affects politics, relationships, money decisions and even how we read news. It feels like being right, which is why it is hard to spot.",
      "A simple defence: before deciding, deliberately look for the strongest argument against your view.",
    ],
    takeaway: "Seek out the best evidence against your opinion before you settle.",
    apply: "Pick one opinion you hold strongly and read a fair argument from the other side today.",
    quiz: [
      { q: "Confirmation bias is the tendency to…", options: ["Forget everything we read", "Favour information that supports our existing beliefs", "Change our minds too often", "Trust only experts"], a: 1 },
      { q: "A good defence against confirmation bias is to…", options: ["Only read sources you agree with", "Avoid all news", "Look for the strongest counter-argument", "Decide faster"], a: 2 },
    ],
  },
  {
    category: "Economics & money", title: "Compound interest and the Rule of 72",
    body: [
      "Compound interest means you earn returns not only on your original money but also on the returns already earned. Over time, growth speeds up.",
      "The Rule of 72 is a quick estimate: divide 72 by the yearly percentage rate to find roughly how many years it takes money to double. At 8% a year, about 9 years.",
      "It works against you too: debt with compound interest, such as credit cards, grows the same way.",
    ],
    takeaway: "Start early and be consistent; avoid high-interest debt.",
    apply: "Use the Rule of 72 on any savings rate or loan rate you have.",
    quiz: [
      { q: "Using the Rule of 72, money growing at 6% a year doubles in about…", options: ["6 years", "12 years", "24 years", "72 years"], a: 1, why: "72 ÷ 6 = 12." },
      { q: "Compound interest means earning returns on…", options: ["Only your original deposit", "Your deposit and past returns", "Only the bank's money", "Nothing after year one"], a: 1 },
    ],
  },
  {
    category: "Politics & civics", title: "Separation of powers",
    body: [
      "Many governments divide power into three branches: the legislature makes laws, the executive carries them out, and the judiciary interprets them and settles disputes.",
      "The idea was made famous by the French thinker Montesquieu in The Spirit of the Laws (1748). The goal is to stop any one person or group from holding unchecked power.",
      "'Checks and balances' describe how each branch can limit the others, for example courts reviewing whether laws are constitutional.",
    ],
    takeaway: "Dividing power is a safeguard against abuse of power.",
    apply: "Find out who the three branches are in your own country right now.",
    quiz: [
      { q: "Which branch interprets laws?", options: ["Legislature", "Executive", "Judiciary", "Electoral commission"], a: 2 },
      { q: "Who popularised the separation of powers in The Spirit of the Laws?", options: ["Karl Marx", "Montesquieu", "Adam Smith", "Plato"], a: 1 },
    ],
  },
  {
    category: "Economics & money", title: "Supply and demand",
    body: [
      "Prices in a market are shaped by supply (how much is available) and demand (how much people want it).",
      "When demand rises and supply stays the same, prices tend to rise. When supply increases faster than demand, prices tend to fall.",
      "This explains everything from food prices after a poor harvest to why rare skills earn higher pay.",
    ],
    takeaway: "Scarce and wanted means valuable: in markets and in careers.",
    apply: "Think of one skill in your field that is in high demand but short supply.",
    quiz: [
      { q: "If demand rises while supply stays the same, prices usually…", options: ["Fall", "Rise", "Stay fixed by law", "Disappear"], a: 1 },
      { q: "A poor harvest reduces the supply of maize. What usually happens to its price?", options: ["It rises", "It falls", "It stays the same", "It becomes free"], a: 0 },
    ],
  },
  {
    category: "Economics & money", title: "Inflation",
    body: [
      "Inflation is the general rise in prices over time, which means each unit of money buys less.",
      "It is often measured with a consumer price index (CPI), which tracks the cost of a typical basket of goods and services. Many central banks aim for low, stable inflation, often around 2% a year.",
      "Central banks commonly raise interest rates to cool high inflation, which makes borrowing more expensive and slows spending.",
    ],
    takeaway: "Money that sits still loses buying power when inflation is high.",
    apply: "Compare what a common item cost you a year ago with today.",
    quiz: [
      { q: "Inflation means…", options: ["Prices generally rising over time", "Prices always falling", "Wages doubling", "Taxes being removed"], a: 0 },
      { q: "To fight high inflation, central banks often…", options: ["Lower interest rates to zero", "Raise interest rates", "Print more money", "Close banks"], a: 1 },
    ],
  },
  {
    category: "Science", title: "The scientific method",
    body: [
      "The scientific method is a way of learning about the world: observe, ask a question, form a hypothesis (a testable explanation), test it with experiments or data, then draw conclusions.",
      "A good hypothesis can be proven wrong. Results are trusted more when other people can repeat the test and get the same outcome.",
      "You can use it in daily life: 'I sleep better without my phone' is a hypothesis you can test for a week.",
    ],
    takeaway: "Test ideas against evidence; be willing to be wrong.",
    apply: "Run a one-week experiment on one of your habits.",
    quiz: [
      { q: "A hypothesis is…", options: ["A proven law", "A testable explanation", "A random guess that can't be checked", "An opinion poll"], a: 1 },
      { q: "Results are more trustworthy when…", options: ["Only one person sees them", "Others can repeat the test and get the same result", "They match what we hoped", "They are published online"], a: 1 },
    ],
  },
  {
    category: "Health", title: "How vaccines work",
    body: [
      "A vaccine trains the immune system to recognise a germ without causing the disease. It may contain a weakened or inactivated germ, a piece of it, or instructions for making a harmless piece.",
      "The body responds by making antibodies and memory cells. If the real germ appears later, the immune system can respond faster and stronger.",
      "When enough people are immune, spread slows and those who can't be vaccinated are better protected. This is called herd or community immunity.",
    ],
    takeaway: "Vaccines prepare the immune system in advance.",
    apply: "Check that your own routine vaccinations are up to date with a clinician.",
    quiz: [
      { q: "Vaccines mainly work by…", options: ["Killing all bacteria in the body", "Training the immune system to recognise a germ", "Replacing blood cells", "Acting as painkillers"], a: 1 },
      { q: "'Herd immunity' happens when…", options: ["Only animals are vaccinated", "Enough people are immune that spread slows", "Nobody gets vaccinated", "Everyone falls ill at once"], a: 1 },
    ],
  },
  {
    category: "Economics & money", title: "Opportunity cost",
    body: [
      "Opportunity cost is the value of the next-best thing you give up when you make a choice.",
      "An hour scrolling is an hour not spent reading, resting or with family. Money spent on one thing can't be saved or spent elsewhere.",
      "Thinking in opportunity costs makes choices clearer: the question is not only 'is this good?' but 'is this the best use of this time or money?'",
    ],
    takeaway: "Every yes is a no to something else.",
    apply: "Before your next purchase, name what else that money could do.",
    quiz: [
      { q: "Opportunity cost is…", options: ["The price on the tag", "The value of the next-best option you give up", "A tax on choices", "The cost of borrowing"], a: 1 },
      { q: "Choosing to watch TV instead of studying: the opportunity cost is…", options: ["The TV licence", "The study time given up", "Nothing", "The electricity bill only"], a: 1 },
    ],
  },
  {
    category: "Thinking & wisdom", title: "Common logical fallacies",
    body: [
      "A logical fallacy is a flaw in reasoning that makes an argument look stronger than it is.",
      "Ad hominem attacks the person instead of their argument. A straw man misrepresents someone's view to make it easier to attack. A false dilemma pretends there are only two options when there are more.",
      "Spotting fallacies helps you think clearly in debates, the news and online.",
    ],
    takeaway: "Answer the argument, not the person, and look for more than two options.",
    apply: "Notice one fallacy in a conversation or post today.",
    quiz: [
      { q: "'You can't trust her budget plan, she's always late' is an example of…", options: ["Straw man", "Ad hominem", "False dilemma", "Sound reasoning"], a: 1 },
      { q: "'Either you support every part of this plan or you hate progress' is a…", options: ["False dilemma", "Ad hominem", "Valid conclusion", "Scientific fact"], a: 0 },
    ],
  },
  {
    category: "Science", title: "Weather versus climate",
    body: [
      "Weather is what the atmosphere is doing over hours or days: rain today, a heatwave this week.",
      "Climate is the average pattern of weather in a place over a long period, typically 30 years or more.",
      "So one cold day doesn't disprove a warming climate, and one hot day doesn't prove it. Long-term trends are what matter.",
    ],
    takeaway: "Weather is your mood; climate is your personality.",
    apply: "Look up how your city's average temperature has changed over decades.",
    quiz: [
      { q: "Climate is usually measured over…", options: ["One day", "One week", "About 30 years or more", "One season"], a: 2 },
      { q: "A thunderstorm tomorrow is an example of…", options: ["Climate", "Weather", "Geology", "Astronomy"], a: 1 },
    ],
  },
  {
    category: "Politics & civics", title: "Forms of government and democracy",
    body: [
      "In a direct democracy, citizens vote on laws themselves. In a representative democracy, citizens elect people to make laws for them.",
      "In a presidential system the president is usually both head of state and head of government, elected separately from the legislature. In a parliamentary system the government comes from the parliament and is led by a prime minister.",
      "Other systems include constitutional monarchies, where a monarch is head of state with limited powers, and authoritarian systems, where power is concentrated and elections are limited or absent.",
    ],
    takeaway: "Knowing how your system works helps you take part in it.",
    apply: "Find out whether your country is presidential, parliamentary or mixed.",
    quiz: [
      { q: "In a representative democracy, citizens…", options: ["Vote on every law directly", "Elect people to make laws for them", "Have no vote", "Appoint judges only"], a: 1 },
      { q: "A prime minister usually leads the government in a…", options: ["Parliamentary system", "Absolute monarchy only", "Direct democracy", "City council"], a: 0 },
    ],
  },
  {
    category: "World affairs", title: "The United Nations",
    body: [
      "The United Nations (UN) was founded in 1945 after the Second World War to maintain international peace and promote cooperation. It has 193 member states.",
      "The Security Council has five permanent members with veto power: China, France, Russia, the United Kingdom and the United States, plus ten elected members.",
      "UN agencies include WHO (health), UNICEF (children), UNESCO (education and culture) and the World Food Programme.",
    ],
    takeaway: "The UN is where most countries meet to cooperate, though its power depends on members.",
    apply: "Read one current UN news story and note which agency is involved.",
    quiz: [
      { q: "In what year was the United Nations founded?", options: ["1919", "1945", "1960", "1989"], a: 1 },
      { q: "How many permanent members does the UN Security Council have?", options: ["3", "5", "10", "15"], a: 1 },
    ],
  },
  {
    category: "Society & culture", title: "Human rights",
    body: [
      "Human rights are rights every person has simply because they are human, such as the right to life, freedom from torture, freedom of thought and religion, and equality before the law.",
      "The Universal Declaration of Human Rights was adopted by the UN General Assembly on 10 December 1948. That date is now marked as Human Rights Day.",
      "Countries interpret and protect these rights differently, which is why human rights are debated in politics worldwide.",
    ],
    takeaway: "Every person carries inherent dignity.",
    apply: "Read the first five articles of the Universal Declaration of Human Rights.",
    quiz: [
      { q: "The Universal Declaration of Human Rights was adopted in…", options: ["1776", "1948", "1963", "2000"], a: 1 },
      { q: "Human Rights Day is marked on…", options: ["1 January", "8 March", "10 December", "25 December"], a: 2 },
    ],
  },
  {
    category: "Psychology", title: "Emotional intelligence",
    body: [
      "Emotional intelligence (EI) is the ability to recognise, understand and manage your own emotions and to recognise and influence the emotions of others.",
      "The term was developed by psychologists Peter Salovey and John Mayer in 1990 and popularised by Daniel Goleman's 1995 book.",
      "Commonly described parts: self-awareness, self-regulation, motivation, empathy and social skills. These can be practised and improved.",
    ],
    takeaway: "Name your emotion before you act on it.",
    apply: "Today, pause once and name exactly what you feel before responding.",
    quiz: [
      { q: "Which is a commonly described part of emotional intelligence?", options: ["Memorisation", "Self-awareness", "Speed reading", "Mental arithmetic"], a: 1 },
      { q: "Who popularised emotional intelligence with a 1995 book?", options: ["Daniel Goleman", "Sigmund Freud", "Albert Einstein", "Adam Smith"], a: 0 },
    ],
  },
  {
    category: "Health", title: "Sleep and the brain",
    body: [
      "Health bodies such as the CDC recommend that adults get at least 7 hours of sleep a night.",
      "During sleep, the brain consolidates memories and clears waste products. Too little sleep affects attention, mood, decision-making and long-term health.",
      "Helpful habits: a regular bedtime, less screen light before bed, a cool dark room, and less caffeine late in the day.",
    ],
    takeaway: "Sleep is part of learning, not a break from it.",
    apply: "Set a consistent bedtime alarm for this week.",
    quiz: [
      { q: "Most adults are advised to sleep at least…", options: ["4 hours", "5 hours", "7 hours", "10 hours"], a: 2 },
      { q: "Which helps sleep quality?", options: ["Caffeine late at night", "A regular bedtime", "Bright screens in bed", "Irregular hours"], a: 1 },
    ],
  },
  {
    category: "Technology", title: "How the internet works",
    body: [
      "The internet is a global network of networks. Data travels in small pieces called packets, which take different routes and are reassembled at their destination.",
      "Each device has an IP address. The Domain Name System (DNS) works like a phone book, turning names like example.com into IP addresses.",
      "The World Wide Web is one service that runs on the internet. It was invented by Tim Berners-Lee at CERN in 1989.",
    ],
    takeaway: "The web is built on the internet, not the same thing.",
    apply: "Notice the 'https' and padlock next time you enter sensitive details online.",
    quiz: [
      { q: "What does DNS do?", options: ["Stores your photos", "Translates domain names into IP addresses", "Speeds up your battery", "Blocks all ads"], a: 1 },
      { q: "Who invented the World Wide Web?", options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Alan Turing"], a: 1 },
    ],
  },
  {
    category: "Technology", title: "Artificial intelligence basics",
    body: [
      "Artificial intelligence (AI) is software that performs tasks that normally need human intelligence, such as recognising speech, translating or answering questions.",
      "Machine learning is a type of AI where systems learn patterns from large amounts of data instead of following hand-written rules. Large language models learn from huge amounts of text.",
      "AI can be very helpful but can also be confidently wrong, so check important facts with reliable sources.",
    ],
    takeaway: "Use AI as an assistant, and verify what matters.",
    apply: "Ask your companion to explain a topic, then check one claim in another source.",
    quiz: [
      { q: "Machine learning systems mostly learn from…", options: ["Patterns in data", "Magic", "Hand-written rules only", "Electricity alone"], a: 0 },
      { q: "A wise way to use AI is to…", options: ["Trust everything it says", "Verify important facts with reliable sources", "Never use it", "Use it only at night"], a: 1 },
    ],
  },
  {
    category: "History", title: "The Industrial Revolution",
    body: [
      "The Industrial Revolution began in Britain in the second half of the 18th century and spread to Europe, North America and beyond.",
      "Machines, steam power and factories transformed how goods were made. Cities grew rapidly, and railways changed travel and trade.",
      "It raised production and, over time, living standards, but it also brought harsh working conditions, child labour and pollution, which led to labour movements and reforms.",
    ],
    takeaway: "Technology changes society, for good and ill, and people shape the result.",
    apply: "Consider how today's technology changes your own work.",
    quiz: [
      { q: "Where did the Industrial Revolution begin?", options: ["Britain", "China", "Brazil", "Egypt"], a: 0 },
      { q: "Which power source was central to the early Industrial Revolution?", options: ["Solar", "Steam", "Nuclear", "Wind turbines"], a: 1 },
    ],
  },
  {
    category: "History", title: "African independence",
    body: [
      "At the Berlin Conference of 1884–85, European powers set rules for claiming African territory, accelerating the colonisation of most of the continent.",
      "After the Second World War, independence movements grew. Ghana became the first sub-Saharan African country to gain independence from colonial rule, on 6 March 1957. In 1960, often called the Year of Africa, 17 African countries became independent, including Nigeria on 1 October.",
      "The Organisation of African Unity was founded in 1963 and replaced by the African Union in 2002.",
    ],
    takeaway: "Modern African nations are young and shaped by both colonial history and the struggle for self-rule.",
    apply: "Learn the independence story of one African country you know little about.",
    quiz: [
      { q: "Which was the first sub-Saharan African country to gain independence from colonial rule, in 1957?", options: ["Nigeria", "Kenya", "Ghana", "South Africa"], a: 2 },
      { q: "On what date did Nigeria gain independence?", options: ["1 October 1960", "6 March 1957", "27 April 1994", "12 December 1963"], a: 0 },
    ],
  },
  {
    category: "Society & culture", title: "Media literacy",
    body: [
      "Media literacy is the ability to access, analyse and evaluate information, so you can tell reliable reporting from rumours, adverts or propaganda.",
      "Useful checks: Who made this, and why? What is the evidence? What do other trusted sources say? Is it trying to make me angry or scared quickly?",
      "Fact-checkers use 'lateral reading': leaving the page to see what others say about the source before trusting it.",
    ],
    takeaway: "Pause before you share.",
    apply: "Check the source of the next striking claim you see before sharing it.",
    quiz: [
      { q: "'Lateral reading' means…", options: ["Reading sideways", "Checking what other sources say about a source", "Reading only headlines", "Reading very fast"], a: 1 },
      { q: "A warning sign of misleading content is…", options: ["Clear sources", "Designed to make you angry instantly", "Multiple trusted outlets agree", "Named authors"], a: 1 },
    ],
  },
  {
    category: "Politics & civics", title: "The left–right political spectrum",
    body: [
      "The terms 'left' and 'right' come from the French Revolution: in 1789, supporters of the king sat on the right of the assembly and supporters of change on the left.",
      "Broadly, the left tends to emphasise equality, social change and a larger role for government in the economy; the right tends to emphasise tradition, individual responsibility, free markets and order. Meanings vary greatly between countries.",
      "Many people hold a mix of views, and many issues don't fit neatly on one line. Understanding each side's best arguments makes you a fairer thinker.",
    ],
    takeaway: "Labels simplify; listen to the actual arguments.",
    apply: "Explain one policy issue from both sides in two sentences each.",
    quiz: [
      { q: "The terms 'left' and 'right' in politics come from…", options: ["The American Civil War", "Seating in the French Revolution assembly", "Ancient Rome", "The Cold War"], a: 1 },
      { q: "Which statement is most accurate?", options: ["Left and right mean the same in every country", "Many people hold a mix of views", "Only two positions exist", "The spectrum was invented in 2000"], a: 1 },
    ],
  },
  {
    category: "Thinking & wisdom", title: "Stoicism and the dichotomy of control",
    body: [
      "Stoicism is an ancient Greek and Roman philosophy taught by thinkers such as Epictetus, Seneca and Marcus Aurelius.",
      "Its central idea is the dichotomy of control: some things are up to us (our judgements, choices and actions) and some are not (other people, outcomes, the weather).",
      "Peace comes from focusing effort on what is up to us and accepting the rest with calm.",
    ],
    takeaway: "Control the controllable; release the rest.",
    apply: "Write two lists for a current worry: what you control, what you don't.",
    quiz: [
      { q: "Which of these is a Stoic philosopher?", options: ["Epictetus", "Isaac Newton", "Karl Marx", "Shakespeare"], a: 0 },
      { q: "According to the dichotomy of control, which is up to us?", options: ["The weather", "Other people's opinions", "Our own choices", "The economy"], a: 2 },
    ],
  },
  {
    category: "Psychology", title: "How habits form",
    body: [
      "Habit research describes a loop: a cue (trigger), a routine (the behaviour) and a reward. Repeated often in the same context, behaviours become automatic.",
      "To build a habit, make the cue obvious, the routine small and the reward satisfying. To break one, remove the cue or make the routine harder.",
      "Linking a new habit to an existing one ('after I pour my morning tea, I read one chapter') is called habit stacking.",
    ],
    takeaway: "Small, repeated actions in the same context become who you are.",
    apply: "Stack one new habit onto something you already do every day.",
    quiz: [
      { q: "The habit loop is usually described as…", options: ["Cue, routine, reward", "Plan, delay, regret", "Think, wait, forget", "Start, stop, start"], a: 0 },
      { q: "'After I brush my teeth, I'll stretch for 2 minutes' is an example of…", options: ["Procrastination", "Habit stacking", "Multitasking", "Burnout"], a: 1 },
    ],
  },
];

export const FACTS: Fact[] = [
  { category: "Science", text: "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.", q: "About how long does sunlight take to reach Earth?", options: ["8 seconds", "8 minutes", "8 hours", "8 days"], a: 1 },
  { category: "Science", text: "DNA stands for deoxyribonucleic acid. It carries the genetic instructions for living things.", q: "What does DNA stand for?", options: ["Deoxyribonucleic acid", "Dynamic nuclear atom", "Digital neuron array", "Double nitrogen acid"], a: 0 },
  { category: "Science", text: "At sea level, pure water boils at 100°C (212°F). At higher altitude it boils at a lower temperature.", q: "At sea level, water boils at…", options: ["50°C", "90°C", "100°C", "150°C"], a: 2 },
  { category: "Science", text: "Earth's atmosphere is about 78% nitrogen and 21% oxygen.", q: "Which gas makes up most of Earth's atmosphere?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], a: 2 },
  { category: "Science", text: "Light travels at about 300,000 kilometres per second in a vacuum.", q: "Roughly how fast does light travel?", options: ["300 km/s", "3,000 km/s", "300,000 km/s", "3 million km/s"], a: 2 },
  { category: "Science", text: "Mitochondria produce most of a cell's chemical energy, in the form of ATP.", q: "Which part of the cell produces most of its energy?", options: ["Nucleus", "Mitochondria", "Cell wall", "Ribosome"], a: 1 },
  { category: "Health", text: "An adult human skeleton usually has 206 bones. Babies are born with more, which fuse as they grow.", q: "How many bones does an adult human usually have?", options: ["106", "206", "306", "406"], a: 1 },
  { category: "Health", text: "The World Health Organization recommends adults do at least 150 minutes of moderate aerobic activity a week.", q: "WHO recommends adults do at least how much moderate activity per week?", options: ["30 minutes", "60 minutes", "150 minutes", "500 minutes"], a: 2 },
  { category: "Health", text: "Antibiotics treat bacterial infections. They do not work against viruses such as colds and flu.", q: "Antibiotics are effective against…", options: ["Viruses", "Bacteria", "All illnesses", "Allergies"], a: 1 },
  { category: "Geography", text: "The Pacific is the largest and deepest of Earth's oceans.", q: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
  { category: "Geography", text: "Russia is the largest country in the world by area.", q: "Which is the largest country by area?", options: ["Canada", "China", "Russia", "USA"], a: 2 },
  { category: "Geography", text: "According to UN estimates, India overtook China as the world's most populous country in 2023.", q: "Which country is now the most populous, by UN estimates?", options: ["China", "India", "USA", "Nigeria"], a: 1 },
  { category: "Geography", text: "Africa has 54 countries recognised by the United Nations.", q: "How many UN-recognised countries are in Africa?", options: ["34", "44", "54", "64"], a: 2 },
  { category: "Geography", text: "The Sahara is the largest hot desert in the world.", q: "What is the world's largest hot desert?", options: ["Kalahari", "Sahara", "Gobi", "Arabian"], a: 1 },
  { category: "Geography", text: "Nigeria is Africa's most populous country.", q: "Which is Africa's most populous country?", options: ["Egypt", "Ethiopia", "Nigeria", "South Africa"], a: 2 },
  { category: "History", text: "The Magna Carta was sealed in England in 1215, limiting the king's power and influencing later ideas of law and rights.", q: "In what year was the Magna Carta sealed?", options: ["1066", "1215", "1492", "1776"], a: 1 },
  { category: "History", text: "Johannes Gutenberg developed a movable-type printing press in Europe around 1440–1450, making books far cheaper and spreading literacy.", q: "Who developed Europe's movable-type printing press?", options: ["Gutenberg", "Galileo", "Columbus", "Luther"], a: 0 },
  { category: "History", text: "The Second World War ended in 1945.", q: "In what year did the Second World War end?", options: ["1918", "1939", "1945", "1950"], a: 2 },
  { category: "History", text: "The Berlin Wall fell on 9 November 1989, a key moment in the end of the Cold War.", q: "In what year did the Berlin Wall fall?", options: ["1961", "1979", "1989", "1999"], a: 2 },
  { category: "History", text: "Nelson Mandela became South Africa's first democratically elected president in 1994, after apartheid ended.", q: "In what year did Nelson Mandela become president of South Africa?", options: ["1964", "1990", "1994", "2004"], a: 2 },
  { category: "Politics & civics", text: "A bicameral legislature has two chambers, such as a senate and a house of representatives.", q: "A 'bicameral' legislature has…", options: ["One chamber", "Two chambers", "Three chambers", "No chambers"], a: 1 },
  { category: "Politics & civics", text: "A referendum is a direct vote by the people on a specific question or proposal.", q: "A referendum is…", options: ["A vote by citizens on a specific question", "A court ruling", "A tax", "A cabinet meeting"], a: 0 },
  { category: "Politics & civics", text: "The head of state represents a country symbolically; the head of government runs the government. In some countries, one person holds both roles.", q: "Which statement is true?", options: ["Head of state and head of government are always different people", "In some countries one person is both head of state and head of government", "Only monarchies have a head of state", "Heads of government are always monarchs"], a: 1 },
  { category: "Politics & civics", text: "A constitution is the supreme set of rules that defines how a country is governed and the rights of its people.", q: "What is a constitution?", options: ["A daily newspaper", "The supreme set of rules for governing a country", "A political party", "A type of tax"], a: 1 },
  { category: "World affairs", text: "The G7 is a group of seven major advanced economies: Canada, France, Germany, Italy, Japan, the United Kingdom and the United States.", q: "Which country is a member of the G7?", options: ["China", "Brazil", "Japan", "India"], a: 2 },
  { category: "World affairs", text: "The Economic Community of West African States (ECOWAS) was founded in 1975 by the Treaty of Lagos.", q: "ECOWAS was founded by the Treaty of…", options: ["Accra", "Lagos", "Paris", "Addis Ababa"], a: 1 },
  { category: "World affairs", text: "The African Union, headquartered in Addis Ababa, Ethiopia, was established in 2002, succeeding the Organisation of African Unity (1963).", q: "Where is the African Union headquartered?", options: ["Lagos", "Nairobi", "Addis Ababa", "Cairo"], a: 2 },
  { category: "World affairs", text: "NATO, a military alliance between North American and European countries, was founded in 1949.", q: "In what year was NATO founded?", options: ["1919", "1949", "1979", "1999"], a: 1 },
  { category: "World affairs", text: "In 2015, UN member states adopted 17 Sustainable Development Goals (SDGs) to address poverty, inequality, climate and more by 2030.", q: "How many Sustainable Development Goals did the UN adopt?", options: ["7", "10", "17", "27"], a: 2 },
  { category: "Society & culture", text: "The world's population passed 8 billion in November 2022, according to the United Nations.", q: "World population passed 8 billion in…", options: ["2000", "2011", "2022", "2030"], a: 2 },
  { category: "Society & culture", text: "Chinua Achebe's novel Things Fall Apart (1958) is one of the most widely read African novels in the world.", q: "Who wrote Things Fall Apart?", options: ["Wole Soyinka", "Chinua Achebe", "Ngũgĩ wa Thiong'o", "Chimamanda Ngozi Adichie"], a: 1 },
  { category: "Society & culture", text: "Wole Soyinka became the first African to win the Nobel Prize in Literature, in 1986.", q: "Who was the first African to win the Nobel Prize in Literature?", options: ["Chinua Achebe", "Wole Soyinka", "Naguib Mahfouz", "Nadine Gordimer"], a: 1 },
  { category: "Society & culture", text: "The Mona Lisa was painted by Leonardo da Vinci and hangs in the Louvre in Paris.", q: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Picasso", "Van Gogh"], a: 1 },
  { category: "Economics & money", text: "Gross domestic product (GDP) is the total market value of all final goods and services produced in a country over a period.", q: "GDP measures…", options: ["A country's population", "The total value of goods and services produced", "Government debt only", "The number of banks"], a: 1 },
  { category: "Economics & money", text: "A common rule of thumb defines a recession as two consecutive quarters of falling GDP.", q: "A common rule of thumb for a recession is…", options: ["One bad month", "Two consecutive quarters of falling GDP", "Any rise in prices", "A new currency"], a: 1 },
  { category: "Economics & money", text: "Diversification, spreading money across different investments, reduces the risk that one bad outcome ruins everything.", q: "Diversification mainly helps to…", options: ["Guarantee profit", "Reduce risk", "Avoid taxes", "Increase debt"], a: 1 },
  { category: "Economics & money", text: "An emergency fund of about 3 to 6 months of essential expenses is a widely recommended financial safety net.", q: "A commonly recommended emergency fund covers about…", options: ["1 week", "3–6 months of expenses", "10 years of income", "Nothing"], a: 1 },
  { category: "Technology", text: "One byte is made up of 8 bits.", q: "How many bits are in a byte?", options: ["2", "4", "8", "16"], a: 2 },
  { category: "Technology", text: "Phishing is a scam where attackers pretend to be a trusted organisation to trick people into revealing passwords or payment details.", q: "Phishing is…", options: ["A fishing sport", "A scam that tricks people into giving away private details", "A type of computer chip", "A password manager"], a: 1 },
  { category: "Technology", text: "HTTP stands for HyperText Transfer Protocol; the S in HTTPS means the connection is encrypted (secure).", q: "What does the 'S' in HTTPS indicate?", options: ["Speed", "Secure (encrypted)", "Social", "Server"], a: 1 },
  { category: "Language", text: "'Affect' is usually a verb (to influence); 'effect' is usually a noun (a result).", q: "Which is correct?", options: ["The weather effected my mood", "The weather affected my mood", "The weather affect my mood", "The weather effects my mood yesterday"], a: 1 },
  { category: "Language", text: "'Fewer' is used with things you can count; 'less' with things you can't: fewer mistakes, less time.", q: "Which is correct?", options: ["Less mistakes", "Fewer mistakes", "Lesser mistakes", "Fewest time"], a: 1 },
  { category: "Language", text: "English has borrowed words from many languages: 'safari' from Swahili, 'algebra' from Arabic and 'ballet' from French.", q: "The word 'safari' comes from…", options: ["Swahili", "Latin", "Greek", "Hindi"], a: 0 },
  { category: "Thinking & wisdom", text: "The Pareto principle (80/20 rule) observes that roughly 80% of results often come from 20% of causes. It's a rule of thumb, not a law.", q: "The Pareto principle is also called…", options: ["The 50/50 rule", "The 80/20 rule", "The 10/90 rule", "The 1% rule"], a: 1 },
  { category: "Faith & religion", text: "The Protestant Bible has 66 books: 39 in the Old Testament and 27 in the New Testament.", q: "How many books are in the Protestant Bible?", options: ["27", "39", "66", "73"], a: 2 },
  { category: "Faith & religion", text: "Judaism, Christianity and Islam are called the Abrahamic religions because they trace their roots to Abraham.", q: "Which of these is an Abrahamic religion?", options: ["Buddhism", "Hinduism", "Christianity", "Shinto"], a: 2 },
  { category: "Faith & religion", text: "Christianity is the world's largest religion by number of followers, followed by Islam.", q: "Which is the world's largest religion by followers?", options: ["Islam", "Hinduism", "Christianity", "Buddhism"], a: 2 },
];

export const CATEGORIES = Array.from(new Set([...LESSONS.map((l) => l.category), ...FACTS.map((f) => f.category)])) as Category[];

function dayIndex(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

export function wordFor(day: string) {
  return WORDS[dayIndex(day) % WORDS.length];
}

export function lessonFor(day: string) {
  return LESSONS[dayIndex(day) % LESSONS.length];
}

/** Three "things you should know" from different categories each day. */
export function factsFor(day: string, n = 3) {
  const start = (dayIndex(day) * n) % FACTS.length;
  return Array.from({ length: n }, (_, i) => FACTS[(start + i * 7) % FACTS.length]);
}

/** Words already shown up to and including today (most recent first), for vocabulary review. */
export function wordsSoFar(day: string, count = 14) {
  const i = dayIndex(day);
  return Array.from({ length: Math.min(count, WORDS.length) }, (_, k) => WORDS[(((i - k) % WORDS.length) + WORDS.length) % WORDS.length]);
}

export type QuizItem = Question & { kind: "vocabulary" | "knowledge"; category: string };

/** Every quiz question in the library. Vocabulary questions are built from the words list. */
export function allQuestions(): QuizItem[] {
  const vocab: QuizItem[] = WORDS.flatMap((w, i) => {
    const others = [1, 7, 13].map((k) => WORDS[(i + k) % WORDS.length]);
    const opts = [w, ...others];
    const order = [(i % 4), ((i + 1) % 4), ((i + 2) % 4), ((i + 3) % 4)];
    const shuffled = order.map((o) => opts[o]);
    const a = shuffled.indexOf(w);
    return [
      { kind: "vocabulary", category: "Vocabulary", q: `What does "${w.word}" mean?`, options: shuffled.map((x) => x.meaning), a, why: `${w.word}: ${w.meaning} Example: ${w.example}` },
      { kind: "vocabulary", category: "Vocabulary", q: `Which word means: "${w.meaning}"`, options: shuffled.map((x) => x.word), a, why: `Example: ${w.example}` },
    ];
  });
  const lessonQs: QuizItem[] = LESSONS.flatMap((l) => l.quiz.map((x) => ({ ...x, kind: "knowledge" as const, category: l.category, why: x.why ?? `From the lesson "${l.title}": ${l.takeaway}` })));
  const factQs: QuizItem[] = FACTS.map((f) => ({ q: f.q, options: f.options, a: f.a, why: f.text, kind: "knowledge" as const, category: f.category }));
  return [...vocab, ...lessonQs, ...factQs];
}
