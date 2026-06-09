const router = require('express').Router();

const authMiddleware= require('../middlewares/AuthMiddleware');

const {
        createPost, 
        getAllPosts,
        getMyPosts,
        updatePost,
        deletePost
} = require('../controllers/PostController');

router.post('/create', authMiddleware, createPost);
router.get('/allpost',authMiddleware, getAllPosts);
router.get('/mypost', authMiddleware,getMyPosts);
router.put('/update/:id', authMiddleware,updatePost);
router.delete('/delete/:id',authMiddleware, deletePost);

module.exports = router;