import app from './index';

const port = process.env.PORT || 8000;

// Codespaces-aware API URL: prefer Codespaces preview, fallback to localhost
if (process.env.CODESPACE_NAME && !process.env.API_URL) {
  process.env.API_URL = `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
} else if (!process.env.API_URL) {
  process.env.API_URL = `http://localhost:${port}`;
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log('API_URL =', process.env.API_URL);
});
