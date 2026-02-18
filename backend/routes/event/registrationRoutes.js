const express = require("express");
const { registerEvent, RegisterSacevent, Registerdeptevent } = require("../../db/mongo/event/registerModel"); // Import the correct functions
const router = express.Router();

// Route for normal event registration
router.post("/register", registerEvent);

// Route for SAC event registration
router.post("/registersac", RegisterSacevent);

// Route for departmental event registration
router.post("/registerdept", Registerdeptevent); // Use the correct controller function

module.exports = router;
