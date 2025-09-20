import React from "react";

const HomePage = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Quick Access Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">Quick Access</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-green-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">Council Resolutions</h3>
            <p className="text-sm text-gray-600 mb-4">
               jharkhand  palike meeting proceedings chaired by
              honble administrator
            </p>
            <a
              href="#"
              className="text-sm font-medium text-gray-800 flex items-center gap-1"
            >
              Get started →
            </a>
          </div>

          {/* Card 2 */}
          <div className="bg-red-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">
              Circular/Orders/Act/Bye-laws/Rules/Miscellaneous
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Get the acts and by-laws in downloadable format.
            </p>
            <a
              href="#"
              className="text-sm font-medium text-gray-800 flex items-center gap-1"
            >
              Get started →
            </a>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">FAQ</h3>
            <p className="text-sm text-gray-600 mb-4">
              Get answers to all the questions you may have for the services we
              offer.
            </p>
            <a
              href="#"
              className="text-sm font-medium text-gray-800 flex items-center gap-1"
            >
              Get started →
            </a>
          </div>

          {/* Card 4 */}
          <div className="bg-gray-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">Tenders</h3>
            <p className="text-sm text-gray-600 mb-4">
              Department-wise and date-wise updated list of tenders.
            </p>
            <a
              href="#"
              className="text-sm font-medium text-gray-800 flex items-center gap-1"
            >
              Get started →
            </a>
          </div>
        </div>
      </section>

      {/* Kannada Section */}
      <section className="bg-amber-50 py-12 px-6">
        <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Kannada Text */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Our Bengaluru has beautifully emerged as a leading city in the world of Information Technology.”
            </h3>
            <p className="text-gray-700 mb-2">
              
            </p>
            <p className="text-gray-700 mb-2">
              Green and Clean campus, promoting sustainability, tree plantation, and eco-friendly practices for a healthier tomorrow.” 🌿
            </p>
            <p className="text-gray-700 mb-2">
            Is surrounded by lush greenery with numerous trees, providing a serene and healthy environment for learning and growth.” 🌳
            </p>
          </div>

          {/* Images */}
          <div className="flex item-end gap-2">
            
            <img
              src="https://image-static.collegedunia.com/images/profile/2024-01-20/1705743834_safsafsafsafsa-1030x913.jpg"
              alt="Building 1"
              className="rounded-xl shadow w-32 h-32 object-cover"
            />
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWR_MdVd6E1a8mXoJzUBEB069zjm6x4AwEi5EOsTYZjdoXUebbf8GDUl54EzfN4JrAfng&usqp=CAU"
              alt="Building 2"
              className="rounded-xl shadow w-48 h-48 object-cover"
            />
            <img
              src="https://image-static.collegedunia.com/public/reviewPhotos/1019488/inbound4899884168234152236.jpg"
              alt="Building 3"
              className="rounded-xl
               shadow w-32 h-32 object-cover"
            /></div>
           
           
          
        
        </section>
      </section>
    </div>
  );
};

export default HomePage;