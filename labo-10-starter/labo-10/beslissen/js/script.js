// js/script.js - oefening 3: beslissen
// Test elke opdracht met meer dan één waarde: verander de variabele, bewaar, kijk.

// 3.1 Maak twee variabelen a en b en geef elk een getal.
//     Toon "a is groter dan b", "a is kleiner dan b" of "a is gelijk aan b".
const a = 2000;
const b = 2000;

if (a > b) console.log("A groter dan B");
else if (b > a) console.log("B groter dan A");
else console.log("A en B zijn gelijk");

// 3.2 Maak een variabele temperatuur. Schrijf een if-ladder met drie takken
//     (onder 5, boven 25, en al de rest) die elk een zin naar keuze tonen.
const temperatuur = 26;

if (temperatuur < 5) console.log("Onder 5");
else if (temperatuur > 25) console.log("Boven 25");
else console.log("tussen 5-25 inculusief");

// 3.3 Maak een variabele dagVanDeWeek met een waarde van 1 tot 7 (1 is maandag).
//     Zoek met een switch de naam van de dag.
//     Toon: De waarde van dagVanDeWeek is 3, dus vandaag is het woensdag.
const dagVanDeWeek = 7;
switch (dagVanDeWeek) {
  case 1:
    console.log("Maandag");
    break;
  case 2:
    console.log("Dinsdag");
    break;
  case 3:
    console.log("Woensdag");
    break;
  case 4:
    console.log("Donderdag");
    break;
  case 5:
    console.log("Vrijdag");
    break;
  case 6:
    console.log("Zaterdag");
    break;
  case 7:
    console.log("Zondag");
    break;
}

// 3.4 Maak een variabele getal met de waarde 800. Toon drie zinnen:
//     800 is (niet) deelbaar door 3
//     800 is (niet) deelbaar door 5
//     800 is (niet) deelbaar door 3 en door 5
let getal = 800;

if (getal % 3 > 0) {
  console.log("800 is niet deelbaar door 3");
} else {
  console.log("800 is deelbaar door 3");
}

if (getal % 5 > 0) {
  console.log("800 is niet deelbaar door 5");
} else {
  console.log("800 is deelbaar door 5");
}

if (getal % 3 > 0 && getal % 5) {
  console.log("800 is niet deelbaar door 3 & 5");
} else {
  console.log("800 is deelbaar door 3 & 5");
}

// 3.5 Maak een variabele aantal. Toon "1 koffie" als aantal 1 is, en anders
//     bijvoorbeeld "3 koffies". Gebruik een ternary.
let aantal = 1;
let zin = aantal === 1 ? "koffie" : "koffies";

console.log(zin);
