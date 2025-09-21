const express = require("express");
const { createUrl, redirectUrl } = require("../controller/Url");
const router = express.Router();





router.post("/Shorten" , createUrl);


// Redirect route
router.get("/:shortCode", redirectUrl);

module.exports = router;