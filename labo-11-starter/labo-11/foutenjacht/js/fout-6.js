// fout-6.js
// Verwacht: een klik op een drank toont wat je koos.

const knoppen = document.querySelectorAll(".keuzes button");
const keuze = document.querySelector(".keuze");

knoppen.addEventListener("click", (e) => {
  keuze.textContent = `Je koos ${e.target.textContent}`;
});
