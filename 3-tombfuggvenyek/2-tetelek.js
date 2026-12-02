const x = [2, 6, 5, 1, 6, -2, 12, -1, 12, 6, -5, 7]; // 12 elem
console.log("Eredeti:", x);

function square(e) {
    return e * e;
}

// Function expression (anoním függvény)
const s = function (e) {
    return e * e;
}

// arrow function
const squareSum = (x, y) => x*x + y*y;
const s2 = e => e*e;

function isNegative(e) {
    return e < 0;
}



// ------------------------------------------------------
// 2015 - ES6

// 1. Másolás - Adjuk meg a számok négyzeteit!
// const squares = x.map(square);
const squares = x.map(e => e*e); // Select
console.log("Négyzetek:", squares);

// 2. Kiválogatás - Adjuk meg a negatív elemeket!
const negatives = x.filter(e => e < 0); // Where
console.log("Negatívak:", negatives);

// 3. Megszámolás - A 6-os számok száma!
const negativeCount = x.filter(e => e === 6).length; // Count
console.log("A 6-os elemek száma:", negativeCount);

// 4. Eldöntés - Van-e páros?
const anyEven = x.some(e => e % 2 === 0); // Any
console.log("Van-e páros:", anyEven);

// 5. Eldöntés (optimista) - Mindegyik páros?
const allEven = x.every(e => e % 2 === 0); // All
console.log("Mindegyik páros:", allEven);

// 6. Keresés
// a) Hol van az első negatív? Ha nincs, akkor a -1 helyen van.
// b) Mennyi az értéke? Ha nincs, akkor undefined.
const firstNegative = x.find(e => e < 0); // First
const firstNegativeIndex = x.findIndex(e => e < 0);
const lastNegative = x.findLast(e => e < 0); // !!! 2022 !!!
const lastNegativeIndex = x.findLastIndex(e => e < 0);
console.log("Első negatív (hely, érték):", firstNegativeIndex, firstNegative);
console.log("Utolsó negatív (hely, érték):", lastNegativeIndex, lastNegative);



// ------------------------------------------------------
// 7. Rendezzük az elemeket növekvő sorrendbe:
const sorted = x.toSorted((a, b) => a - b); // !!! 2023 !!!
console.log("Növekvő sorrend:", sorted);

function comparer(a, b) {
    if (a < b) return -100; // balra van az "a"
    if (a === b) return 0; // egyformák
    if (a > b) return 105; // jobbra van az "a"
}

// comparer(11, 101) -
// comparer(101, 101) 0
// comparer(101, 11) +
function comp(a, b) {
    return a - b;
}
// Comparer function: (a, b)-ről képez le -1, 0, 1 elemekre
// => - (balra), 0 (egyforma), + (jobbra)
// -1, ha a < b
// 0, ha a === b
// 1, ha a > b

// const evensFirst = x.toSorted(compare);
// Lőrinc magic
const evensFirst = x.toSorted((a, b) => Math.abs(a % 2) - Math.abs(b % 2) || a - b);
console.log("Párosak előre sorrend (Lőrinc magic):", evensFirst);
const evens = x.filter(e => e % 2 === 0).toSorted((a, b) => a - b);
const odds = x.filter(e => e % 2 !== 0).toSorted((a, b) => a - b);
const evensOdds = [...evens, ...odds];
console.log("Párosak, páratlanok:", evensOdds);

function compare(a, b) {
    if (a % 2 === 0 && b % 2 !== 0) return -1;
    if (a % 2 !== 0 && b % 2 === 0) return 1;
    return a - b;
}


// ------------------------------------------------------
// 8. Összegzés - Mennyi az elemek összege?
const sum = x.reduce((s, e) => s + e, 0);
console.log("Összeg:", sum);

// 9. Maximum kiválasztás
// a) Mennyi a legnagyobb elem?
// b) Hol van a legnagyobb?
// const maxValue = x.reduce((m, e) => Math.max(m, e), -Infinity);
const maxValue = x.reduce((m, e) => e > m ? e : m, -Infinity); // x[0]
// const maxIndex = x.findIndex(e => e === maxValue);
const maxIndex = x.indexOf(maxValue); // adott értékű elemet keresünk
const maxIndex2 = x.findLastIndex(e => e === maxValue); // findLastIndexOf
console.log("Maximum (első, utolsó, érték):", maxIndex, maxIndex2, maxValue);

const product = x.reduce((p, e) => p * e, 1);
console.log("Elemek szorzata:", product);

// ------------------------------------------------------
// Kiterjesztés (indexek)
// 10. Kiválogatás - Minden második elemet (páros indexűeket)
const evenPositions = x.filter((_, i) => i % 2 === 0);
console.log("Páros sorszámúak:", evenPositions);

// 11. Keresés - Adjuk meg az elsőt, aminek az értéke kisebb az indexénél
const firstBig = x.find((e, i) => e < i);
console.log("Értéke nagyobb, mint az indexe:", firstBig);

// 12. Írjuk ki a sorszámokat és az értékeket egymás mellé!
let i = 0;
for (const e of x) {
    console.log(`Index: ${i}, Érték: ${e}`);
    i++;
}
console.log();

x.forEach((e, i) => {
    console.log(`Index: ${i}, Érték: ${e}`);
});

// 13. Adjuk meg az elemeket! (Mindegyiket csak egyszer!)
console.log(x);
// Kiválogatjuk azokat az elemeket, amelyeknek ez az első előfordulása! (distinct)
const unique = x.filter((e, i) => x.indexOf(e) === i);
console.log("13. Egyedi elemek:", unique);
