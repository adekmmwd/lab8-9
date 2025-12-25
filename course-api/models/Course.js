const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: String,
    description: String,
    instructorName: String,
    price: Number,
    category: String,
    studentsEnrolled: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Courses', courseSchema);
