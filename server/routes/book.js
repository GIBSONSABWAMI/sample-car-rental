const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
    const token = req.headers["authorization"];

    if (!token)
        return res.status(403).json({ message: "Login required" });

    jwt.verify(token, "SECRET_KEY", (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid token" });

        req.userId = decoded.id;
        next();
    });
}

router.post("/book", verifyToken, (req, res) => {
    res.json({ message: "Booking successful!" });
});

module.exports = router;