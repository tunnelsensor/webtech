// js/script.js - oefening 4: lussen

// 4.1 Toon de getallen van 1 tot en met 100, elk op een eigen regel.
let regel1 = "";

for (let i = 0; i < 100; i++) {
  regel1 += i + 1 + " ";
}

console.log(regel1);

// 4.2 Toon alle veelvouden van 5 tot en met 100: 5, 10, 15, ...
let regel2 = "";

for (let i = 5; i < 101; i += 5) {
  regel2 += i + " ";
}

console.log(regel2);

// 4.3 De som van alle getallen onder 10 die een veelvoud zijn van 3 of van 5, is 23
//     (3 + 5 + 6 + 9). Bereken dezelfde som voor alle getallen onder 1000.
//     Toon: De som is ...
let som = 0;

for (let i = 3; i < 1000; i += 3) {
  som += i;
}

for (let i = 5; i < 1000; i += 5) {
  som += 5;
}

console.log(som);

// 4.4 FizzBuzz. Loop van 1 tot en met 100. Een veelvoud van 3 toont "Fizz",
//     een veelvoud van 5 toont "Buzz", een veelvoud van 3 en van 5 toont "FizzBuzz",
//     elk ander getal toont zichzelf.
let zin = "";

for (let i = 1; i < 101; i++) {
  zin += i;
  if (i % 3 === 0) zin += "Fizz";
  if (i % 5 === 0) zin += "Buzz";
  zin += " | ";
}

console.log(zin);
// 4.5 Je hebt 50 euro. Een koffie kost 3.2 euro. Koop koffies zolang je saldo
//     volstaat (while). Toon: ... koffies, nog ... euro over
let saldo = 50;
let aantalKoffies = 0;

while (saldo > 3.2) {
  saldo -= 3.2;
  aantalKoffies += 1;
  console.log(
    `${aantalKoffies} ${aantalKoffies === 1 ? "koffie" : "koffies"}, nog ${saldo} euro over`,
  );
}
