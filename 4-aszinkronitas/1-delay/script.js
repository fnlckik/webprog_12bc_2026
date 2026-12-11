// Dátum függvények

const timestamp = Date.now() // number (UNIX timestamp) -> 1970 január 1. óta eltelt idő
const ww2 = new Date(1939, 8, 1); // hónap: 0..11
const morning = new Date("2026-12-11 05:00:00");
const christmas = new Date(2026, 11, 24);

// toLocaleString(), toLocaleTimeString(), toLocaleTimeString()
// new Date(now)
const now = new Date();
const hour = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();

const year = now.getFullYear();