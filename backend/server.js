const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/payment', (req, res) => {
  const { amount, currency, customerEmail, billingCountry, paymentMethod } = req.body;

  if (!amount || !currency || !customerEmail || !billingCountry || !paymentMethod) {
    return res.status(400).json({ error: 'Missing required payment fields.' });
  }

  const fraudScore = Math.min(100, Math.max(0, amount / 10 + (billingCountry !== 'US' ? 10 : 0)));
  const decision = fraudScore >= 60 ? 'review' : 'approve';

  return res.json({
    status: 'success',
    decision,
    fraudScore,
    explanation: 'This is a starter fraud detection sample. Integrate LLM for better risk reasoning.',
  });
});

app.listen(port, () => {
  console.log(`FraudGuard AI Pay backend running on http://localhost:${port}`);
});
