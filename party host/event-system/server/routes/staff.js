const express = require('express');
const router = express.Router();

router.get('/info', (req, res)=>{
  res.json({role:'staff',actions:['viewTasks','updateStatus']});
});

module.exports = router;