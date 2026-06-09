const PostModel = require('../models/post.js');

const createPost = async (req, res) => {
    try{
        const {title, description} = req.body;

        const post = new PostModel({
            title,
            description,
            user: req.user._id
        });
        await post.save();
        res.status(201).json({message: 'post created successfully', success: true});
    } catch (error) {
        res.status(500).json({
            message: 'Internal Server Error',
         success: false});
    }
};

const getAllPosts = async (req, res) => {
    try{

        const posts = await PostModel.find().populate('user', 'name email');
        res.status(200).json({
            success: true,
            posts
        });
    } catch (error) {
        res.status(500).json({
            message: 'Internal Server Error',
         success: false
        });
    }
};

const getMyPosts = async (req, res) => {
    
    try{
        const posts = await PostModel.find({
            user:req.user._id
        });

        res.status(200).json({
            success:true,
            posts
        });
    } catch (error){
        res.status(500).json({
            success:false
        });
    }
};

const updatePost = async (req, res) => {

    try {

        const post = await PostModel.findById(req.params.id);

        if(!post){
            return res.status(404).json({
                message: 'Post not found',
                success:false
                      
            });
        }
        if(post.user.toString()!== req.user._id){
            
            return res.status(403).json({
                message: 'you can update only own post',
                success:false
            });
        }

        const updatedPost = await PostModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true }
        );

        res.status(200).json({
            message: 'Post updated successfully',
            success:true,
            updatedPost
        });
    } catch (error){
        res.status(500).json({
            success:false
        });
    }
};

const deletePost = async (req, res) => {

    try {

        const post = await PostModel.findById(req.params.id);

        if(!post){
            return res.status(404).json({
                message:'Post not found',
                success:false
            });
        }

        if(post.user.toString()!== req.user._id){
            return res.status(403).json({
                message: 'you can delete only your own post',
                success:false
            });
        }

        await PostModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: 'Post deleted successfully',
            success:true
        });
    } catch (error){
        res.status(500).json({
            success:false
        });
    }
    
};

module.exports = {
    createPost,
    getAllPosts,
    getMyPosts,
    updatePost,
    deletePost
}


    