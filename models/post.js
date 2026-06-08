const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    tirle:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
});
const PostModel = mongoose.model('Posts',UserSchema);
module.exports = PostModel;