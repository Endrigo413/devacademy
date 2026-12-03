const express = require('express');
const controller = require('../controllers/course-controller');

const router = express.Router();
router.get('/', controller.listCourses);
router.get('/:slug', controller.getCourse);

module.exports = router;
