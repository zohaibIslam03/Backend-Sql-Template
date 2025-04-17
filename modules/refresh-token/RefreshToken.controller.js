const express = require("express");
const { asyncHandler } = require("../../shared/utils");
const { refreshAccessToken } = require("./RefreshToken.services");

const router = express.Router();

router.get(
    "/refresh-access-token",
    asyncHandler(async (req, res) => {
        const { hashedRefreshToken } = req.body;

        if (!hashedRefreshToken) {
            return res.status(400).json({ error: "Hashed refresh token is required" });
        }

        const newAccessToken = await refreshAccessToken(hashedRefreshToken);
        res.status(200).json({
            message: "Access token retrieved sucessfully",
            accessToken: newAccessToken,
        });
    })
);

module.exports = router;
