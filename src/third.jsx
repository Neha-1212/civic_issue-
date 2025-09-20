import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 px-6 py-12 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Contact Info */}
        <div className="space-y-3 text-left">
          <h3 className="text-lg font-semibold mb-3 text-left">Head Office</h3>
          <p>
            Hudson Circle, N.R.Square,<br />
            Bengaluru, Karnataka-560002, India
          </p>
          <p className="mt-2">
            Email: <a href="mailto:comm@bbmp.gov.in" className="text-blue-400 hover:underline">comm@bbmp.gov.in</a>
          </p>
          <p>Call: <a href="tel:1533" className="text-blue-400 hover:underline">Toll Free - 1533</a></p>
          <p>GST No.: 29AAALB1608F1ZK</p>
        </div>

        {/* Departments */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-left">Departments</h3>
          <ul className="space-y-3 text-left">
            <li><a href="#" className="hover:text-blue-400">Urban Development Department</a></li>
            <li><a href="#" className="hover:text-blue-400">High Court of Karnataka</a></li>
            <li><a href="#" className="hover:text-blue-400">CENTER FOR e-GOVERNANCE</a></li>
            <li><a href="#" className="hover:text-blue-400">Bangalore Development Authority</a></li>
            <li><a href="#" className="hover:text-blue-400">Bangalore Metro Rail Corporation </a></li>
            <li><a href="#" className="hover:text-blue-400">Health and Family Welfare Services</a></li>
            <li><a href="#" className="hover:text-blue-400">Karnataka Housing Department</a></li>
            <li><a href="#" className="hover:text-blue-400">Dept. of Electronics & IT</a></li>
            <li><a href="#" className="hover:text-blue-400">De pt. of Kannada & Culture</a></li>
            <li><a href="#" className="hover:text-blue-400">Dept. of Tourism</a></li>
            <li><a href="#" className="hover:text-blue-400">Education Department</a></li>
          </ul>
        </div>

        {/* Citizen Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-left">Citizen Services</h3>
          <ul className="space-y-3 text-left">
            <li><a href="#" className="hover:text-blue-400">Birth & Death Certificate</a></li>
            <li><a href="#" className="hover:text-blue-400">Electric Crematorium</a></li>
            <li><a href="#" className="hover:text-blue-400">Property Tax System</a></li>
            <li><a href="#" className="hover:text-blue-400">GBA Sahaya 2.0</a></li>
            <li><a href="#" className="hover:text-blue-400">Trade License System</a></li>
            <li><a href="#" className="hover:text-blue-400">Building Plan Approval</a></li>
          </ul>
        </div>

        {/* Other Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-left ">Other Links</h3>
          <ul className="space-y-3 text-left">
            <li><a href="#" className="hover:text-blue-400">Acts / Bye-Laws / Circulars</a></li>
            <li><a href="#" className="hover:text-blue-400">Citizen View</a></li>
            <li><a href="#" className="hover:text-blue-400">Elections</a></li>
            <li><a href="#" className="hover:text-blue-400">Employee Zone</a></li>
            <li><a href="#" className="hover:text-blue-400">Sakaala Services</a></li>
            <li><a href="#" className="hover:text-blue-400">GBA Service FAQ</a></li>
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} BBMP - All Rights Reserved
      </div>
    </footer>
  );
}
