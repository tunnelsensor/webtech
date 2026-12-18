// fout-3.js
// Verwacht: elke klik op de knop werpt de dobbelsteen opnieuw.

const werpKnop = document.querySelector(".werp");
const resultaat = document.querySelector(".resultaat");

function willekeurigGetal(min, max) {
  // whole number from min up to and including max
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function werp() {
  resultaat.textContent = `Je gooide ${willekeurigGetal(1, 6)}`;
}

werpKnop.addEventListener("click", werp());
