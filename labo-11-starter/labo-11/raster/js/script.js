// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];
const raster = document.querySelector(".raster");
const opnieuwKnop = document.querySelector(".opnieuw");

opnieuwKnop.addEventListener("click", Opnieuw);

const aantalVakjes = 300;

function VulRaster() {
  for (let i = 0; i < aantalVakjes; i++) {
    const element = document.createElement("p");
    raster.appendChild(element);
    const r = Math.floor(Math.random() * 4);
    element.classList.add(kleuren[r]);
  }
}

function Opnieuw() {
  raster.replaceChildren();
  VulRaster();
}

VulRaster();
