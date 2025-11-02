const express = require('express');
const router = express.Router();
const { testtestcheck } = require('../routes/testroute');

router.post('/check', testcheck);
module.exports = router;