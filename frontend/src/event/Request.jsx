import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function StudentRequestForm() {
    const [category, setCategory] = useState("");
    const [eventType, setEventType] = useState("");

    const handleCategoryChange = (e) => {
        setCategory(e.target.value);
        setEventType(""); // Reset event type on category change
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Form submission logic goes here
        
        alert("Form submitted successfully!");
        
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-10">
            <h1 className="text-4xl font-bold text-gray-800 mb-6 mt-10">📋 Student Request Form</h1>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                {/* Name Field */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Name</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Registration Number */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Registration Number</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Year */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Year</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Section Dropdown */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Section</label>
                    <select
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    >
                        <option value="">Select Section</option>
                        {[...'ABCDEFGHIJKLMNOPQR'].map((section) => (
                            <option key={section} value={section}>{section}</option>
                        ))}
                    </select>
                </div>

                {/* Category Dropdown */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Category of Event</label>
                    <select
                        value={category}
                        onChange={handleCategoryChange}
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="SAC">SAC</option>
                        <option value="UEAC">UEAC</option>
                        <option value="Departmental">Departmental</option>
                    </select>
                </div>

                {/* Event Type Dropdown (Conditional Rendering) */}
                {(category === "UEAC" || category === "Departmental") && (
                    <div className="mb-4">
                        <label className="block text-gray-700 font-bold mb-2">Type of Event</label>
                        <select
                            value={eventType}
                            onChange={(e) => setEventType(e.target.value)}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        >
                            <option value="">Select Type</option>
                            {category === "UEAC" && (
                                <>
                                    <option value="University Level">University Level</option>
                                    <option value="Departmental Level">Departmental Level</option>
                                </>
                            )}
                            {category === "Departmental" && (
                                <>
                                    <option value="Technical">Technical</option>
                                    <option value="Non-Technical">Non-Technical</option>
                                </>
                            )}
                        </select>
                    </div>
                )}

                {/* Mobile Number */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Mobile Number</label>
                    <input
                        type="tel"
                        pattern="[0-9]{10}"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Event Name */}
                <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">Name of the Event</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    Submit
                </button>
            </form>
        </div>
    );
}