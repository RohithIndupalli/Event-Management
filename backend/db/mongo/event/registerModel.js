const mongoose = require("mongoose");
//----------------------------------------------------------------------------
// Define Schema for Registration
const registrationSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    gender: { type: String, required: true },
    registrationNumber: { type: String, required: true, unique: true },
    section: { type: String },
    yearOfStudy: { type: String, required: true },
    department: { type: String, required: true },
    eventName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"], // Improved email validation
    },
    participantID: { type: String, unique: true },
    uniqueId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

const Registration = mongoose.model("Registration", registrationSchema);

// Controller Function to Handle Registration
const registerEvent = async (req, res) => {
  try {
    // Extract required fields from request body
    const { studentName, email, gender, registrationNumber, section, yearOfStudy, department, eventName, eventType } = req.body;

    // Basic validation to ensure required fields are provided
    if (!studentName || !email || !gender || !registrationNumber || !eventType) {
      return res.status(400).json({ message: "Missing required fields. Please fill in all required details." });
    }

    // Check if email is in valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }

    // Check if the user is already registered for the same event
    const existingRegistration = await Registration.findOne({ email, eventName, eventType });
    if (existingRegistration) {
      return res.status(409).json({ message: "You have already registered for this event." });
    }

    // Create new registration entry
    const newRegistration = new Registration({
      studentName,
      email,
      gender,
      registrationNumber,
      section,
      yearOfStudy,
      department,
      eventName,
      eventType,
    });

    // Save registration to database
    await newRegistration.save();

    res.status(201).json({ message: "Registration Successful!", data: newRegistration });
  } catch (error) {
    console.error("Error saving registration:", error);
    res.status(500).json({ message: "Server Error: Registration failed.", error: error.message });
  }
};

//------------------------------------------------------------

// Define Schema for SAC Event Registration
const sacEventSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    gender: { type: String, required: true },
    registrationNumber: { type: String, required: true, unique: true },
    yearOfStudy: { type: String, required: true },
    department: { type: String, required: true },
    eventName: { type: String, required: true },
    participantID: { type: String, unique: true }, // Store generated _id
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"], // Improved email validation
    },
  },
  { timestamps: true }
);

// Pre-save middleware to assign participantID before saving
sacEventSchema.pre("save", function (next) {
  this.participantID = this._id.toString();
  next();
});

const SacEventRegistration = mongoose.model("SacEventRegistration", sacEventSchema);

// Controller Function to Handle SAC Event Registration
const RegisterSacevent = async (req, res) => {
  try {
    const { studentName, gender, registrationNumber, yearOfStudy, department, eventName, email } = req.body;

    // Check for missing fields
    if (!studentName || !gender || !registrationNumber || !yearOfStudy || !department || !eventName || !email) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Check email format
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format!" });
    }

    // Create new event registration
    const newEventRegistration = new SacEventRegistration({
      studentName,
      gender,
      registrationNumber,
      yearOfStudy,
      department,
      eventName,
      email,
    });

    // Save to MongoDB
    const savedRegistration = await newEventRegistration.save();

    res.status(201).json({ 
      message: "SAC Event Registration Successful!", 
      participantID: savedRegistration.participantID // Return participant ID
    });

  } catch (error) {
    console.error("Error saving SAC event registration:", error);

    // Handle duplicate key error (registrationNumber or email already exists)
    if (error.code === 11000) {
      return res.status(400).json({ message: "Registration number or email already exists!" });
    }

    res.status(500).json({ message: "Error registering SAC event data", error: error.message });
  }
};

module.exports = { RegisterSacevent, SacEventRegistration };
//--------------------------------------------------------------------------------
// Define Schema for Departmental Event Registration
const registrationdeptSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  registrationNumber: { type: String, required: true },
  yearOfStudy: { type: String, required: true },
  department: { type: String, required: true },
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  email: { type: String, required: true, match: /.+\@.+\..+/ },
});

// Correct the Registerdeptevent to use the correct model (Registrationdept)
const Registerdeptevent = async (req, res) => {
  try {
    const { studentName, registrationNumber, yearOfStudy, department, eventType, eventName, email } = req.body;

    // Validate required fields
    if (!studentName || !registrationNumber || !yearOfStudy || !department || !eventType || !eventName || !email) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Validate email format
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ message: "Invalid email address!" });
    }

    const newEventRegistration = new Registrationdept({
      studentName,
      registrationNumber,
      yearOfStudy,
      department,
      eventType,
      eventName,
      email,
    });

    await newEventRegistration.save();
    res.status(201).json({ message: "Department Event Registration Successful!" });

  } catch (error) {
    console.error("Error saving department event registration:", error);
    res.status(500).json({ 
      message: "Error registering department event data", 
      error: error.message 
    });
  }
};


// Define model for Departmental Event Registration
const Registrationdept = mongoose.models.Registrationdept || mongoose.model('Registrationdept', registrationdeptSchema);

module.exports = { 
  Registration, 
  registerEvent, 
  SacEventRegistration, 
  RegisterSacevent, 
  Registrationdept, 
  Registerdeptevent 
};
