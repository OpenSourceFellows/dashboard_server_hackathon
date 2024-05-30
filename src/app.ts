import 'dotenv/config';
import express from 'express';
import { connectToDB } from '@db/client.ts';

const app = express();

try {
  await connectToDB();
} catch (error) {
  console.error(error);
  throw error;
}

const port = process.env.PORT;

app.get('/', async (_req, res) => {
  return res.status(200).json({ msg: 'yeah boi' }).end();
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
