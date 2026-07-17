# Node.js Practice Project

This practice project is a simple starting window for learning Node.js with a payment API.

## What is included

- `src/index.js`: Express server setup
- `src/routes/payment.js`: Simple payment endpoints
- `.env`: environment configuration

## Scripts

- `npm install`
- `npm run dev` - start the server with nodemon
- `npm start` - run the server normally

## Endpoints

- `GET /` - health check
- `GET /api/payments` - list in-memory payments
- `GET /api/payments/:id` - fetch a payment by id
- `POST /api/payments` - create a payment record

## Example request

```bash
curl -X POST http://localhost:4000/api/payments \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "USD", "cardHolder": "Alice"}'
```

## Next practice steps

1. Add validation for `amount` and `currency`
2. Add a `payment status` update endpoint
3. Connect to SQL Server using `mssql`
4. Add a simple fraud scoring stub
5. Extend the API with AI/LLM-based risk comments
