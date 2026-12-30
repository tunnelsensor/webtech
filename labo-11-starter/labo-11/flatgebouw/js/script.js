// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const ramen = document.querySelectorAll(".raam");
const belAanKnop = document.querySelector(".deur");
const totaal = document.querySelector(".plaatje");

belAanKnop.addEventListener("click", VulAantalBewoners);

function VulAantalBewoners() {
  let aantalBewoners = 0;
  for (let i = 0; i < ramen.length; i++) {
    const r = Math.floor(Math.random() * 6);
    ramen[i].textContent = r;
    aantalBewoners += r;
    if (r === 5) {
      ramen[i].classList.add("vol");
    } else {
      ramen[i].classList.remove("vol");
    }
  }
  totaal.textContent = `Aantal bewoners: ${aantalBewoners}`;
}

VulAantalBewoners();
