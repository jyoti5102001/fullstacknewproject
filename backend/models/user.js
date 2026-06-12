const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true,
    },

    dob: {
        type: Date,
    },

    gender: {
        type: String,
        enum: ["male", "female", "other"],
        required: true,
    }
});

const UserModel = mongoose.model('Users', UserSchema);

module.exports = UserModel;