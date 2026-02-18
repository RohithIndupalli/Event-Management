const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const connectDB = require("./db/mongo/config");

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Nodemailer Transporter Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Your email (set in .env)
    pass: process.env.EMAIL_PASS, // Your email password (set in .env)
  },
});

// Send email function
const sendEmail = async (data) => {
  const { studentName, email, participantID, eventName } = data;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "SAC Event Registration Confirmation",
    text: `Dear ${studentName},\n\nYour registration for the SAC Event is confirmed.\n\nParticipant ID: ${participantID}\nEvent Name: ${eventName}\n\nThank you!`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully to", email);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

// Registration Route
app.post("/api/registersac", async (req, res) => {
  try {
    const participantData = req.body;

    // Send Confirmation Email
    await sendEmail(participantData);

    res.status(200).json({ message: "Registration successful, email sent!" });
  } catch (error) {
    res.status(500).json({ error: "Error processing registration" });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
