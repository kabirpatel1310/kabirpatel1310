const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');

// Fix line 711: Chess AI card thumbnail
h = h.replace(
  '<img src="Images/1.jpeg" alt="Chess AI"',
  '<img src="Images/chess ai.png" alt="Chess AI"'
);

// Fix line 861: EduManage mini 8
h = h.replace(
  '<img src="Images/chess ai.png" alt="Class Report">',
  '<img src="Images/8.png" alt="Class Report">'
);

// Fix line 874: EduManage detail slot 1
h = h.replace(
  '<img src="Images/chess ai.png" alt="Admin Dashboard"',
  '<img src="Images/1.jpeg" alt="Admin Dashboard"'
);

// Fix line 890: EduManage detail slot 2
h = h.replace(
  '<img src="Images/1.jpeg" alt="Students"',
  '<img src="Images/2.png" alt="Students"'
);

// Fix line 1078: Chess AI mini thumbnail
h = h.replace(
  '<img src="Images/8.png" alt="Chess AI">',
  '<img src="Images/chess ai.png" alt="Chess AI">'
);

fs.writeFileSync('index.html', h);
console.log('Done!');