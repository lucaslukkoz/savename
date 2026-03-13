import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import sequelize from './config/database';

const PORT = process.env.PORT || 3001;

async function start() {
  await sequelize.authenticate();
  console.log('Database connection established.');

  await sequelize.sync();
  console.log('Models synchronized.');

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
