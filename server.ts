import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const { default: handler } = await import('./src/api/send-email.ts');

const app = express();
const port = Number(process.env.SERVER_PORT) || 3001;
const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';

app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.options('/api/send-email', (_req, res) => res.sendStatus(204));
app.post('/api/send-email', handler);

app.listen(port, () => {
  console.log(`Email server listening on http://localhost:${port}`);
});
