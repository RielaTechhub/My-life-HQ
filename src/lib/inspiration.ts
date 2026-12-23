/**
 * Daily inspiration: a quote of the day and a Bible verse with a short study.
 * Quotes are from public-domain authors and are labelled "attributed" where the source is uncertain.
 * Scripture is quoted from the King James Version (public domain). Meanings and questions are original to this app.
 */

import { personalIndex } from "./daily";

export type Quote = { text: string; author: string; attributed?: boolean };
export type Verse = { ref: string; text: string; meaning: string; question: string; read: string };

export const QUOTES: Quote[] = [
  { text: "First say to yourself what you would be; and then do what you have to do.", author: "Epictetus" },
  { text: "Waste no more time arguing about what a good man should be. Be one.", author: "Marcus Aurelius" },
  { text: "It is not that we have a short time to live, but that we waste a lot of it.", author: "Seneca" },
  { text: "Begin at once to live, and count each separate day as a separate life.", author: "Seneca" },
  { text: "Difficulties strengthen the mind, as labour does the body.", author: "Seneca" },
  { text: "No man is free who is not master of himself.", author: "Epictetus" },
  { text: "Men are disturbed not by things, but by the views which they take of things.", author: "Epictetus" },
  { text: "Wealth consists not in having great possessions, but in having few wants.", author: "Epictetus" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "The beginning is the most important part of the work.", author: "Plato" },
  { text: "The unexamined life is not worth living.", author: "Socrates" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Lost time is never found again.", author: "Benjamin Franklin" },
  { text: "Beware of little expenses; a small leak will sink a great ship.", author: "Benjamin Franklin" },
  { text: "If there is no struggle, there is no progress.", author: "Frederick Douglass" },
  { text: "By perseverance the snail reached the ark.", author: "Charles Spurgeon" },
  { text: "I attribute my success to this: I never gave or took any excuse.", author: "Florence Nightingale" },
  { text: "Great works are performed not by strength but by perseverance.", author: "Samuel Johnson" },
  { text: "Knowing is not enough; we must apply. Willing is not enough; we must do.", author: "Johann Wolfgang von Goethe" },
  { text: "If one advances confidently in the direction of his dreams, and endeavours to live the life which he has imagined, he will meet with a success unexpected in common hours.", author: "Henry David Thoreau" },
  { text: "At the Day of Judgment we shall not be asked what we have read, but what we have done.", author: "Thomas à Kempis" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", attributed: true },
  { text: "Pray as though everything depended on God. Work as though everything depended on you.", author: "Augustine of Hippo", attributed: true },
  { text: "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.", author: "Marcus Aurelius" },
  { text: "No act of kindness, no matter how small, is ever wasted.", author: "Aesop" },
  { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain", attributed: true },
  { text: "Patience is bitter, but its fruit is sweet.", author: "Jean-Jacques Rousseau", attributed: true },
  { text: "We are what we repeatedly do.", author: "Will Durant, summarising Aristotle" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin", attributed: true },
  { text: "Nothing will ever be attempted if all possible objections must first be overcome.", author: "Samuel Johnson" },
  { text: "Kind words do not cost much. Yet they accomplish much.", author: "Blaise Pascal" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", attributed: true },
  { text: "Our greatest glory is not in never falling, but in rising every time we fall.", author: "Confucius", attributed: true },
  { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius", attributed: true },
  { text: "You have power over your mind, not outside events. Realise this, and you will find strength.", author: "Marcus Aurelius" },
  { text: "The happiness of your life depends upon the quality of your thoughts.", author: "Marcus Aurelius" },
  { text: "Luck is what happens when preparation meets opportunity.", author: "Seneca" },
  { text: "He who is not contented with what he has, would not be contented with what he would like to have.", author: "Socrates", attributed: true },
  { text: "Courage is resistance to fear, mastery of fear, not absence of fear.", author: "Mark Twain" },
  { text: "Faith is taking the first step even when you don't see the whole staircase.", author: "Martin Luther King Jr.", attributed: true },
  { text: "Let us not be weary in well doing: for in due season we shall reap, if we faint not.", author: "Galatians 6:9 (KJV)" },
  { text: "The best way out is always through.", author: "Robert Frost" },
  { text: "To be wronged is nothing, unless you continue to remember it.", author: "Confucius", attributed: true },
  { text: "Every man is a volume, if you know how to read him.", author: "William Ellery Channing" },
  { text: "Small opportunities are often the beginning of great enterprises.", author: "Demosthenes" },
  { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius", attributed: true },
  { text: "The more you know, the more you realise you know nothing.", author: "Socrates", attributed: true },
  { text: "What we achieve inwardly will change outer reality.", author: "Plutarch", attributed: true },
];

export const VERSES: Verse[] = [
  {
    ref: "Habakkuk 2:2–3", read: "Habakkuk 2",
    text: "Write the vision, and make it plain upon tables, that he may run that readeth it. For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry.",
    meaning: "God tells the prophet to write the vision down clearly so others can act on it. A vision has its own timing; delay is not denial. Writing it down turns hope into direction.",
    question: "Is your vision written plainly enough that you could act on it today? What is one line you could make clearer?",
  },
  {
    ref: "Jeremiah 29:11", read: "Jeremiah 29",
    text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
    meaning: "Spoken to exiles in Babylon, this promise came with instructions to build, plant and seek the peace of the city while they waited. Hope in God's plan goes together with faithful living in the present.",
    question: "Where are you 'in exile' right now, and what can you build or plant there while you wait?",
  },
  {
    ref: "Proverbs 3:5–6", read: "Proverbs 3",
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
    meaning: "Trust is a whole-hearted posture, not a last resort. Acknowledging God in all your ways, plans included, invites His direction over the route you take.",
    question: "Which plan of yours have you not yet brought to God in prayer?",
  },
  {
    ref: "Proverbs 29:18", read: "Proverbs 29",
    text: "Where there is no vision, the people perish: but he that keepeth the law, happy is he.",
    meaning: "'Vision' here means revelation, God's word guiding a people. Without it, people run without restraint. Real direction comes from God's guidance, and joy comes from living by it.",
    question: "How does God's word shape the vision you have for your life?",
  },
  {
    ref: "Proverbs 16:3", read: "Proverbs 16",
    text: "Commit thy works unto the LORD, and thy thoughts shall be established.",
    meaning: "To 'commit' is to roll your work onto God, entrusting it to Him. As you do, your plans become steady and settled.",
    question: "What piece of work today can you consciously commit to God before you start?",
  },
  {
    ref: "Proverbs 16:9", read: "Proverbs 16",
    text: "A man's heart deviseth his way: but the LORD directeth his steps.",
    meaning: "Planning is good and expected, yet God guides each step. Hold your plans firmly enough to act and loosely enough to be redirected.",
    question: "Where might God be redirecting one of your plans right now?",
  },
  {
    ref: "Isaiah 40:31", read: "Isaiah 40",
    text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    meaning: "Waiting on the Lord is active trust, and it renews strength. The order is striking: soaring, running, then walking. Faithfulness in ordinary days is also a miracle of strength.",
    question: "Where do you need renewed strength this week, and how will you wait on God for it?",
  },
  {
    ref: "Joshua 1:9", read: "Joshua 1",
    text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
    meaning: "Joshua faced a huge new assignment after Moses. Courage is commanded because God's presence is promised. Courage here is obedience, not a feeling.",
    question: "What step have you been afraid to take, and what would it look like to take it in God's presence?",
  },
  {
    ref: "Romans 12:2", read: "Romans 12",
    text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
    meaning: "Transformation begins in the mind. As your thinking is renewed, you become able to recognise and live out God's good will.",
    question: "Which thought pattern do you want God to renew this month?",
  },
  {
    ref: "Galatians 6:9", read: "Galatians 6",
    text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    meaning: "Sowing and reaping take time. The harvest is promised, but it comes in its season and to those who keep going.",
    question: "Which good habit feels fruitless right now? What would keeping going look like this week?",
  },
  {
    ref: "Colossians 3:23", read: "Colossians 3",
    text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men;",
    meaning: "Paul wrote this to people in ordinary, even hard, work. Every task can be worship when it is done wholeheartedly for the Lord.",
    question: "Which routine task today can you do 'as to the Lord'?",
  },
  {
    ref: "Philippians 3:13–14", read: "Philippians 3",
    text: "Brethren, I count not myself to have apprehended: but this one thing I do, forgetting those things which are behind, and reaching forth unto those things which are before, I press toward the mark for the prize of the high calling of God in Christ Jesus.",
    meaning: "Paul admits he hasn't arrived yet. Growth means releasing past failures and successes alike and focusing on the goal ahead.",
    question: "What from your past do you need to stop carrying so you can press forward?",
  },
  {
    ref: "Philippians 4:13", read: "Philippians 4",
    text: "I can do all things through Christ which strengtheneth me.",
    meaning: "In context, Paul has learned contentment in plenty and in need. This is strength to endure any circumstance faithfully, not a promise of getting everything you want.",
    question: "In what situation do you need contentment and strength more than a change of circumstances?",
  },
  {
    ref: "Philippians 4:6–7", read: "Philippians 4",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
    meaning: "'Careful' here means anxious. The cure for worry is prayer with thanksgiving, and God's peace then stands guard over heart and mind.",
    question: "What worry can you turn into a specific prayer, with one thing to thank God for?",
  },
  {
    ref: "Matthew 6:33", read: "Matthew 6",
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    meaning: "Jesus speaks about worry over food and clothing. Priorities matter: put God's kingdom first and trust Him with your needs.",
    question: "Looking at today's plan, where does seeking God's kingdom come first?",
  },
  {
    ref: "Matthew 6:34", read: "Matthew 6",
    text: "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof.",
    meaning: "Planning is wise, but carrying tomorrow's anxiety today is a burden God never asked you to bear. Live faithfully in today.",
    question: "What is one thing about tomorrow you can leave with God tonight?",
  },
  {
    ref: "Psalm 90:12", read: "Psalm 90",
    text: "So teach us to number our days, that we may apply our hearts unto wisdom.",
    meaning: "Moses prays for an honest sense of how short life is, not to bring fear but to bring wisdom in how we use our days.",
    question: "If you numbered your days honestly, what would you stop doing, and what would you start?",
  },
  {
    ref: "Psalm 119:105", read: "Psalm 119:97–112",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
    meaning: "A lamp lights the next step and a light shows the path ahead. Scripture gives enough light to walk faithfully, even when the whole road isn't visible.",
    question: "What 'next step' is God's word lighting for you today?",
  },
  {
    ref: "Psalm 37:5", read: "Psalm 37",
    text: "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
    meaning: "David encourages us not to fret. Entrust your whole way of life to God; His timing and justice can be trusted.",
    question: "What desire do you need to commit to God and stop trying to force?",
  },
  {
    ref: "Psalm 46:10", read: "Psalm 46",
    text: "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
    meaning: "Spoken amid turmoil and war, 'be still' means stop striving. Rest comes from knowing who God is.",
    question: "Where in your day can you make five minutes of stillness before God?",
  },
  {
    ref: "Proverbs 4:23", read: "Proverbs 4",
    text: "Keep thy heart with all diligence; for out of it are the issues of life.",
    meaning: "The heart is the source of choices, words and actions. Guarding what shapes it is one of the most important disciplines.",
    question: "What is shaping your heart most right now, and is that good?",
  },
  {
    ref: "Proverbs 21:5", read: "Proverbs 21",
    text: "The thoughts of the diligent tend only to plenteousness; but of every one that is hasty only to want.",
    meaning: "Careful, steady planning leads to abundance; impatient shortcuts lead to lack. This applies to money, work and growth.",
    question: "Where are you tempted to rush when diligence would serve you better?",
  },
  {
    ref: "Proverbs 6:6", read: "Proverbs 6:6–11",
    text: "Go to the ant, thou sluggard; consider her ways, and be wise:",
    meaning: "The ant works without a supervisor and prepares in season. Wisdom includes self-motivated discipline and planning ahead.",
    question: "What would you do today if no one were checking on you, but you wanted to be ready?",
  },
  {
    ref: "Ecclesiastes 3:1", read: "Ecclesiastes 3:1–14",
    text: "To every thing there is a season, and a time to every purpose under the heaven:",
    meaning: "Life moves in seasons. Wisdom is discerning which season you are in and living faithfully within it.",
    question: "What season are you in right now, and what does it ask of you?",
  },
  {
    ref: "2 Timothy 1:7", read: "2 Timothy 1",
    text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
    meaning: "Paul reminds the young Timothy that timidity is not from God. The Spirit gives power, love and self-discipline.",
    question: "Where is fear holding you back, and how would power, love and a sound mind respond instead?",
  },
  {
    ref: "James 1:5", read: "James 1",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
    meaning: "God gives wisdom generously and without scolding us for asking. Asking is the first step.",
    question: "What decision do you need God's wisdom for this week? Ask Him specifically.",
  },
  {
    ref: "James 1:22", read: "James 1",
    text: "But be ye doers of the word, and not hearers only, deceiving your own selves.",
    meaning: "Hearing without doing is self-deception. Real growth shows up in action.",
    question: "What have you heard or read recently that you haven't yet acted on?",
  },
  {
    ref: "Lamentations 3:22–23", read: "Lamentations 3:19–33",
    text: "It is of the LORD'S mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.",
    meaning: "Written in deep grief, this is hope found in God's character. Each morning is a fresh start held by His faithfulness.",
    question: "What do you need to let go of from yesterday so you can receive today's mercy?",
  },
  {
    ref: "1 Corinthians 9:24", read: "1 Corinthians 9:24–27",
    text: "Know ye not that they which run in a race run all, but one receiveth the prize? So run, that ye may obtain.",
    meaning: "Paul uses the athlete to describe purposeful, disciplined living. Run with intention, not aimlessly.",
    question: "Where are you 'running' without a clear finish line?",
  },
  {
    ref: "Hebrews 12:1", read: "Hebrews 12:1–3",
    text: "Wherefore seeing we also are compassed about with so great a cloud of witnesses, let us lay aside every weight, and the sin which doth so easily beset us, and let us run with patience the race that is set before us,",
    meaning: "The faithful who went before us (Hebrews 11) encourage us. Lay aside not only sin but every weight that slows you down, and run with endurance.",
    question: "What 'weight', not necessarily a sin, is slowing you down?",
  },
  {
    ref: "Luke 14:28", read: "Luke 14:25–33",
    text: "For which of you, intending to build a tower, sitteth not down first, and counteth the cost, whether he have sufficient to finish it?",
    meaning: "Jesus speaks about the cost of following Him, using wise planning as the picture. Count the cost before committing, then follow through.",
    question: "For one of your goals, have you honestly counted the cost in time, money and energy?",
  },
];

function dayIndex(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000) + y;
}

/** This person's quote of the day. Different people get different quotes on the same day. */
export function quoteFor(day: string, user: number) {
  return QUOTES[personalIndex(QUOTES.length, day, user, 3)];
}

/** The day's Bible verse. The same for everyone, so members can share it. */
export function verseFor(day: string) {
  return VERSES[dayIndex(day) % VERSES.length];
}
