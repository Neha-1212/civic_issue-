import React, { useState } from "react";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    department: "",
    email: "",
    mobile: "",
    feedback: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback submitted!");
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 flex items-center shadow">
        <button className="mr-3 text-xl font-bold">←</button>
        <h1 className="text-lg font-semibold">Write Feedback</h1>
      </header>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white mt-6 p-6 rounded-2xl shadow-lg"
      >
        {/* Capture Image */}
        <div className="flex justify-center mb-6">
          <label className="w-32 h-32 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
            <span className="text-3xl font-bold text-gray-500">+</span>
            <span className="text-sm text-gray-500">Capture Image</span>
            <input type="file" className="hidden" />
          </label>
        </div>

        {/* Department Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Select Department
          </label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Department</option>
            <option value="water">Water Supply</option>
            <option value="electricity">Electricity</option>
            <option value="roads">Roads</option>
            <option value="sanitation">Sanitation</option>
          </select>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Mobile */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Mobile No.
          </label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter your mobile no."
            value={formData.mobile}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Feedback Text */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Feedback Text
          </label>
          <textarea
            name="feedback"
            placeholder="Write your feedback..."
            value={formData.feedback}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 h-24 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-full hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}