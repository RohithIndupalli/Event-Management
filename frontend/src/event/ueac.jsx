import { useState, useEffect } from "react";

function UEACPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    gender: "",
    registrationNumber: "",
    section: "",
    yearOfStudy: "",
    department: "",
    eventName: "",
    eventType: "",
    email: "",
    participantID: "", // Auto-generated ID
  });

  // Function to generate next unique Participant ID
  const getNextParticipantID = () => {
    let lastID = localStorage.getItem("lastUEACParticipantID");

    if (!lastID) {
      lastID = 10000; // Start from 10000
    } else {
      lastID = parseInt(lastID, 10) + 1; // Increment the last used ID
    }

    localStorage.setItem("lastUEACParticipantID", lastID.toString()); // Store new ID
    return `VUNSS${lastID}`;
  };

  // Update the participantID when eventType is selected
  useEffect(() => {
    if (formData.eventType) {
      setFormData((prevData) => ({
        ...prevData,
        participantID: getNextParticipantID(),
      }));
    }
  }, [formData.eventType]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Registration Successful!");
        setFormData({
          studentName: "",
          gender: "",
          registrationNumber: "",
          section: "",
          yearOfStudy: "",
          department: "",
          eventName: "",
          eventType: "",
          email: "",
          participantID: "",
        });
      } else {
        alert("Error in registration. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 mt-10 text-center">
        UEAC Event Registration
      </h1>

      {/* Event Type Selection */}
      <div className="mb-6 w-full max-w-md">
        <label className="block text-lg font-medium text-gray-700 mb-2">
          Select Event Type:
        </label>
        <select
          name="eventType"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={formData.eventType}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Event Type --</option>
          <option value="department">Department Level Event</option>
          <option value="university">University Level Event</option>
        </select>
      </div>

      {/* Registration Form */}
      {formData.eventType && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg transition-all"
        >
          <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
            {formData.eventType === "department"
              ? "Department Level Registration"
              : "University Level Registration"}
          </h2>

          <div className="space-y-4">
            {/* Auto-Generated Participant ID */}
            <div>
              <label className="block mb-1 text-gray-700">Participant ID:</label>
              <input
                type="text"
                name="participantID"
                value={formData.participantID}
                readOnly
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-200 text-gray-600"
              />
            </div>

            {/* Student Name */}
            <div>
              <label className="block mb-1 text-gray-700">Student Name:</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Enter Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 text-gray-700">Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block mb-1 text-gray-700">Gender:</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              >
                <option value="">-- Select Gender --</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            {/* Registration Number */}
            <div>
              <label className="block mb-1 text-gray-700">Registration Number:</label>
              <input
                type="text"
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleChange}
                placeholder="Enter Registration Number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            {/* Year of Study */}
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Year of Study:
              </label>
              <select
                name="yearOfStudy"
                value={formData.yearOfStudy}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                required
              >
                <option value="">-- Select Year --</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block mb-1 text-gray-700">Department:</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="Enter Department Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
          </div>

          <button type="submit" className="mt-6 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300">
            Register
          </button>
        </form>
      )}
    </div>
  );
}

export default UEACPage;
