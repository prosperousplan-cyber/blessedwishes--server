// server.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Basic homepage route
app.get('/', (req, res) => {
  res.send('BlessedWishes Webhook Server is live');
});

// PayPal webhook route
app.post('/paypal-webhook', (req, res) => {
  console.log('Received PayPal webhook event:');
  console.log(req.body);

  // TODO: Add PayPal verification logic later.
  res.sendStatus(200);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
