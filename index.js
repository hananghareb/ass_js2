const quotes = [
  "Believe in yourself.",
  "Stay positive and happy.",
  "Never stop learning.",
  "Be kind whenever possible.",
  "Push yourself, because no one else is going to do it for you.",
  "So many books, so little time.",
  "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
  "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
  "If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.",
  

];

const button = document.querySelector("button");
const quoteDisplay = document.createElement("p");
document.querySelector(".section").appendChild(quoteDisplay);

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteDisplay.textContent = quotes[randomIndex];
});
