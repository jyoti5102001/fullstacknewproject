const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
     user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Users',
            required:true
        }
    
});
const PostModel = mongoose.model('Posts',UserSchema);
module.exports = PostModel;