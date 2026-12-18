// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
const voornaam = "Senne";
const achternaam = "Tilkin";
let woonplaats = "Kontich";

console.log(
  `Hallo, ik ben ${voornaam} ${achternaam} en ik woon in ${woonplaats}.`,
);

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
const urenInEenDag = 24;
const dagenInEenJaar = 365;
let urenInEenJaar = urenInEenDag * dagenInEenJaar;

console.log(urenInEenJaar);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
const JarenInDecenium = 10;
let MinutenInDecenium = JarenInDecenium * dagenInEenJaar * urenInEenDag * 60;

console.log(MinutenInDecenium);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
const leeftijd = 18;
let secondenOud = 18 * dagenInEenJaar * urenInEenDag * Math.pow(60, 2);

console.log(`Ik ben ongeveer ${secondenOud} seconden oud.`);

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
console.log(`Wie 912000000 seconden oud is, is ${912000000 / 60 / 60 / 24 / 365} jaar.
`);
// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
let basisInCm = 2;
let hoogteInCm = 3;

console.log(`De oppervlakte is ${basisInCm * hoogteInCm} cm²`);
console.log(`De oppervlakte is ${basisInCm * 2 + hoogteInCm * 2} cm`);
// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
const koffieKost = 3.2;
let aantalKoffies = 3;

let totaal = koffieKost * aantalKoffies;

console.log(totaal.toFixed(2));
console.log(`Totaal: ${totaal.toFixed(2)} euro`);

// 2.8 Een string heeft eigenschappen en methods.
const zin =
  "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
console.log(zin.length);
//     Toon alleen het stuk "French artist" (slice).
console.log(zin.slice(zin.indexOf("French"), zin.indexOf("famous")));
//     Toon de zin met "famous" vervangen door "known".
console.log(zin.replace("famous", "known"));
//     Toon de zin in hoofdletters.
console.log(zin.toUpperCase());
//     Toon of het woord "dance" in de zin staat.
console.log(zin.includes("dance"));
