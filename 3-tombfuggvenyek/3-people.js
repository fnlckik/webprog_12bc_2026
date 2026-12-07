const people = [
    { name: "Dani", age: 47 },
    { name: "Kata", age: 31 },
    { name: "Laci", age: 18 },
    { name: "Béla", age: 62 },
    { name: "Anikó", age: 24 },
    { name: "Gábor", age: 39 },
    { name: "Eszter", age: 28 },
    { name: "János", age: 52 },
    { name: "József", age: 24 },
    { name: "Tibor", age: 38 },
    { name: "Réka", age: 24 },
    { name: "Ákos", age: 29 }
];

// F1
console.log("F1:", people.find(p => p.age < 20));

// F2 - Hány 40 év alatti ember van?
const count = people.filter(e => e.age < 40).length;
console.log("Ennyi 40 év alatti ember van:", count);

// F3 - Igaz-e, hogy nincs olyan ember, akinek a neve 6 karakternél hosszabb?
// Igaz-e, hogy minden ember a neve legfeljebb 6 karakter.
// const vanE = people.some(e => e.name > 6);
// console.log("Igaz-e:", !vanE);
console.log("F3:", people.every(p => p.name.length <= 6));

// F4 - Rendezd az embereket életkor szerint növekvő sorrendbe!
const novekvoSorrend = people.toSorted((e, f) => e.age - f.age);
console.log("Növekvő sorrend:", novekvoSorrend);

// F5 - Mennyi az átlagos életkor?
const atlag = people.reduce((s, p) => s + p.age, 0) / people.length;
console.log("Az átlag életkor:", atlag.toFixed(2));

// F6
// filter <=> Where
// map <=> Select
console.log("F6:", people.filter(p => p.age > atlag).map(p => p.name));
// people.filter(p => p.age > atlag).map(p => p.name).forEach(e => console.log(e));

// F7
console.log("F7:", people.findLast(p => p.name[0] === 'J').name);

// Kitekintés (2 éves feladat)
console.log("Thanos megszerezte az idő követ:", people.map(p => ({"name": p.name, "age": p.age + 2})));

// F8
console.log("F8:", people.reduce((m, p) => p.age > m.age ? p : m, people[0]));

// F9
// console.log("F9:", people.filter(p => people.filter(e => e.age === p.age).length >= 2));
// console.log("F9:", people.filter(p => people.filter(e => e !== p).some(e => e.age === p.age)));
console.log("F9:", people.filter(p => people.some(e => e !== p && e.age === p.age)));

// F10
console.log("F10:", people.filter(p => p.name.toLowerCase().includes("a")).map(p => p.name));
// console.log("F10:", people.filter(p => p.name.toLowerCase().split("").some(c => c === 'a')).map(p => p.name));
