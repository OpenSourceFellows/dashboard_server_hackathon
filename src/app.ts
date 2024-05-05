import 'dotenv/config';
import express from 'express';
import connectToDB from '@db/client.ts';

const app = express();

try {
  await connectToDB();
} catch (error) {
  console.error(error);
}

const port = process.env.PORT;

app.get('/', (_req, res) => {
  res.status(200).json({ msg: 'yeah boi' }).end();
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
