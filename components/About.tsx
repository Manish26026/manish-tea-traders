import React from "react";
import { Award, Truck, Coffee, Star } from "lucide-react";

const features = [
  {
    icon: <Coffee className="h-8 w-8 text-tea-600" />,
    title: "Wide Range",
    desc: "CTC, Assam, Nepal, Orthodox, Dust & Premium Blends under one roof.",
  },
  {
    icon: <Award className="h-8 w-8 text-tea-600" />,
    title: "Fresh Stock",
    desc: "Directly sourced from Assam, Dooars & Darjeeling gardens for best freshness.",
  },
  {
    icon: <Truck className="h-8 w-8 text-tea-600" />,
    title: "Timely Delivery",
    desc: "Fast & reliable shipping across India for all wholesale orders.",
  },
  {
    icon: <Star className="h-8 w-8 text-tea-600" />,
    title: "Customer Rated",
    desc: "Rated 4.8/5 by customers. Trusted by retailers, wholesalers & HORECA.",
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl font-serif font-bold text-tea-900 sm:text-4xl mb-6">
              Who We Are
            </h2>
            <div className="w-20 h-1 bg-tea-500 mb-6"></div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed font-medium">
              Manish Tea Traders is a trusted wholesale tea supplier located in Siliguri, West Bengal.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With years of experience in the tea industry, we specialize in providing fresh, high-quality tea at honest and competitive wholesale prices. We work with retailers, distributors, hotels, cafés, and corporate buyers across India to ensure long-term business relationships.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-2 bg-tea-50 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-tea-50 rounded-lg border border-tea-100">
               <p className="text-tea-800 font-medium italic">"Tea is our passion, and delivering the right taste is our commitment."</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-tea-100 rounded-xl transform rotate-2"></div>
            <img 
              src="https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=2574&auto=format&fit=crop" 
              alt="Tea tasting and selection at Manish Tea Traders"
              className="relative rounded-xl shadow-2xl w-full object-cover h-[500px]" 
            />
            <div className="absolute bottom-8 right-8 bg-white p-6 rounded-lg shadow-xl max-w-xs border-l-4 border-tea-500">
              <p className="text-4xl font-bold text-tea-600 mb-2">4.8/5</p>
              <p className="text-gray-600 font-medium">Google Rating based on genuine customer reviews.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;