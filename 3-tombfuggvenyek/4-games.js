const games = [
    { title: "Baldur's Gate III", price: 59.99, multiplayer: true },
    { title: "Starfield", price: 59.99, multiplayer: false },
    { title: "Cyberpunk 2077", price: 34.99, multiplayer: false },
    { title: "The Sims 4", price: 0.00, multiplayer: false },
    { title: "Fortnite", price: 0.00, multiplayer: true },
    { title: "Counter-Strike 2", price: 0.00, multiplayer: true },
    { title: "League of Legends", price: 0.00, multiplayer: true },
    { title: "Hades II", price: 24.99, multiplayer: false },
    { title: "Diablo IV", price: 69.99, multiplayer: true },
    { title: "Apex Legends", price: 0.00, multiplayer: true },
    { title: "Call of Duty: Modern Warfare III", price: 69.99, multiplayer: true },
    { title: "Assassin's Creed Mirage", price: 49.99, multiplayer: false },
    { title: "Rainbow Six Siege", price: 19.99, multiplayer: true },
    { title: "Far Cry 6", price: 29.99, multiplayer: true },
    { title: "The Elder Scrolls V: Skyrim", price: 39.99, multiplayer: false },
    { title: "Fallout 76", price: 39.99, multiplayer: true },
    { title: "Overwatch 2", price: 0.00, multiplayer: true },
    { title: "Hogwarts Legacy", price: 59.99, multiplayer: false },
    { title: "World of Warcraft: Dragonflight", price: 49.99, multiplayer: true },
    { title: "Tom Clancy's Ghost Recon Breakpoint", price: 19.99, multiplayer: true }
];

console.log("F1:", games.filter(g => g.price >= 50 && g.price <= 70));

console.log("F2:", games.filter(g => g.title.split(" ").length > 2).length);
// console.log("F2:", games.reduce((count, g) => g.title.split(" ").length > 2 ? count+1 : count, 0));

// Minden játék legfeljebb 60 euro
console.log("F3:", games.every(g => g.price <= 60));
// console.log("F3:", !games.some(g => g.price > 60));

console.log("F4:", games.reduce((m, g) => m.price < g.price ? g : m, games[0]));

console.log("F5:", games.find(g => g.price === 0 && g.multiplayer).title);

const fc = games.find(g => g.title === "Far Cry 6");
console.log("F6:", games.find(g => g.price > fc.price && !g.multiplayer));

// Milyen irányba kell legyen g1 (első paraméter) a g2-höz (második paraméter) képest?
// - -> balra
// 0 -> mindegy
// + -> jobbra
function comparer(g1, g2) {
    if (g1.title.length === g2.title.length) return 0;
    if (g1.title.length < g2.title.length) return -1;
    return 1;
}
// console.log("F7:", games.toSorted(comparer).map(g => g.title));
// (a, b) => a - b
// x^2 - 2x = 0
console.log("F7:", games.toSorted((g1, g2) => g1.title.length - g2.title.length).map(g => g.title));

// Átlag? (nincs Average)
// Sum / Count
// reduce, filter + length
const sum = games.reduce((s, g) => s + g.price, 0);
const count = games.filter(g => g.price > 0).length;
console.log("F8:", (sum / count).toFixed(0)+"€");

function cf(g1, g2) {
    if (g1.multiplayer) return -1;
    if (g2.multiplayer) return 1;
    return 0;
}
console.log("F9:", games.toSorted(cf).map(g => ({title: g.title, price: g.price})));
// console.log("F9:", games.toSorted((g1, g2) => g2.multiplayer - g1.multiplayer));

console.log("F10:", games.map((g, i) => ({title: g.title, multibefore: games.filter((g2, j) => j < i && g2.multiplayer).length})));
