const express = require('express');
const router = express.Router();
const PostController = require('../controllers/postController');
const { auth } = require('../middleware/authMiddleware');

router.post('/add', auth, PostController.create);
router.put('/edit/:id', auth, PostController.update);
router.delete('/delete/:id', auth, PostController.remove);
router.get('/top-liked', PostController.topLiked);

module.exports = router;