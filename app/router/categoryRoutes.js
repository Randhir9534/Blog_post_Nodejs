const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/categoryController');
const { auth } = require('../middleware/authMiddleware');


router.post('/add', auth, CategoryController.addCategory);
router.get('/with-posts', CategoryController.listWithPosts);

module.exports = router;