const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

    try {
        const token = req.headers.authorization;

        if(!token){
            return res.status(401).json({
                message:'Unauthorized, token not provided',
                success: false
            });
        }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
    } catch (error) {
        console.log(error);

        return res.status(401).json({
            message:'Unauthorized, invalid token',
            success: false
        });
    }
};

module.exports = authMiddleware;