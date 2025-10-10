const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const tasksFile = path.join(__dirname, '..', 'data', 'tasks.json');
function readJSON(file){ try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch(e){return []}}
function writeJSON(file,data){ fs.writeFileSync(file,JSON.stringify(data, null, 2),'utf8'); }

// list tasks (optionally filter by staff_id)
router.get('/', (req, res)=>{
  const tasks = readJSON(tasksFile);
  const staff = req.query.staff_id;
  if(staff) return res.json(tasks.filter(t=>String(t.staff_id)===String(staff)));
  res.json(tasks);
});

// mark complete
router.post('/:id/complete', express.json(), (req, res)=>{
  const tasks = readJSON(tasksFile);
  const id = Number(req.params.id);
  const idx = tasks.findIndex(t=>t.id===id);
  if(idx===-1) return res.status(404).json({error:'not found'});
  tasks[idx].status = 'completed';
  writeJSON(tasksFile, tasks);
  res.json(tasks[idx]);
});

module.exports = router;