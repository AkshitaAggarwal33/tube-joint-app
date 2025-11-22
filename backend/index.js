require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

const connectDb = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));

// DB connect
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://akshitaaggarwal2004_db_user:tube-joint-2025@cluster3.ldmuf04.mongodb.net/?appName=Cluster3';
connectDb(MONGO_URI);

// routes
const projectsRouter = require('./routes/projects');
app.use('/api/projects', projectsRouter);

// health
app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date() }));

// static (optional) — expose docs folder if you want
app.use('/docs', express.static(path.join(__dirname, '..', 'docs')));

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});
