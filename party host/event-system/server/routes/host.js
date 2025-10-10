const express = require('express');
const router = express.Router();

router.get('/info', (req, res)=>{
  res.json({role:'host',actions:['viewGuests','sendInvites']});
});

module.exports = router;