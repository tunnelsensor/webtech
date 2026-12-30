// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const paneelKnop = document.querySelector(".paneelknop");
const paneel = document.querySelector("#paneel");

const bestelKnop = document.querySelector(".bestel");
const teller = document.querySelector(".teller");

paneelKnop.addEventListener("click", togglePaneel);
bestelKnop.addEventListener("click", bestel);

let aantalKoffies = 0;

function togglePaneel() {
  paneel.classList.toggle("open");
}

function bestel() {
  aantalKoffies++;
  teller.textContent = `${aantalKoffies} koffies besteld`;

  if (aantalKoffies >= 5) {
    teller.classList.add("druk");
  }
}
