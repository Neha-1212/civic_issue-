import { useState } from "react";

export default function Navbar() {
  const [isMobileOpen, setMobileOpen] = useState(false);
  const [isOtherLinksOpen, setOtherLinksOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white shadow-sm">
        <div className="font-bold text-lg">GBA</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-4 items-center">
          <a href="#about" className="hover:text-blue-600">About GBA</a>
          <a href="#contact" className="hover:text-blue-600">Contact Us</a>

          {/* Dropdown */}
          <div className="relative">
            <button
              className="flex items-center gap-1 hover:text-blue-600"
              onClick={() => setOtherLinksOpen(!isOtherLinksOpen)}
            >
              Other Links ▾
            </button>
            {isOtherLinksOpen && (
              <div className="absolute top-full mt-2 left-0 bg-white border rounded-lg shadow-md w-56 p-2 z-50">
                <a href="#link1" className="block px-3 py-2 rounded hover:bg-gray-100">
                  Urban Development Department
                </a>
                <a href="#link2" className="block px-3 py-2 rounded hover:bg-gray-100">
                  High Court of Karnataka
                </a>
                <a href="#link3" className="block px-3 py-2 rounded hover:bg-gray-100">
                  Center for e-Governance
                </a>
              </div>
            )}
          </div>

          <a href="#rti" className="hover:text-blue-600">Right To Information</a>
          <a href="#tenders" className="hover:text-blue-600">Tenders</a>
          <a href="#leadership" className="hover:text-blue-600">BBMP Leadership</a>
          <a href="mailto:comm@bbmp.gov.in" className="hover:text-blue-600">Email us</a>
          <a href="tel:+918022660000" className="hover:text-blue-600">Call us (24/7): 080-22660000</a>
          <a href="tel:+911533" className="hover:text-blue-600">Toll Free - 1533</a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-50"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="fixed right-0 top-0 h-full w-72 bg-white shadow-xl p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <strong>GBA</strong>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">✕</button>
            </div>

            <nav className="flex flex-col gap-2">
              <a href="#about" className="px-3 py-2 rounded hover:bg-gray-100">About GBA</a>
              <a href="#contact" className="px-3 py-2 rounded hover:bg-gray-100">Contact Us</a>

              {/* Submenu */}
              <details className="px-3 py-2 rounded hover:bg-gray-100">
                <summary className="cursor-pointer">Other Links</summary>
                <div className="flex flex-col gap-2 pl-4 mt-2">
                  <a href="#link1" className="px-2 py-1 rounded hover:bg-gray-100">Urban Development Department</a>
                  <a href="#link2" className="px-2 py-1 rounded hover:bg-gray-100">High Court of Karnataka</a>
                  <a href="#link3" className="px-2 py-1 rounded hover:bg-gray-100">Center for e-Governance</a>
                </div>
              </details>

              <a href="#rti" className="px-3 py-2 rounded hover:bg-gray-100">Right To Information</a>
              <a href="#tenders" className="px-3 py-2 rounded hover:bg-gray-100">Tenders</a>
              <a href="#leadership" className="px-3 py-2 rounded hover:bg-gray-100">BBMP Leadership</a>
              <a href="mailto:comm@bbmp.gov.in" className="px-3 py-2 rounded hover:bg-gray-100">Email us : comm@bbmp.gov.in</a>
              <a href="tel:+918022660000" className="px-3 py-2 rounded hover:bg-gray-100">Call us (24/7): 080-22660000</a>
              <a href="tel:+911533" className="px-3 py-2 rounded hover:bg-gray-100">Toll Free - 1533</a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
