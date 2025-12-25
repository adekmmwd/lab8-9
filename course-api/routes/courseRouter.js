const express = require('express');
const router = express.Router();
const Courses = require('../models/Course');

// 1. CREATE a new course
router.post('/', async (req, res) => {
    try {
        const newCourse = await Courses.create(req.body);
        res.status(201).json(newCourse);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. READ all courses
router.get('/', async (req, res) => {
    try {
        const allCourses = await Courses.find();
        res.json(allCourses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. UPDATE a course by ID
router.put('/:id', async (req, res) => {
    try {
        const updatedCourse = await Courses.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.json(updatedCourse);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. DELETE a course by ID
router.delete('/:id', async (req, res) => {
    try {
        await Courses.findByIdAndDelete(req.params.id);
        res.json({ message: 'Course deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
