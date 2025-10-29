import React from "react";
import { Quote, Star } from "lucide-react";

const TestimonialCard = () => {
  return (
    <div className="flex flex-col md:flex-row bg-[#f9fafb] rounded-2xl shadow-sm overflow-hidden w-full max-w-6xl mx-auto p-0">
      {/* Left Image Section */}
      <div className="md:w-1/2 w-full">
        <img
          src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Client"
          className="object-cover w-full h-full"
        />
      </div>

      {/* Right Content Section */}
      <div className="relative md:w-1/2 w-full bg-white p-10 rounded-r-2xl">
        {/* Quote Icon */}
        <div className="absolute -top-4 -right-4 bg-blue-600 text-white p-3 rounded-full">
          <Quote size={20} />
        </div>

        {/* Stars */}
        <div className="flex space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="#facc15" color="#facc15" />
          ))}
        </div>

        {/* Testimonial Text */}
        <p className="text-gray-600 text-base leading-relaxed mb-6">
          “The website presents a solid foundation for an IT solutions company,
          offering key services clearly. However, there are several areas that
          could benefit from refinement to enhance user experience, credibility,
          and conversion rates. Scalable, secure, and future-ready IT services
          tailored to help your business grow.”
        </p>

        {/* Profile Section */}
        <div className="flex items-center space-x-3">
          <img
            src="https://randomuser.me/api/portraits/women/65.jpg"
            alt="Mick Karlo"
            className="w-12 h-12 rounded-full border border-gray-200"
          />
          <div>
            <h3 className="text-lg font-semibold text-[#0f172a]">
              Mick Karlo
            </h3>
            <p className="text-sm text-blue-600 font-medium uppercase tracking-wide">
              Supervisor
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
