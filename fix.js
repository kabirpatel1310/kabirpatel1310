const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');
const imgs = ['Images/1.jpeg','Images/2.png','Images/3.png','Images/4.png','Images/5.png','Images/6.png','Images/7.png','Images/8.png','Images/chess ai.png'];
let i = 0;
h = h.replace(/src="data:image\/[^"]*"/g, () => `src="${imgs[i++ % imgs.length]}"`);
fs.writeFileSync('index.html', h);
console.log('Done! Replaced ' + i + ' images.');