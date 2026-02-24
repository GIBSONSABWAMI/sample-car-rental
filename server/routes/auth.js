const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length === 0)
            return res.status(400).json({ message: "User not found" });

        const valid = await bcrypt.compare(password, result[0].password);

        if (!valid)
            return res.status(400).json({ message: "Invalid password" });

        const token = jwt.sign(
            { id: result[0].id },
            "SECRET_KEY",
            { expiresIn: "1d" }
        );

        res.json({ token });
    });
});

module.exports = router;