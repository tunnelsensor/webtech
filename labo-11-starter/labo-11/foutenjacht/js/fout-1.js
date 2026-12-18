// fout-1.js
// Verwacht: elke klik op de knop telt één bij de teller op de pagina.

const knop = document.querySelector(".plus");
const teller = document.querySelector("teller");
let aantal = 0;

knop.addEventListener("click", () => {
  aantal++;
  teller.textContent = `${aantal} keer geklikt`;
});
