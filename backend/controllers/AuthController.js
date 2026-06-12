const UserModel = require('../models/user.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
    try {
        const {name, email, password,dob,gender } = req.body;
        const user = await UserModel.findOne({email});
        if(user){
            return res.status(409).json({message: 'user already exists with this email ,please login',
                success: false
            });
        }

        const userModel = new UserModel({
            name,
            email,
            password,
            dob,
            gender
        });
        userModel.password = await bcrypt.hash(password, 10);
        await userModel.save();
        res.status(201).json({message: 'user created successfully', success: true});
    } catch (error) {
        console.error('Error in signup:', error);
        res.status(500).json({message: 'error occurred while signing up'});
        
    }
};

const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(404).json({message: 'user not found with this email, please signup',
                success: false
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({message: 'invalid credentials', success: false});
        }

        const jwtToken = jwt.sign({email:user.email, _id:user._id}, process.env.JWT_SECRET, {expiresIn: '24h'});
        
        res.status(200).json({message: 'login successful', token: jwtToken, email: user.email, name: user.name, success: true});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'error occurred while logging in'});
    }
};

module.exports = {
    signup,
    login
};