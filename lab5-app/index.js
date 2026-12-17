const express = require('express');
const app = express();
const port = 3000;

// [ช่องโหว่ SAST/Code Smell]
var secretKey = 'my-insecure-key'; 

// [ช่องโหว่ Security (Insecure Function)]
app.get('/safe-api', (req, res) => {
  const user_input = escapeHtml(req.query.data);
  res.send(`Data received safely: ${user_input}`);
});

app.get('/', (req, res) => {
  res.send('Hello DevSecOps World!!');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
module.exports = app; // ให้ Jest + supertest เรียกใช้ app ได้
