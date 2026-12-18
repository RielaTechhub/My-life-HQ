/**
 * Original daily challenges and reflection prompts written for this app.
 * They are labelled as original in the UI and never attributed to anyone.
 */
export const DAILY_CHALLENGES = [
  "Finish one task you have been avoiding, even if it is only the first five minutes of it.",
  "Write down one thing you learned yesterday and one place you can use it this week.",
  "Send one message you have been putting off.",
  "Before lunch, tidy the one space that distracts you most.",
  "Name one commitment you made to yourself recently. Did you keep it? What is the next step?",
  "Spend ten minutes reading something that challenges how you usually think.",
  "Take a short walk without your phone and notice what comes to mind.",
  "Look at your spending from the last three days. Is there one change worth making?",
  "Thank someone specifically for something they did.",
  "Pick one word you do not use often and use it correctly in writing today.",
  "End your workday by writing tomorrow's first action before you close your laptop.",
  "Ask yourself: what would make today a good day, realistically?",
  "Notice one excuse you made today. Was it a reason or an avoidable delay?",
  "Drink a glass of water before your next coffee or tea.",
];

export function challengeFor(day: string) {
  const n = day.split("-").reduce((a, b) => a + Number(b), 0);
  return DAILY_CHALLENGES[n % DAILY_CHALLENGES.length];
}
