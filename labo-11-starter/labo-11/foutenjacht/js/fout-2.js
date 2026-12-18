// fout-2.js
// Verwacht: de paragraaf toont de koffie van de dag.

const koffies = ["espresso", "cappuccino", "latte"];
const tekst = document.querySelector(".koffie");

tekst.textContent = `Koffie van de dag: ${koffies[1]}`;
