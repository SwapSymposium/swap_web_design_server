const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
dotenv.config();

// --------------------------------------------------------------------------------------------------------------

const app = express();
app.use(express.json());
connectDB();

// --------------------------------------------------------------------------------------------------------------

const userRoutes = require('./routes/userRoutes');

// --------------------------------------------------------------------------------------------------------------

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
}));

// --------------------------------------------------------------------------------------------------------------

app.use('/api/user', userRoutes)

// --------------------------------------------------------------------------------------------------------------


const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// --------------------------------------------------------------------------------------------------------------