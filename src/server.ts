// App entrypoint
import 'dotenv/config';
import app from '@/app.ts';
import { connectToDB } from '@db/client.ts';
import shutdown from './shutdown.ts';

let pool;
try {
  pool = await connectToDB();
} catch (error) {
  console.error(error);
  throw error;
}

const port = process.env.PORT;

const server = app.listen(port, () => {
  console.log(`Amplify started on port ${port}`);
});

// These listeners will shut the app down gracefully.
// This is important in not only our deployment environments,
// but also to prevent Jest from exiting with dangling app handles.
process.on('SIGTERM', async () => {
  console.log('Received SIGTERM. Starting shutdown routine.');
  await shutdown(server, pool);
});

process.on('SIGINT', async () => {
  console.log('Received SIGINT. Starting shutdown routine.');
  await shutdown(server, pool);
});
