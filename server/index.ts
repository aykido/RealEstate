import express from 'express';
import { api } from './routes';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 5555;

// Middleware for parsing JSON bodies
app.use(express.json());

// API routes
app.use('/api', api);

// --- Production Setup ---
// Serve static files from the React app build directory
const buildPath = path.join(__dirname, '..', 'client');
app.use(express.static(buildPath));

// The "catchall" handler: for any request that doesn't match one above,
// send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});
// --------------------

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});