const fs = require('fs');

//aca leemos el archivo readme.md con fs.readFileSync
const data = fs.readFileSync('README.md','utf-8');

//aca remplazamos palabra de reac con angular
const newData = data.replace(/React/ig,'Angular');

//aca creamos nuevo archivo con la nueva palabra de angular con fs.writeFileSync
fs.writeFileSync('README-Angular.md',newData);

console.log(data);
