import React from "react";

export default function GbaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <header className="bg-white shadow p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          
          <h1 className="text-xl font-bold">GBA Information</h1>
        </div>

      </header>

      {/* Section - Information Buttons */}
      <section className="p-6">
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="bg-yellow-400 0 px-4 py-2 rounded-lg font-medium">
            Latest Updates
          </button>
          <button className="bg-gray-100 px-4 py-2 rounded-lg font-medium">
            Prominent Updates
          </button>
          <button className="bg-green-200 px-4 py-2 rounded-lg font-medium">
            GBA in News
          </button>
          <button className="bg-blue-100 px-4 py-2 rounded-lg font-medium">
            Press Releases
          </button>
          <button className="bg-pink-200 px-4 py-2 rounded-lg font-medium">
            Upcoming Events
          </button>
          <button className="bg-green-100 px-4 py-2 rounded-lg font-medium">
            POW 2024-25
          </button>
          <button className="bg-gray-100 px-4 py-2 rounded-lg font-medium">
            Citizen Zone
          </button>
        </div>
      </section>

      {/* Updates List */}
      <section className="px-6">
        <div className="bg-blue-50 border rounded-lg p-4 mb-3">
          <p className="text-sm text-gray-500">01 August 2024</p>
          <p className="font-semibold">SDA General Transfer Order</p>
        </div>

        <div className="bg-pink-50 border rounded-lg p-4">
          <p className="text-sm text-gray-500">16 Jun 2021</p>
          <p className="font-semibold">
            Advisory in view of COVID-19 Accommodation and Hostels.
          </p>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="p-6">
        <h2 className="text-lg font-bold mb-4">Latest Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-200 rounded-lg overflow-hidden shadow">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/001/446/878/small_2x/happy-men-and-women-cleaning-up-city-street-vector.jpg" alt="Post 1" className="w-full h-56 object-cover" />
          </div>
          <div className="bg-gray-200 rounded-lg overflow-hidden shadow">
            <img src="https://img.freepik.com/premium-vector/cleaning-se…oom-background-banner-poster_2175-2095.jpg?w=1060" alt="Post 1" className="w-full h-56 object-cover" />
          
          </div>
        </div>
      </section>
 {/* Footer Quick Access */}
      
    </div>
     
    );
}