import 'dotenv/config';
import express from 'express';
import validateConfig from '@/config/config-check.ts';

const app = express();

validateConfig();

const port = process.env.PORT;

app.get('/', (_req, res) => {
  res.status(200).json({ msg: 'yeah boi' }).end();
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
