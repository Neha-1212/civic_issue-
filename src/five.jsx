import React from "react";

export default function ComplaintPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-blue-400 text-white p-4 flex items-center">
        <button className="mr-3">
          <span className="text-2xl">←</span>
        </button>
        <h1 className="text-lg font-semibold">Complaint</h1>
      </header>

      {/* Body */}
      <main className="p-4 space-y-4">
        {/* New Complaint */}
        <div className="flex items-center bg-white rounded-xl shadow p-4">
          <div className="bg-blue-400 text-white p-3 rounded-full mr-4">
            📢
          </div>
          <p className="text-gray-800 font-medium text-base">
            Complaint Register a New Complaint
          </p>
        </div>

        {/* View Complaints */}
        <div className="flex items-center bg-white rounded-xl shadow p-4">
          <div className="bg-blue-400 text-white p-3 rounded-full mr-4">
            📋
          </div>
          <p className="text-gray-800 font-medium text-base">
            View All Complaints
          </p>
        </div>

        {/* Write Feedback */}
        <div className="flex items-center bg-white rounded-xl shadow p-4">
          <div className="bg-blue-400 text-white p-3 rounded-full mr-4">
            📝
          </div>
          <p className="text-gray-800 font-medium text-base">
            Write Feedback
          </p>
        </div>
      </main>
    </div>
  );
}