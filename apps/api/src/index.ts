import express from 'express';

const app = express();
const port = Number(process.env.API_PORT ?? 4000);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', phase: 1, service: 'lis-api' });
});

app.listen(port, () => {
  console.log(`[lis-api] Phase 1 listening on :${port}`);
});
