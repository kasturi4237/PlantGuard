const express = require('express');
const diseaseLibrary = require('../data/diseaseLibrary');

const router = express.Router();

router.get('/', (req, res) => {
  const { search, crop, cause } = req.query;
  let results = diseaseLibrary;

  if (search) {
    const s = search.toLowerCase();
    results = results.filter(d =>
      d.name.toLowerCase().includes(s) ||
      d.crops.some(c => c.toLowerCase().includes(s)) ||
      d.cause.toLowerCase().includes(s)
    );
  }
  if (crop) results = results.filter(d => d.crops.some(c => c.toLowerCase().includes(crop.toLowerCase())));
  if (cause) results = results.filter(d => d.cause.toLowerCase() === cause.toLowerCase());

  res.json({ diseases: results });
});

router.get('/:id', (req, res) => {
  const disease = diseaseLibrary.find(d => d.id === req.params.id);
  if (!disease) return res.status(404).json({ message: 'Disease not found' });
  res.json({ disease });
});

module.exports = router;
