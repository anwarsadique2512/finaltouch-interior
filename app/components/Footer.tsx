import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-bold text-white">
            Final<span className="text-gray-400">TouchInteriors</span>
          </h3>
          <p className="mt-4 text-sm text-gray-400">
            Creating elegant, functional, and timeless interior spaces that
            reflect your lifestyle.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-white font-semibold mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Home Interiors</li>
            <li>Office Interiors</li>
            <li>Modular Kitchen</li>
            <li>Living Room Design</li>
            <li>BedRoom Design</li>
            <li>3D Design & Planning</li>

          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <p className="text-sm text-gray-400">
            📍 Kolkata, India
          </p>
          <p className="mt-2 text-sm text-gray-400">
            📞 +91 98765 43210
          </p>
          <p className="mt-2 text-sm text-gray-400">
            ✉️ info@finaltouchinteriors.com
          </p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} FinalTouch Interiors. All rights reserved.
      </div>
    </footer>
  );
}
