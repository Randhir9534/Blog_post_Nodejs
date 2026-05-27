const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./app/router/authRoutes');
const categoryRoutes = require('./app/router/categoryRoutes');
const postRoutes = require('./app/router/posttRoutes');
const path = require('path');
const bodyParser = require('body-parser');
const connectDb = require('./app/config/db');

dotenv.config();
const app = express();
connectDb()


// static
app.use('uploads',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads'))
// set body parser
app.use(express.json({
    limit:'50mb',
    extended:true
}));
app.use(express.urlencoded({extended:true}))

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/posts', postRoutes);

// Server
const PORT = 6009;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
