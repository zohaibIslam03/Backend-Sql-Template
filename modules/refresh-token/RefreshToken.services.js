const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Admin = require("../../models/Admin");
const RefreshToken = require("../../models/RefreshToken");
const { generateAccessToken } = require("../../shared/utils");
require("dotenv").config();

const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET
const generateRefreshToken = async (user) => {
    const user_existence = await RefreshToken.findOne({ where: { userId: user.id } })
    if (user_existence) {

        await RefreshToken.destroy({ where: { userId: user.id } });
    }

    const refreshToken = jwt.sign(
        { id: user.id, email: user.email },
        REFRESH_TOKEN_SECRET,
        { expiresIn: "30d" }
    );
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    const accessToken = generateAccessToken(user)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    await RefreshToken.create({
        userId: user.id,
        refreshToken,
        hashedRefreshToken,
        accessToken,
        expired: false,
        expiresAt
    });

    return {
        hashedRefreshToken,
        accessToken
    }
};

const refreshAccessToken = async (hashedRefreshToken) => {

    const storedToken = await RefreshToken.findOne({ where: { hashedRefreshToken } });

    if (!storedToken) {
        throw new Error("Refresh token not found or expired");
    }
    const isMatch = await bcrypt.compare(storedToken.refreshToken, hashedRefreshToken);
    if (!isMatch) {
        throw new Error("Invalid refresh token");
    }

    const decoded = jwt.verify(storedToken.refreshToken, REFRESH_TOKEN_SECRET);

    if (!decoded) {
        throw new Error("Invalid refresh token");
    }

    const user = await Admin.findByPk(decoded.id);
    const newAccessToken = generateAccessToken(user);

    await RefreshToken.update({ accessToken: newAccessToken }, { where: { refreshToken: storedToken.refreshToken } });

    return newAccessToken
};

module.exports = { generateRefreshToken, refreshAccessToken }