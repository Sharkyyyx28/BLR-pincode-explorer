const express = require('express');
const cors = require('cors');
const data = require('./data.json');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/search', (req, res) => {
  const query = String(req.query.q ?? '').trim().toLowerCase();

  if (!query) {
    res.json([]);
    return;
  }

  const results = data.filter(item => {
    const area = String(item.area ?? '').toLowerCase();
    const pincode = String(item.pincode ?? '').toLowerCase();

    return area.includes(query) || pincode.includes(query);
  });

  res.json(results);
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));