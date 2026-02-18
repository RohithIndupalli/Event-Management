import { useState } from "react";

function SACPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    gender: "",
    registrationNumber: "",
    yearOfStudy: "",
    department: "",
    eventName: "",
    email: "",
    participantID: "", // Auto-generated before submission
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Generate Participant ID
  const getNextParticipantID = () => {
    let lastID = localStorage.getItem("lastParticipantID");

    if (!lastID) {
      lastID = 10000; // Start from 10000
    } else {
      lastID = parseInt(lastID, 10) + 1; // Increment the last used ID
    }

    localStorage.setItem("lastParticipantID", lastID.toString()); // Store the new ID
    return `VU${lastID}`;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const participantID = getNextParticipantID(); // Generate unique ID
    const updatedFormData = { ...formData, participantID };

    try {
      const response = await fetch("http://localhost:5000/api/registersac", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFormData),
      });

      if (response.ok) {
        alert("Registration Successful!");

        // Open default mail client with the details
        sendEmail(updatedFormData);

        // Reset form
        setFormData({
          studentName: "",
          gender: "",
          registrationNumber: "",
          yearOfStudy: "",
          department: "",
          eventName: "",
          email: "",
          participantID: "",
        });
      } else {
        alert("Failed to submit registration");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while submitting the form");
    }
  };

  // Send registration details via email
  const sendEmail = (data) => {
    const {
      studentName,
      gender,
      registrationNumber,
      yearOfStudy,
      department,
      eventName,
      email,
      participantID,
    } = data;

    const subject = encodeURIComponent("SAC Event Registration Confirmation");
    const body = encodeURIComponent(
      `Dear Organizer,\n\n` +
        `Participant ID: ${participantID}\n` +
        `Student Name: ${studentName}\n` +
        `Email: ${email}\n` +
        `Gender: ${gender}\n` +
        `Registration Number: ${registrationNumber}\n` +
        `Year of Study: ${yearOfStudy}\n` +
        `Department: ${department}\n` +
        `Event Name: ${eventName}\n\n` +
        `Thank you!`
    );

    window.location.href = `mailto:example@domain.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 mt-10 text-center">
        SAC Event Registration
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg transition-all"
      >
        <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
          SAC Level Registration
        </h2>

        <div className="space-y-4">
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
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default SACPage;
