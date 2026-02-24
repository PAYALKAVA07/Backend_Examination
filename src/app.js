const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const AuthRoutes = require('./routes/AuthRoute');    
const UserRoutes = require('./routes/UserRoute');
const TicketRoutes = require('./routes/TicketRoute');
const CommentRoutes = require('./routes/CommentRoute');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', AuthRoutes);
app.use('/users', UserRoutes);
app.use('/tickets', TicketRoutes);
app.use('/comments', CommentRoutes);

module.exports = app;