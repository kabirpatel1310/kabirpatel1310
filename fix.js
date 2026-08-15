const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');
let i = 0;
h.replace(/src="Images\/[^"]*"/g, m => console.log(++i, m));