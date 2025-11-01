const express = require('express');
const router = express.Router();

// Example route — you can expand later
router.get('/', (req, res) => {
  res.send('User route working!');
});

module.exports = router;
