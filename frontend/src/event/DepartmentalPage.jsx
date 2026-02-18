import { useState } from "react";
import axios from "axios";

function DepartmentalPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    registrationNumber: "",
    yearOfStudy: "",
    department: "",
    eventType: "",
    eventName: "",
  });

  const events = {
    "Computer Science": {
      technical: ["AI Workshop", "Hackathon", "Cyber Security Seminar"],
      "non-technical": ["Soft Skills Training", "Public Speaking Workshop"],
    },
    "Mechanical Engineering": {
      technical: ["Automobile Expo", "CAD Design Competition"],
      "non-technical": ["Leadership Seminar", "Team Building Activities"],
    },
    "Electronics & Communication": {
      technical: ["Robotics Workshop", "IoT Seminar"],
      "non-technical": ["Presentation Skills Workshop", "Personality Development"],
    },
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/registerdept", formData);
      alert(response.data.message);
      setFormData({
        studentName: "",
        email: "",
        registrationNumber: "",
        yearOfStudy: "",
        department: "",
        eventType: "",
        eventName: "",
      });
    } catch (error) {
      console.error(error);
      alert("Registration Failed!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 mt-10 text-center">
        Departmental Event Registration
      </h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
        
        {/* Student Name */}
        <label className="block mb-1 text-gray-700">Student Name:</label>
        <input type="text" name="studentName" value={formData.studentName} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />

        {/* Email */}
        <label className="block mt-4 mb-1 text-gray-700">Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />

        {/* Registration Number */}
        <label className="block mt-4 mb-1 text-gray-700">Registration Number:</label>
        <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg" />

        {/* Year of Study */}
        <label className="block mt-4 mb-1 text-gray-700">Year of Study:</label>
        <select name="yearOfStudy" value={formData.yearOfStudy} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg">
          <option value="">-- Select Year --</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        {/* Department Selection */}
        <label className="block mt-4 mb-1 text-gray-700">Department:</label>
        <select name="department" value={formData.department} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg">
          <option value="">-- Select Department --</option>
          {Object.keys(events).map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>

        {/* Event Type Selection */}
        {formData.department && (
          <>
            <label className="block mt-4 mb-1 text-gray-700">Event Type:</label>
            <select name="eventType" value={formData.eventType} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg">
              <option value="">-- Select Event Type --</option>
              <option value="technical">Technical Event</option>
              <option value="non-technical">Non-Technical Event</option>
            </select>
          </>
        )}

        {/* Event Name Selection */}
        {formData.eventType && (
          <>
            <label className="block mt-4 mb-1 text-gray-700">Event Name:</label>
            <select name="eventName" value={formData.eventName} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg">
              <option value="">-- Select Event --</option>
              {events[formData.department][formData.eventType].map((event) => (
                <option key={event} value={event}>{event}</option>
              ))}
            </select>
          </>
        )}

        {/* Submit Button */}
        <button type="submit" className="mt-6 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700">
          Register
        </button>
      </form>
    </div>
  );
}

export default DepartmentalPage;
