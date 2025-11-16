// server.js
const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('.')); // serve index.html from same folder

// in-memory seat state, 0 = available, 1 = occupied
let seats = { "1": 0, "2": 0, "3": 0 };

app.get('/update', (req, res) => {
  // example: /update?seat=1&state=1
  const seat = req.query.seat;
  const state = parseInt(req.query.state, 10);
  if (seat && (state === 0 || state === 1)) {
    seats[seat] = state;
    console.log(`Seat ${seat} updated -> ${state}`);
    return res.json({ ok: true, seats });
  } else {
    return res.status(400).json({ ok: false, message: 'bad params' });
  }
});

app.get('/status', (req, res) => {
  res.json({ seats });
});

app.listen(port, () => {
  console.log(`Seat server running: http://localhost:${port}`);
});
