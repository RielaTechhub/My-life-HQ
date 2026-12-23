/**
 * Learning studio content: word of the day, short lessons and "things you should know".
 * Written for this app. Political and social topics explain how things work and stay neutral.
 */

import { personalIndex } from "./daily";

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
  { word: "assiduous", pos: "adjective", say: "uh-SID-yoo-us", meaning: "Showing great care, attention and steady effort.", example: "Her assiduous practice turned a weak skill into a strength.", origin: "Latin assiduus, 'constantly present'.", synonyms: ["diligent", "industrious", "persistent"] },
  { word: "benevolence", pos: "noun", say: "buh-NEV-uh-lunss", meaning: "The quality of being well-meaning and kind.", example: "The old teacher was remembered for her benevolence.", origin: "Latin bene 'well' + volens 'wishing'.", synonyms: ["kindness", "goodwill", "generosity"] },
  { word: "circumspect", pos: "adjective", say: "SUR-kum-spekt", meaning: "Careful to consider all possible risks before acting.", example: "Be circumspect before signing any contract.", origin: "Latin circumspicere, 'to look around'.", synonyms: ["cautious", "wary", "prudent"] },
  { word: "conscientious", pos: "adjective", say: "kon-shee-EN-shus", meaning: "Wishing to do what is right, and doing work carefully and thoroughly.", example: "A conscientious student checks every answer twice.", origin: "Latin conscientia, 'knowledge within oneself'.", synonyms: ["careful", "thorough", "dutiful"] },
  { word: "deference", pos: "noun", say: "DEF-er-unss", meaning: "Polite respect for someone's opinion or wishes.", example: "Out of deference to her grandmother, she spoke softly.", origin: "French déférence, from Latin deferre 'to carry down'.", synonyms: ["respect", "regard", "courtesy"] },
  { word: "eclectic", pos: "adjective", say: "ih-KLEK-tik", meaning: "Drawing ideas or taste from a wide range of sources.", example: "He has an eclectic reading list, from history to poetry.", origin: "Greek eklektikos, 'selective'.", synonyms: ["varied", "diverse", "wide-ranging"] },
  { word: "edify", pos: "verb", say: "ED-ih-fy", meaning: "To instruct or improve someone morally or intellectually.", example: "Choose books that edify you, not just entertain you.", origin: "Latin aedificare, 'to build'.", synonyms: ["enlighten", "uplift", "instruct"] },
  { word: "efficacious", pos: "adjective", say: "ef-ih-KAY-shus", meaning: "Successful in producing the intended result; effective.", example: "Short daily practice is more efficacious than one long cram.", origin: "Latin efficax, 'powerful'.", synonyms: ["effective", "productive", "potent"] },
  { word: "empirical", pos: "adjective", say: "em-PIR-ih-kul", meaning: "Based on observation or experience rather than theory alone.", example: "The claim needs empirical evidence before we believe it.", origin: "Greek empeirikos, 'experienced'.", synonyms: ["observed", "factual", "experimental"] },
  { word: "enigmatic", pos: "adjective", say: "en-ig-MAT-ik", meaning: "Difficult to understand; mysterious.", example: "He gave an enigmatic smile and said nothing.", origin: "Greek ainigma, 'riddle'.", synonyms: ["mysterious", "puzzling", "cryptic"] },
  { word: "fortitude", pos: "noun", say: "FOR-tih-tyood", meaning: "Courage in pain or difficulty.", example: "She faced the long recovery with quiet fortitude.", origin: "Latin fortis, 'strong'.", synonyms: ["courage", "endurance", "grit"] },
  { word: "frugal", pos: "adjective", say: "FROO-gul", meaning: "Careful and economical with money or resources.", example: "A frugal month helped him build his emergency fund.", origin: "Latin frugalis, 'thrifty'.", synonyms: ["thrifty", "economical", "sparing"] },
  { word: "gratitude", pos: "noun", say: "GRAT-ih-tyood", meaning: "The feeling of being thankful and wanting to show it.", example: "She ended each day by writing three things she felt gratitude for.", origin: "Latin gratus, 'pleasing, thankful'.", synonyms: ["thankfulness", "appreciation", "recognition"] },
  { word: "hubris", pos: "noun", say: "HYOO-bris", meaning: "Excessive pride or self-confidence.", example: "His hubris made him ignore good advice.", origin: "Greek hybris, 'arrogance'.", synonyms: ["arrogance", "conceit", "overconfidence"] },
  { word: "impeccable", pos: "adjective", say: "im-PEK-uh-bul", meaning: "Without fault or error; perfect.", example: "Her timekeeping is impeccable.", origin: "Latin in- 'not' + peccare 'to sin'.", synonyms: ["flawless", "faultless", "perfect"] },
  { word: "incisive", pos: "adjective", say: "in-SY-siv", meaning: "Clear, sharp and direct in thinking or expression.", example: "His incisive question got to the heart of the problem.", origin: "Latin incidere, 'to cut into'.", synonyms: ["sharp", "penetrating", "astute"] },
  { word: "indefatigable", pos: "adjective", say: "in-dih-FAT-ih-guh-bul", meaning: "Persisting tirelessly.", example: "The indefatigable volunteers worked through the night.", origin: "Latin in- 'not' + defatigare 'to wear out'.", synonyms: ["tireless", "untiring", "relentless"] },
  { word: "judicious", pos: "adjective", say: "joo-DISH-us", meaning: "Having or showing good judgement.", example: "A judicious use of time leaves room for rest.", origin: "Latin judicium, 'judgement'.", synonyms: ["wise", "sensible", "shrewd"] },
  { word: "kindred", pos: "adjective", say: "KIN-drid", meaning: "Similar in kind; related.", example: "They met in class and found they were kindred spirits.", origin: "Old English cynn, 'family'.", synonyms: ["related", "like-minded", "similar"] },
  { word: "lament", pos: "verb", say: "luh-MENT", meaning: "To express sorrow or regret about something.", example: "Instead of lamenting the mistake, he learned from it.", origin: "Latin lamentum, 'wailing'.", synonyms: ["mourn", "grieve", "regret"] },
  { word: "longevity", pos: "noun", say: "lon-JEV-ih-tee", meaning: "Long life, or the fact of lasting a long time.", example: "Sleep, movement and friendship are linked to longevity.", origin: "Latin longus 'long' + aevum 'age'.", synonyms: ["durability", "long life", "endurance"] },
  { word: "magnanimity", pos: "noun", say: "mag-nuh-NIM-ih-tee", meaning: "Generosity and forgiveness, especially towards a rival.", example: "She showed magnanimity in congratulating the winner.", origin: "Latin magnus 'great' + animus 'soul'.", synonyms: ["generosity", "graciousness", "nobility"] },
  { word: "mundane", pos: "adjective", say: "mun-DAYN", meaning: "Ordinary and lacking excitement; everyday.", example: "Even mundane tasks feel lighter with good music.", origin: "Latin mundus, 'world'.", synonyms: ["ordinary", "routine", "everyday"] },
  { word: "nascent", pos: "adjective", say: "NAY-sunt", meaning: "Just beginning to exist and showing promise.", example: "Her nascent business already had loyal customers.", origin: "Latin nasci, 'to be born'.", synonyms: ["emerging", "budding", "developing"] },
  { word: "objective", pos: "adjective", say: "ub-JEK-tiv", meaning: "Not influenced by personal feelings; based on facts.", example: "Try to give an objective review, not just your mood.", origin: "Latin objectum, 'thing presented to the mind'.", synonyms: ["impartial", "unbiased", "neutral"] },
  { word: "onerous", pos: "adjective", say: "OH-ner-us", meaning: "Involving a heavy amount of effort or difficulty.", example: "Breaking the onerous task into steps made it doable.", origin: "Latin onus, 'burden'.", synonyms: ["burdensome", "taxing", "demanding"] },
  { word: "optimism", pos: "noun", say: "OP-tih-miz-um", meaning: "Hopefulness and confidence about the future.", example: "Her optimism helped the team keep going.", origin: "Latin optimum, 'best thing'.", synonyms: ["hopefulness", "positivity", "confidence"] },
  { word: "patience", pos: "noun", say: "PAY-shunss", meaning: "The ability to accept delay or difficulty without getting upset.", example: "Learning a language takes patience.", origin: "Latin patientia, from pati 'to suffer'.", synonyms: ["tolerance", "endurance", "calm"] },
  { word: "pensive", pos: "adjective", say: "PEN-siv", meaning: "Engaged in deep or serious thought.", example: "He looked pensive as he read the letter.", origin: "French penser, 'to think'.", synonyms: ["thoughtful", "reflective", "contemplative"] },
  { word: "philanthropy", pos: "noun", say: "fih-LAN-thruh-pee", meaning: "The desire to help others, especially by giving money or time.", example: "Her philanthropy funded books for the village school.", origin: "Greek philos 'loving' + anthropos 'human'.", synonyms: ["charity", "generosity", "benevolence"] },
  { word: "plausible", pos: "adjective", say: "PLAW-zih-bul", meaning: "Seeming reasonable or probable.", example: "That is a plausible explanation, but let's check it.", origin: "Latin plausibilis, 'deserving applause'.", synonyms: ["believable", "credible", "reasonable"] },
  { word: "poignant", pos: "adjective", say: "POY-nyunt", meaning: "Evoking a keen sense of sadness or regret.", example: "The old photos brought back poignant memories.", origin: "French poindre, 'to prick'.", synonyms: ["moving", "touching", "affecting"] },
  { word: "proactive", pos: "adjective", say: "proh-AK-tiv", meaning: "Acting in advance to deal with an expected difficulty.", example: "Be proactive: plan tomorrow before you sleep.", origin: "pro- 'before' + active.", synonyms: ["forward-thinking", "enterprising", "prepared"] },
  { word: "profound", pos: "adjective", say: "pruh-FOUND", meaning: "Very great or intense; showing deep insight.", example: "The book had a profound effect on how she saw money.", origin: "Latin profundus, 'deep'.", synonyms: ["deep", "intense", "insightful"] },
  { word: "quintessential", pos: "adjective", say: "kwin-tuh-SEN-shul", meaning: "Representing the most perfect or typical example.", example: "He is the quintessential good neighbour.", origin: "Medieval Latin quinta essentia, 'fifth essence'.", synonyms: ["typical", "classic", "ideal"] },
  { word: "reciprocate", pos: "verb", say: "rih-SIP-ruh-kayt", meaning: "To respond to an action or feeling with a similar one.", example: "Kindness is often reciprocated.", origin: "Latin reciprocus, 'moving back and forth'.", synonyms: ["return", "repay", "match"] },
  { word: "reticent", pos: "adjective", say: "RET-ih-sunt", meaning: "Not revealing one's thoughts or feelings readily.", example: "He was reticent at first but opened up later.", origin: "Latin reticere, 'to keep silent'.", synonyms: ["reserved", "quiet", "restrained"] },
  { word: "reverence", pos: "noun", say: "REV-er-unss", meaning: "Deep respect for someone or something.", example: "They spoke of their grandparents with reverence.", origin: "Latin revereri, 'to stand in awe of'.", synonyms: ["respect", "awe", "honour"] },
  { word: "scrutinize", pos: "verb", say: "SKROO-tih-nyz", meaning: "To examine closely and thoroughly.", example: "Scrutinize your spending once a month.", origin: "Latin scrutinium, 'a search'.", synonyms: ["examine", "inspect", "study"] },
  { word: "solace", pos: "noun", say: "SOL-iss", meaning: "Comfort in a time of sadness or distress.", example: "She found solace in prayer and long walks.", origin: "Latin solari, 'to console'.", synonyms: ["comfort", "consolation", "relief"] },
  { word: "steadfast", pos: "adjective", say: "STED-fast", meaning: "Firm and unwavering in purpose or loyalty.", example: "He remained steadfast in his commitment to his family.", origin: "Old English stedefæst, 'standing firm'.", synonyms: ["loyal", "resolute", "faithful"] },
  { word: "succinct", pos: "adjective", say: "suk-SINKT", meaning: "Briefly and clearly expressed.", example: "Give a succinct summary in two sentences.", origin: "Latin succinctus, 'tucked up'.", synonyms: ["concise", "brief", "to the point"] },
  { word: "tangible", pos: "adjective", say: "TAN-jih-bul", meaning: "Clear and definite; able to be touched or seen.", example: "Set goals with tangible results you can measure.", origin: "Latin tangere, 'to touch'.", synonyms: ["concrete", "real", "measurable"] },
  { word: "temperance", pos: "noun", say: "TEM-per-unss", meaning: "Moderation and self-control, especially in eating and drinking.", example: "Temperance helps him keep his energy steady.", origin: "Latin temperare, 'to restrain'.", synonyms: ["moderation", "self-control", "restraint"] },
  { word: "tranquil", pos: "adjective", say: "TRANG-kwil", meaning: "Free from disturbance; calm.", example: "She starts the day in a tranquil corner with her Bible.", origin: "Latin tranquillus, 'calm'.", synonyms: ["calm", "peaceful", "serene"] },
  { word: "trepidation", pos: "noun", say: "trep-ih-DAY-shun", meaning: "A feeling of fear or worry about something that may happen.", example: "He opened the results with trepidation.", origin: "Latin trepidare, 'to tremble'.", synonyms: ["anxiety", "apprehension", "nervousness"] },
  { word: "unassuming", pos: "adjective", say: "un-uh-SYOO-ming", meaning: "Not pretentious or arrogant; modest.", example: "The unassuming man turned out to be the founder.", origin: "un- + assume, 'take on airs'.", synonyms: ["modest", "humble", "unpretentious"] },
  { word: "unequivocal", pos: "adjective", say: "un-ih-KWIV-uh-kul", meaning: "Leaving no doubt; clear and unambiguous.", example: "Her answer was an unequivocal yes.", origin: "un- + Latin aequivocus, 'of double meaning'.", synonyms: ["clear", "definite", "explicit"] },
  { word: "venerable", pos: "adjective", say: "VEN-er-uh-bul", meaning: "Given great respect because of age, wisdom or character.", example: "The venerable pastor had served the town for forty years.", origin: "Latin venerari, 'to revere'.", synonyms: ["respected", "honoured", "esteemed"] },
  { word: "vigilant", pos: "adjective", say: "VIJ-ih-lunt", meaning: "Keeping careful watch for possible danger or difficulty.", example: "Stay vigilant about scam messages asking for money.", origin: "Latin vigilare, 'to keep awake'.", synonyms: ["watchful", "alert", "attentive"] },
  { word: "virtuous", pos: "adjective", say: "VUR-choo-us", meaning: "Having high moral standards.", example: "Proverbs 31 describes a virtuous woman.", origin: "Latin virtus, 'excellence'.", synonyms: ["good", "upright", "righteous"] },
  { word: "wistful", pos: "adjective", say: "WIST-ful", meaning: "Having a gentle, sad longing, often for the past.", example: "She gave a wistful look at her old school.", origin: "Possibly from obsolete wistly, 'intently'.", synonyms: ["nostalgic", "longing", "yearning"] },
  { word: "zenith", pos: "noun", say: "ZEN-ith", meaning: "The highest point reached by something.", example: "At the zenith of his career, he still made time for family.", origin: "Arabic samt ar-ra's, 'path over the head'.", synonyms: ["peak", "summit", "pinnacle"] },
  { word: "adept", pos: "adjective", say: "uh-DEPT", meaning: "Very skilled or proficient at something.", example: "With practice she became adept at public speaking.", origin: "Latin adeptus, 'having attained'.", synonyms: ["skilled", "expert", "proficient"] },
  { word: "amicable", pos: "adjective", say: "AM-ih-kuh-bul", meaning: "Friendly and without serious disagreement.", example: "They reached an amicable agreement.", origin: "Latin amicus, 'friend'.", synonyms: ["friendly", "cordial", "harmonious"] },
  { word: "astute", pos: "adjective", say: "uh-STYOOT", meaning: "Able to judge situations accurately and turn them to advantage.", example: "An astute shopper compares prices before buying.", origin: "Latin astutus, 'crafty'.", synonyms: ["shrewd", "sharp", "perceptive"] },
  { word: "candid", pos: "adjective", say: "KAN-did", meaning: "Truthful and straightforward; frank.", example: "Thank you for your candid feedback.", origin: "Latin candidus, 'white, pure'.", synonyms: ["frank", "honest", "open"] },
  { word: "cultivate", pos: "verb", say: "KUL-tih-vayt", meaning: "To develop a quality or skill through effort.", example: "Cultivate a habit of reading ten pages a day.", origin: "Latin cultivare, 'to till'.", synonyms: ["develop", "nurture", "foster"] },
  { word: "dexterity", pos: "noun", say: "dek-STER-ih-tee", meaning: "Skill in performing tasks, especially with the hands.", example: "Playing the piano improves finger dexterity.", origin: "Latin dexter, 'on the right, skilful'.", synonyms: ["skill", "agility", "deftness"] },
  { word: "elucidate", pos: "verb", say: "ih-LOO-sih-dayt", meaning: "To make something clear; to explain.", example: "Could you elucidate what you mean by that?", origin: "Latin lucidus, 'clear'.", synonyms: ["explain", "clarify", "illuminate"] },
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
  { category: "Science", text: "The human body has 206 bones in adulthood. Babies are born with around 270, and some fuse as they grow.", q: "How many bones does an adult human have?", options: ["106", "206", "306", "406"], a: 1 },
  { category: "Science", text: "Plants make their food through photosynthesis, using sunlight, water and carbon dioxide, and releasing oxygen.", q: "Which gas do plants release during photosynthesis?", options: ["Nitrogen", "Carbon dioxide", "Oxygen", "Helium"], a: 2 },
  { category: "Science", text: "Jupiter is the largest planet in our solar system. More than 1,300 Earths could fit inside it.", q: "Which is the largest planet in our solar system?", options: ["Saturn", "Jupiter", "Neptune", "Earth"], a: 1 },
  { category: "Science", text: "Sound cannot travel through the vacuum of space, because it needs a medium such as air or water.", q: "Why can't sound travel in space?", options: ["It's too cold", "There is no medium to carry it", "Light blocks it", "Gravity is too weak"], a: 1 },
  { category: "Science", text: "The heart of an average adult beats about 100,000 times a day.", q: "About how many times does an adult heart beat in a day?", options: ["1,000", "10,000", "100,000", "1,000,000"], a: 2 },
  { category: "Health", text: "Adults are generally advised to aim for at least 150 minutes of moderate activity a week, such as brisk walking.", q: "How much moderate activity a week is commonly recommended for adults?", options: ["30 minutes", "150 minutes", "500 minutes", "15 minutes"], a: 1 },
  { category: "Health", text: "Most adults need 7 to 9 hours of sleep a night to function well.", q: "How much sleep do most adults need?", options: ["4–5 hours", "5–6 hours", "7–9 hours", "10–12 hours"], a: 2 },
  { category: "Health", text: "Washing hands with soap for at least 20 seconds is one of the simplest ways to prevent the spread of germs.", q: "For how long should you wash your hands with soap?", options: ["3 seconds", "At least 20 seconds", "2 minutes", "5 minutes"], a: 1 },
  { category: "Health", text: "Water makes up roughly 60% of an adult's body weight.", q: "About what share of an adult's body weight is water?", options: ["10%", "30%", "60%", "90%"], a: 2 },
  { category: "Economics & money", text: "An emergency fund is money set aside for unexpected costs. Many planners suggest 3 to 6 months of essential expenses.", q: "How much do many planners suggest for an emergency fund?", options: ["1 week of expenses", "3–6 months of essential expenses", "5 years of income", "Nothing, use credit"], a: 1 },
  { category: "Economics & money", text: "A budget is simply a plan for your money: income in, spending and saving out. The 50/30/20 rule is one simple version.", q: "In the 50/30/20 budgeting rule, what does the 20 usually stand for?", options: ["Rent", "Fun", "Saving and paying off debt", "Food"], a: 2 },
  { category: "Economics & money", text: "GDP (gross domestic product) measures the total value of goods and services a country produces in a period.", q: "What does GDP measure?", options: ["A country's population", "The total value of goods and services produced", "Government debt only", "Exports only"], a: 1 },
  { category: "Economics & money", text: "Diversification means spreading money across different investments so one loss doesn't sink everything.", q: "What is diversification in investing?", options: ["Putting all money in one stock", "Spreading money across different investments", "Keeping all cash at home", "Borrowing to invest"], a: 1 },
  { category: "History", text: "The printing press with movable type was developed by Johannes Gutenberg in Germany around 1440, making books far cheaper.", q: "Who developed the movable-type printing press around 1440?", options: ["Leonardo da Vinci", "Johannes Gutenberg", "Isaac Newton", "Galileo"], a: 1 },
  { category: "History", text: "The Berlin Wall fell in 1989, and Germany was reunified in 1990.", q: "In which year did the Berlin Wall fall?", options: ["1961", "1979", "1989", "1999"], a: 2 },
  { category: "History", text: "Nelson Mandela became South Africa's first democratically elected president in 1994, after 27 years in prison.", q: "In which year did Nelson Mandela become president of South Africa?", options: ["1964", "1984", "1994", "2004"], a: 2 },
  { category: "History", text: "The first humans to walk on the Moon were Neil Armstrong and Buzz Aldrin, in July 1969.", q: "Who was the first person to walk on the Moon?", options: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"], a: 1 },
  { category: "Geography", text: "The Nile is usually counted as the world's longest river, flowing about 6,650 km through northeast Africa.", q: "Which river is usually counted as the world's longest?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], a: 1 },
  { category: "Geography", text: "Africa has 54 recognised countries, more than any other continent.", q: "How many recognised countries are in Africa?", options: ["24", "44", "54", "64"], a: 2 },
  { category: "Geography", text: "The Pacific is the largest and deepest ocean on Earth.", q: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
  { category: "Geography", text: "Mount Everest, on the border of Nepal and China, is the highest mountain above sea level at about 8,849 m.", q: "Which is the highest mountain above sea level?", options: ["K2", "Kilimanjaro", "Mount Everest", "Mont Blanc"], a: 2 },
  { category: "Technology", text: "A password manager stores strong, unique passwords for each site so you only need to remember one.", q: "What does a password manager help you do?", options: ["Share passwords publicly", "Use strong, unique passwords for each site", "Avoid using passwords", "Speed up the internet"], a: 1 },
  { category: "Technology", text: "Two-factor authentication adds a second check, like a code on your phone, so a stolen password alone isn't enough.", q: "What does two-factor authentication add?", options: ["A second check besides your password", "A faster login", "A second email address", "Free storage"], a: 0 },
  { category: "Technology", text: "Phishing is a scam where messages pretend to be from a trusted source to trick you into sharing details or money.", q: "What is phishing?", options: ["A fishing app", "A scam message pretending to be trustworthy", "A type of virus scanner", "A backup method"], a: 1 },
  { category: "Language", text: "English borrows heavily from Latin and French; around half of English words have Latin or French roots.", q: "Which two languages gave English a large share of its words?", options: ["Japanese and Hindi", "Latin and French", "Russian and Greek", "Swahili and Arabic"], a: 1 },
  { category: "Language", text: "Mandarin Chinese has the most native speakers in the world; English has the most total speakers including second-language learners.", q: "Which language has the most native speakers?", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], a: 2 },
  { category: "Language", text: "A synonym is a word with a similar meaning; an antonym has the opposite meaning.", q: "What is an antonym?", options: ["A word with the same meaning", "A word with the opposite meaning", "A word that sounds the same", "A borrowed word"], a: 1 },
  { category: "Faith & religion", text: "The Bible has 66 books in most Protestant editions: 39 in the Old Testament and 27 in the New Testament.", q: "How many books are in the New Testament?", options: ["12", "27", "39", "66"], a: 1 },
  { category: "Faith & religion", text: "The Psalms is the longest book of the Bible, with 150 chapters.", q: "Which is the longest book of the Bible by chapters?", options: ["Genesis", "Isaiah", "Psalms", "Revelation"], a: 2 },
  { category: "Faith & religion", text: "The King James Version of the Bible was first published in 1611.", q: "When was the King James Bible first published?", options: ["1411", "1611", "1811", "1911"], a: 1 },
  { category: "Politics & civics", text: "In a democracy, free and fair elections let citizens choose and replace their leaders peacefully.", q: "What lets citizens in a democracy replace leaders peacefully?", options: ["Free and fair elections", "Inheritance", "Military rule", "Lottery"], a: 0 },
  { category: "Politics & civics", text: "A constitution is a country's highest set of laws, setting out how government works and people's rights.", q: "What is a constitution?", options: ["A tax form", "A country's highest set of laws", "A political party", "A court case"], a: 1 },
  { category: "Society & culture", text: "Volunteering regularly is linked with better wellbeing and a stronger sense of purpose.", q: "Regular volunteering is linked with…", options: ["Worse sleep", "Better wellbeing and purpose", "Lower income", "Less free time only"], a: 1 },
  { category: "Society & culture", text: "Over half of the world's people now live in towns and cities.", q: "Roughly what share of the world's people live in towns and cities?", options: ["About 10%", "About 25%", "Over half", "Almost all"], a: 2 },
  { category: "World affairs", text: "The United Nations' Sustainable Development Goals are 17 shared goals, such as ending poverty, agreed in 2015 for 2030.", q: "How many Sustainable Development Goals did the UN agree in 2015?", options: ["7", "10", "17", "27"], a: 2 },
  { category: "World affairs", text: "The African Union has 55 member states and is headquartered in Addis Ababa, Ethiopia.", q: "Where is the African Union headquartered?", options: ["Lagos", "Nairobi", "Addis Ababa", "Cairo"], a: 2 },
  { category: "Thinking & wisdom", text: "The Pareto principle suggests that roughly 80% of results often come from about 20% of efforts.", q: "What does the Pareto principle suggest?", options: ["All tasks matter equally", "About 80% of results come from about 20% of efforts", "Work 80 hours a week", "Only 20% of people succeed"], a: 1 },
  { category: "Thinking & wisdom", text: "Writing a goal down and reviewing it regularly makes you more likely to act on it than just thinking about it.", q: "What makes you more likely to act on a goal?", options: ["Keeping it secret in your head", "Writing it down and reviewing it", "Changing it daily", "Waiting for motivation"], a: 1 },
  { category: "Thinking & wisdom", text: "The 'two-minute rule' says: if a task takes less than two minutes, do it now rather than adding it to a list.", q: "What does the two-minute rule say?", options: ["Rest every two minutes", "If it takes under two minutes, do it now", "Spend two minutes planning each day", "Only work two minutes at a time"], a: 1 },
  { category: "Psychology", text: "Spaced repetition, reviewing material at growing intervals, helps memories last far longer than cramming.", q: "What helps memories last longer than cramming?", options: ["Spaced repetition", "Reading once very fast", "Studying only at night", "Highlighting everything"], a: 0 },
];

export const CATEGORIES = Array.from(new Set([...LESSONS.map((l) => l.category), ...FACTS.map((f) => f.category)])) as Category[];

/** This person's word of the day. Different people get different words on the same day. */
export function wordFor(day: string, user: number) {
  return WORDS[personalIndex(WORDS.length, day, user, 0)];
}

/** This person's lesson of the day. */
export function lessonFor(day: string, user: number) {
  return LESSONS[personalIndex(LESSONS.length, day, user, 5)];
}

/** Three "things you should know" from different parts of the list, chosen for this person today. */
export function factsFor(day: string, user: number, n = 3) {
  const groups = Math.max(1, Math.floor(FACTS.length / n));
  const start = personalIndex(groups, day, user, 11) * n;
  const step = Math.max(1, Math.floor(FACTS.length / n));
  return Array.from({ length: n }, (_, i) => FACTS[(start + i * step) % FACTS.length]);
}

/** Words this person has already been shown up to and including today (most recent first), for vocabulary review. */
export function wordsSoFar(day: string, user: number, count = 14) {
  const [y, m, d] = day.split("-").map(Number);
  return Array.from({ length: Math.min(count, WORDS.length) }, (_, k) => {
    const past = new Date(Date.UTC(y, m - 1, d - k)).toISOString().slice(0, 10);
    return wordFor(past, user);
  });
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
