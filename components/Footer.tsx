import React from "react";
import { Leaf } from "lucide-react";
import { CONTACT_INFO } from "../constants";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tea-900 text-tea-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-tea-400" />
              <span className="text-xl font-bold font-serif text-white">
                Manish Tea Traders
              </span>
            </div>
            <p className="text-sm text-tea-200 leading-relaxed max-w-xs">
              Your trusted partner for wholesale tea in West Bengal. Providing quality CTC, Orthodox, and Blended teas since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact (Footer Version) */}
          <div>
            <h3 className="text-white font-semibold mb-4">Find Us</h3>
            <ul className="space-y-3 text-sm">
              <li>{CONTACT_INFO.address}, Ward No. 5</li>
              <li>{CONTACT_INFO.city}, {CONTACT_INFO.state}</li>
              <li>Jalpai More - {CONTACT_INFO.zip}</li>
              <li className="pt-2">
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-tea-400 font-bold hover:text-white">
                  {CONTACT_INFO.displayPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-tea-800 pt-8 text-center text-xs text-tea-400">
          <p>© {currentYear} Manish Tea Traders. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;