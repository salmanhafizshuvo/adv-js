require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectToDatabase } = require('./config/db');
const { ROLES } = require('./utils/roles');

const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const courseRoutes = require('./routes/courseRoutes');
const noticeRoutes = require('./routes/noticeRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },
});

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(morgan('dev'));

// Routes
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/notices', noticeRoutes);

// Socket.io
io.on('connection', (socket) => {
  // join room by role if provided
  socket.on('joinRole', (role) => {
    if (role && Object.values(ROLES).includes(role)) {
      socket.join(role);
    }
  });

  socket.on('announce', ({ message, audience }) => {
    const target = audience && audience !== 'all' ? audience : undefined;
    if (target) io.to(target).emit('announcement', { message, audience: target, ts: Date.now() });
    else io.emit('announcement', { message, audience: 'all', ts: Date.now() });
  });

  socket.on('chat', (payload) => {
    io.emit('chat', { ...payload, ts: Date.now() });
  });
});

const PORT = process.env.PORT || 5000;
connectToDatabase(process.env.MONGO_URI)
  .then(() => {
    server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    console.error('DB connection error', err);
    process.exit(1);
  });
