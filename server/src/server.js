import 'dotenv/config';
import process from 'node:process';
import app from './app.js';
import { prisma } from './db/prisma.js';
import { pool } from './db/pool.js';

const port = Number(process.env.PORT) || 3001;

const server = app.listen(port, () => {
  console.log(`Camp J Homes API listening on port ${port}`);
});

const shutdown = (signal) => {
  console.log(`${signal} received. Closing the API server...`);

  server.close(async (error) => {
    if (error) {
      console.error('Error while closing the API server:', error.message);
      process.exitCode = 1;
    }

    try {
      await prisma.$disconnect();
    } catch (disconnectError) {
      console.error('Error while disconnecting Prisma:', disconnectError.message);
      process.exitCode = 1;
    }

    try {
      await pool.end();
    } catch (poolError) {
      console.error('Error while closing PostgreSQL pool:', poolError.message);
      process.exitCode = 1;
    }
  });
};

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
