const express = require("express");
const bcrypt = require("bcryptjs");
const { generateRefreshToken } = require("../refresh-token/RefreshToken.services");
const Admin = require("../../models/Admin");
const { asyncHandler } = require("../../shared/utils");
const router = express.Router()

router.post('/sign-in', asyncHandler(async (req, res) => {
    const { email, password } = req.body

    const admin = await Admin.findOne({ where: { email } })

    if (admin) {
        const isMatch = await bcrypt.compare(password, admin.password)
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid email or password for admin" });
        }
        const tokens = await generateRefreshToken(admin)
        return res.status(200).json({
            message: "Admin logged in successfully",
            hashedRefreshToken: tokens.hashedRefreshToken,
            accessToken: tokens.accessToken,
        });

    }
}))

module.exports = router 