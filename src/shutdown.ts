import type http from 'http';

async function shutdown(server: http.Server) {
  server.close(async (err) => {
    if (err) {
      console.error('An error occurred during shutdown', err);
      return process.exit(1);
    }

    process.exit(0);
  });
}

export default shutdown;
