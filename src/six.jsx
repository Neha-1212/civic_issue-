import React, { useState } from "react";
const ComplaintForm = () => {
  const [photo, setPhoto] = useState(null);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  // Example address (replace with location API later)
  const address =
    "2MM5+57V Statue of Pandit Nehru, Borawan, Madhya Pradesh 451228, India";

  // Handle file/photo upload
  const handlePhotoChange = (e) => {
    setPhoto(URL.createObjectURL(e.target.files[0]));
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Complaint Submitted Successfully!");
    console.log({ photo, category, description, address });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-100 flex justify-center items-center p-6">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8 space-y-6">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-blue-700">
           Register Complaint
        </h2>
        <p className="text-center text-gray-500 text-sm">
          Help us resolve issues by providing details below
        </p>

        {/* Photo Capture */}
        <label className="flex flex-col items-center justify-center border-2 border-solid border-gray-400 rounded-xl p-6 cursor-pointer hover:border-blue-400 transition">
          {photo ? (
            <img
              src={photo}
              alt="Uploaded"
              className="h-40 w-full object-cover rounded-lg shadow-sm"
            />
          ) : (
            <div className="flex flex-col items-center text-gray-500">
              <span className="text-3xl mb-2">📷</span>
              <span className="text-sm">Upload / Capture Photo</span>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </label>

        {/* Category */}
        <header>
        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            Select Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">-- Choose --</option>
            <option value="road">🚧 Road Issue</option>
            <option value="water">💧 Water Problem</option>
            <option value="electricity">💡 Electricity Issue</option>
            <option value="other">📝 Other</option>
          </select>
        </div>
</header>
        {/* Address */}
        
        <div>
        
          <label className="block mb-1 text-gray-700 font-medium">
           Complaint Address
    
          </label>
          <input
            type="text"
            value={address}
            readOnly
            className="w-full border rounded-lg px-3 py-2 bg-gray-100 text-gray-700"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 text-gray-700 font-medium">
            📝 Description
          </label>
          <textarea
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write about the issue..."
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        {/* Map Placeholder */}
        <div className="border rounded-xl h-44 flex items-center justify-center text-gray-400 bg-gray-50">
          🗺 Map Preview (Coming Soon)
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition"
        >
          📩 Submit Complaint
        </button>
      </div>
    </div>
  );
};

export default ComplaintForm;
