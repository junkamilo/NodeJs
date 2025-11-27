const fs = require("fs");

// Leemos el archivo README.md
const data = fs.readFileSync("README.md", "utf-8");

// Dividir por palabras usando regex (evita signos y saltos)
const words = data.toLowerCase().match(/\b\w+\b/g) || [];

const totalWords = words.length;
const reactWords = words.filter((word) => word === "react").length;

console.log(`Palabras en total: ${totalWords}`);
console.log(`Palabras "react": ${reactWords}`);
