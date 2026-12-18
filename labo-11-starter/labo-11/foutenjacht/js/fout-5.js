// fout-5.js
// Verwacht: de klok telt één seconde per seconde, hoe vaak je ook op Start klikt,
// en Stop stopt ze.

const stand = document.querySelector(".stand");
const startKnop = document.querySelector(".start");
const stopKnop = document.querySelector(".stop");
let seconden = 0;
let klok = null;

function telSeconde() {
  seconden++;
  stand.textContent = `${seconden} s`;
}

startKnop.addEventListener("click", () => {
  klok = setInterval(telSeconde, 1000);
});

stopKnop.addEventListener("click", () => {
  clearInterval(klok);
});
