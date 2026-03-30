import app from './src/app.js';
import dotenv from 'dotenv';
dotenv.config();
import connectToDb from './src/config/db.js';
import { generatePlanner } from './src/services/ai.services.js';
// generatePlanner()

connectToDb()

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});