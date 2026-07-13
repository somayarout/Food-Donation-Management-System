import { Facebook, Instagram, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-50 to-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Food Donation Platform</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Bridging the gap between surplus and need. Together, we can reduce
            food waste and ensure no meal goes to waste.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-green-700 transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Donate Food</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Find Food</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Impact Tracker</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Support</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-green-700 transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-green-700 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Stay Connected</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="text-gray-600 hover:text-green-700 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-600 hover:text-green-700 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-600 hover:text-green-700 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-600 hover:text-green-700 transition-colors"><Linkedin size={20} /></a>
          </div>

          <form className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 w-full text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-green-700 text-white px-4 py-2 text-sm hover:bg-green-800 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 mt-8 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} <span className="font-medium text-gray-700">Food Donation Platform</span>.  
        Built with ❤️ to reduce food waste.
      </div>
    </footer>
  );
}