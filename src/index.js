import express from 'express';

const app = express();

// simple health endpoint
app.get('/healthz', (_req, res) => res.json({ service: 'gateway', status: 'running' }));

// a demo route (pretend this is your API gateway root)
app.get('/', (_req, res) => res.send('gateway service'));

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => console.log(`gateway listening on ${PORT}`));
