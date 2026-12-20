// "Feed the braces kid!" game (BracesGame). One round shows all 12 foods in a
// random order.
// safe: braces-friendly (swipe right / Safe) or not (swipe left / Skip it)
// tag: small label on the food card
// why: added to the feedback line after an answer
// color: food card background (--c)
// img: picture on the food card (public/img/food-*.webp); a food without one
//      shows just its tag, name and question
export const foodsData = [
  { name: "Banana", safe: true, tag: "Soft fruit", why: "Soft and sweet. Go for it!", color: "#fff3b0", img: "/img/food-banana.webp" },
  { name: "Popcorn", safe: false, tag: "Crunchy snack", why: "Husks wedge under the wires.", color: "#ffe9c7", img: "/img/food-popcorn.webp" },
  { name: "Chikki", safe: false, tag: "Hard & sticky", why: "Hard and sticky, double trouble!", color: "#f6d7b0", img: "/img/food-chikki.webp" },
  { name: "Dal chawal", safe: true, tag: "Comfort food", why: "Soft comfort food, brace-approved.", color: "#fff0c9", img: "/img/food-dal-chawal.webp" },
  { name: "Toffee", safe: false, tag: "Sticky sweet", why: "Sticky enough to pull a bracket off.", color: "#f3d1c2", img: "/img/food-toffee.webp" },
  { name: "Idli", safe: true, tag: "Soft & fluffy", why: "Soft, fluffy and perfect.", color: "#f2f6ff", img: "/img/food-idli.webp" },
  { name: "Whole apple", safe: false, tag: "Hard bite", why: "Biting in is risky. Slice it first!", color: "#ffd9d9", img: "/img/food-apple.webp" },
  { name: "Ice cream", safe: true, tag: "Cool treat", why: "Cold even soothes sore days.", color: "#ffe3ee", img: "/img/food-ice-cream.webp" },
  { name: "Chewing gum", safe: false, tag: "Super sticky", why: "Sticks to every bracket.", color: "#e3f7f2" },
  { name: "Khichdi", safe: true, tag: "Soft meal", why: "A sore-day hero.", color: "#fff3d6", img: "/img/food-khichdi.webp" },
  { name: "Hard nuts", safe: false, tag: "Very hard", why: "Can snap a bracket.", color: "#efe1d1" },
  { name: "Pasta", safe: true, tag: "Soft noodles", why: "Soft noodles are fine.", color: "#fff1d0", img: "/img/food-pasta.webp" },
];

// Feedback line under the buttons at the start of a round
export const GAME_TIP = "Tip: hard, sticky and chewy foods are the villains here.";

// After an answer: the feedback line
export const answerFeedback = (food, ok) =>
  `${ok ? "Correct!" : "Oops!"} ${food.name} is ${food.safe ? "braces-safe" : "one to skip"}. ${food.why}`;

// End screen: [title, text] for the score
export const endMessage = (score) => {
  if (score === 12) return ["Braces champion!", "Perfect score. Your brackets salute you."];
  if (score >= 9) return ["Braces pro!", "Nearly perfect. Your orthodontist would be proud."];
  if (score >= 6) return ["Getting there!", "Have another go, and check the cheat sheet first."];
  return ["Uh-oh, bracket breaker!", "No worries, the cheat sheet below has you covered."];
};
