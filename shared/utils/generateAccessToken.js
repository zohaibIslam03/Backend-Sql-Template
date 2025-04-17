require("dotenv").config();
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET
const generateAccessToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "3d" }
    );
};

module.exports = generateAccessToken