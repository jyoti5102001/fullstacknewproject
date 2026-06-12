const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const authRouter = require('./routes/AuthRouter');
const connectDB = require('./models/db');
const postRouter = require('./routes/PostRouter');
const errorHandler = require('./middlewares/ErrorHandler');


const PORT = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Backend Running');
});

app.use('/api/auth', authRouter);
app.use('/api/auth', postRouter);
app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});