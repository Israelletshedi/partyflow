# Event System — Starter Scaffold

This is a minimal scaffold for a host–staff event system. It includes static front-end pages and a tiny Node/Express server to serve the `public` folder.

Quick start (requires Node.js):

1. cd into the project folder:

   cd "c:\Users\israe\OneDrive\Desktop\party host\event-system"

2. Install deps and run:

   npm init -y
   npm install express
   node server/server.js

Open http://localhost:3000/login.html

Test accounts (development):
- username: host1  password: password  (role: host)
- username: staff1 password: password  (role: staff)

Notes:
- The project uses JSON files under `server/data/` for lightweight persistence in this scaffold.
- For production, replace JSON storage with a proper database and remove the development password fallback.
