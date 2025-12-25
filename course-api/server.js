const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = 5000;

app.use(express.json());

// REPLACE WITH YOUR ACTUAL MONGODB CONNECTION STRING
const uri = "mongodb+srv://Ahmad:a@cluster0.kkz60gy.mongodb.net/course-api?retryWrites=true&w=majority";

mongoose.connect(uri)
    .then(() => console.log('Successful Connection to MongoDB'))
    .catch((err) => console.log(err));

app.use('/courses', courseRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
