const express = require('express');
const { register, login } = require('../controllers/authController');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protected route for demonstration
router.get('/protected', authenticateToken, (req, res) => {
    res.status(200).json({
        message: 'This is a protected route',
        user: req.user
    });
});

module.exports = router;
