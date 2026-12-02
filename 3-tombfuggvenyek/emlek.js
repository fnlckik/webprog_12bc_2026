const x = [5, 3, 0, -2, 1];

// Sorozatszámítás
function sum(x, k) {
    let s = k; // Kezdőérték
    for (const e of x) {
        s = s + e; // Eddigi összegből + aktuális elemből hogyan számoljuk az újat?
    }
    return s;
}

// if (e > m) {
//     m = e;
// }
function max(x, k) {
    let m = k; // Kezdőérték
    for (const e of x) {
        m = e > m ? e : m; // Eddigi maximumból + aktuális elemből hogyan számoljuk az újat?
    }
    return m;
}

console.log(sum(x, 0));
console.log(max(x, x[0]));
