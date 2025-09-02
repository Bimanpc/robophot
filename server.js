// npm i express cors
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

app.post('/api/llm-optimize', async (req, res) => {
  const { prompt } = req.body || {};
  // Replace this with your LLM call that maps prompt -> settings
  // For now, return a fixed cinematic look:
  res.json({
    exposure: 0.1,
    contrast: 130,
    saturation: 115,
    temperature: 12,
    tint: 0,
    blur: 0
  });
});

app.listen(3000, () => console.log('LLM optimizer API on http://localhost:3000'));
