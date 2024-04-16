import 'dotenv/config'
import express from 'express';

const app = express();

const port = process.env.PORT;

if (!port) throw new Error('ENV ERROR: No port configured!')

app.get('/', (_req, res) => {
  res.status(200).json({ msg: 'yeah boi' }).end()
})

app.listen(port, () => {
  return console.log(`Listening on port ${port}`)
})
