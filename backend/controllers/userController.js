const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/User');


exports.signup = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });

    const { username, email, password } = req.body;


    const exists = await User.findOne({ email });
    if (exists)
        return res.status(409).json({ message: 'Email already in use' });


    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed });

    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });

    return res.status(201).json({
        message: 'User created successfully.',
        user_id: user._id,
        token                
    });
};

// LOGIN
exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
        return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok)
        return res.status(401).json({ message: 'Invalid credentials' });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });

    return res.status(200).json({
        message: 'Login successful',
        token        
    });
};
