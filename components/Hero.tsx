import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "../constants";

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?q=80&w=2574&auto=format&fit=crop"
          alt="Tea Garden in Darjeeling Siliguri"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block py-1 px-3 rounded-full bg-tea-500/90 text-white text-sm font-semibold mb-6 backdrop-blur-sm shadow-lg">
          Verified • 4.8/5 Rated • Wholesale Only
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-serif mb-6 leading-tight drop-shadow-lg">
          Premium Wholesale Tea <br />
          <span className="text-tea-300">Supplier in Siliguri</span>
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-100 mb-8 leading-relaxed font-light">
          Fresh, consistent-quality tea delivered at competitive wholesale rates for retailers, distributors, hotels, cafés, and bulk buyers. <br className="hidden md:block"/> CTC • Assam • Nepal • Loose Tea
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="bg-tea-600 hover:bg-tea-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Get Today’s Price List <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href={`https://wa.me/${CONTACT_INFO.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-gray-100 text-tea-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            WhatsApp Us Directly <MessageCircle className="h-5 w-5 text-green-600" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;