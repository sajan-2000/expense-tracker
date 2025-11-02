import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// LOAD ENV VARS FIRST ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '.env');

const result = dotenv.config({ path: envPath });
if (result.error) {
  console.error('❌ FATAL ERROR: .env file not found. Please create one.');
  process.exit(1); 
}


import express from 'express';
import cors from 'cors';
import { connectDB, initializeSchemas } from './src/config/db.js';
import apiRouter from './src/routes/api/index.js';
import { errorHandler } from './src/middleware/errorHandler.js';


const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());

await connectDB();
await initializeSchemas();

app.use('/api/v1', apiRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});