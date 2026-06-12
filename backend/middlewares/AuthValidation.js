const Joi = require('joi');

const signupValidation = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(3).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required(),
        dob: Joi.date().max("now"),
       gender: Joi.string().valid("male", "female", "other").required()

    });

    const { error } = schema.validate(req.body);
    if(error) {
        return res.status(400).json({message: error.details[0].message, error});
    }
    next();
};

const loginValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required()
    });

    const { error } = schema.validate(req.body);
    if(error) {
        return res.status(400).json({message: error.details[0].message, error});
    }
    next();
};

module.exports = {
    signupValidation,
    loginValidation
};