const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
    res.json({ message: "Login working ✅" });
});

router.post("/register", (req, res) => {
    res.json({ message: "Register working ✅" });
});

module.exports = router;