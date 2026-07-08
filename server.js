import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import path from 'path';
import session from 'express-session';
import cors from 'cors';
import routes from './src/routes.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors({
  origin: true,
  credentials: true
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure session
app.use(session({
  secret: process.env.SESSION_SECRET || 'royal-water-secret-key-9988',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000,
    secure: false 
  }
}));

// Serve static assets from public/ (brochures, mock assets)
app.use(express.static(path.join(__dirname, 'public')));

// Mount API routes
app.use('/api', routes);

// Serve React static build from dist/
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback all other GET requests to React App index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

// Start listening
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`Royal Water Project API running at:`);
  console.log(`http://localhost:${PORT}`);
  console.log(`==================================================`);
});
