// fout-4.js
// Verwacht: de lijst toont drie dranken, ook na tien klikken op de knop.

const dranken = ["Espresso", "Cappuccino", "Chai"];
const lijst = document.querySelector(".dranken");
const toonKnop = document.querySelector(".toon");

function toonKaart() {
  for (const drank of dranken) {
    const item = document.createElement("li");
    item.textContent = drank;
    lijst.append(item);
  }
}

toonKnop.addEventListener("click", toonKaart);
