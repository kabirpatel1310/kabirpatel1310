const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');

const correct = [
  'Images/1.jpeg',      // EduManage thumbnail
  'Images/1.jpeg',      // EduManage mini 1
  'Images/2.png',       // EduManage mini 2
  'Images/3.png',       // EduManage mini 3
  'Images/4.png',       // EduManage mini 4
  'Images/5.png',       // EduManage mini 5
  'Images/6.png',       // EduManage mini 6
  'Images/7.png',       // EduManage mini 7
  'Images/8.png',       // EduManage mini 8
  'Images/chess ai.png',// Chess AI thumbnail
  'Images/chess ai.png',// Chess AI gallery image
  'Images/1.jpeg',
  'Images/2.png',
  'Images/3.png',
  'Images/4.png',
  'Images/5.png',
  'Images/6.png',
  'Images/7.png',
  'Images/8.png',
  'Images/chess ai.png',
];

let i = 0;
h = h.replace(/src="Images\/[^"]*"/g, () => `src="${correct[i++]}"`);
fs.writeFileSync('index.html', h);
console.log('Done!');