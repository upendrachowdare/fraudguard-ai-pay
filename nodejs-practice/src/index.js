import express from 'express';
import dotenv from 'dotenv';
import paymentRouter from './routes/payment.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use('/api/payments', paymentRouter);

app.get('/', (req, res) => {
  res.send({ message: 'AI Payment Practice API is running' });
});

app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});
