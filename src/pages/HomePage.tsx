import React from 'react';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';
import QuickStats from '../components/QuickStats';
import FeatureHighlights from '../components/FeatureHighlights';
import Testimonials from '../components/Testimonials';
import { ArrowRight } from 'lucide-react';
const HomePage = () => {
  return <div className="bg-black text-white w-full">
      <HeroCarousel />
      <QuickStats />
      {/* Video Section */}
      <div className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">Experience the Thrill</h2>
              <p className="text-gray-400 mb-6">
                Watch the GPX Demon GR250R in action. Witness its incredible
                performance, agile handling, and aggressive styling as it
                conquers both city streets and open highways.
              </p>
              <div className="h-1 w-16 bg-red-600 mb-6"></div>
              <Link to="/gallery" className="inline-flex items-center text-red-600 font-bold hover:text-red-400 transition-colors duration-200">
                View more videos <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="w-full md:w-1/2 aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-gray-400 mb-2">Video Placeholder</p>
                <p className="text-sm text-gray-500">
                  Actual product videos would be embedded here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FeatureHighlights />
      <Testimonials />
      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-red-900 to-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Unleash the Demon?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Be among the first to experience the power and precision of the GPX
            Demon GR250R. Pre-order now and get exclusive benefits.
          </p>
          <Link to="/pricing" className="inline-block bg-black text-white py-3 px-8 font-bold hover:bg-gray-900 transition-colors duration-200">
            Pre-Order Now
          </Link>
        </div>
      </div>
    </div>;
};
export default HomePage;