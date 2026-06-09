const router = require('express').Router();
const {signupValidation, loginValidation} = require('../middlewares/authValidation');
const {login} = require('../controllers/AuthController');
const {signup} = require('../controllers/AuthController');

router.post('/signup', signupValidation, signup);
router.post('/login', loginValidation, login);

module.exports = router;