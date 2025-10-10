const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const eventsFile = path.join(__dirname, '..', 'data', 'events.json');
function readJSON(file){ try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch(e){return []}}
function writeJSON(file,data){ fs.writeFileSync(file,JSON.stringify(data, null, 2),'utf8'); }

// list events
router.get('/', (req, res)=>{
  const events = readJSON(eventsFile);
  res.json(events);
});

// create event (simple)
router.post('/', express.json(), (req, res)=>{
  const events = readJSON(eventsFile);
  const id = (events.length?events[events.length-1].id+1:1);
  const ev = { id, title: req.body.title, description: req.body.description || '', date: req.body.date || null, host_id: req.body.host_id || null };
  events.push(ev);
  writeJSON(eventsFile, events);
  res.status(201).json(ev);
});

module.exports = router;