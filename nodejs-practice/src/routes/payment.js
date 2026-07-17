import express from 'express';
const router = express.Router();

const payments = [];

router.post('/', (req, res) => {
  const { amount, currency, cardHolder } = req.body;
  if (!amount || !currency || !cardHolder) {
    return res.status(400).json({ error: 'amount, currency, and cardHolder are required' });
  }

  const newPayment = {
    id: payments.length + 1,
    amount,
    currency,
    cardHolder,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  payments.push(newPayment);
  return res.status(201).json(newPayment);
});

router.get('/', (req, res) => {
  res.json(payments);
});

router.get('/:id', (req, res) => {
  const payment = payments.find(p => p.id === Number(req.params.id));
  if (!payment) {
    return res.status(404).json({ error: 'Payment not found' });
  }
  return res.json(payment);
});

export default router;
