import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const bikes = [{
  id: 1,
  name: 'GPX Demon GR250R - Black',
  image: "/gpx-demon.jpg",
  color: 'Black',
  accentColor: 'bg-gray-800'
}, {
  id: 2,
  name: 'GPX Demon GR250R - Red',
  image: "/gpx-demon-gr250r.jpg",
  color: 'Red',
  accentColor: 'bg-red-600'
}, {
  id: 3,
  name: 'GPX Demon GR250R - Yellow',
  image: "/gpx-.jpg",
  color: 'Yellow',
  accentColor: 'bg-yellow-500'
}];
const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const nextSlide = () => {
    setCurrent(current === bikes.length - 1 ? 0 : current + 1);
  };
  const prevSlide = () => {
    setCurrent(current === 0 ? bikes.length - 1 : current - 1);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);
  return <div className="relative h-[80vh] bg-black overflow-hidden">
      {/* Carousel */}
      <div className="absolute inset-0">
        {bikes.map((bike, index) => <div key={bike.id} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10"></div>
            <img src={bike.image} alt={bike.name} className="w-full h-full object-cover object-center" />
          </div>)}
      </div>
      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <div className={`h-1 w-20 ${bikes[current].accentColor} mb-6`}></div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Unleash the Demon
              <span className="block text-red-600">GPX GR250R</span>
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              250cc Powerhouse with 29 BHP, Liquid-Cooled Engine, and Dual ABS
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/specs" className="bg-white text-black py-3 px-8 font-bold hover:bg-gray-200 transition-colors duration-200">
                Explore Specs
              </Link>
              <Link to="/gallery" className="bg-transparent border border-white text-white py-3 px-8 font-bold hover:bg-white/10 transition-colors duration-200">
                View Gallery
              </Link>
              <Link to="/pricing" className="bg-red-600 text-white py-3 px-8 font-bold hover:bg-red-700 transition-colors duration-200">
                Pre-Order Now
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation Arrows */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full hover:bg-black/80 transition-colors duration-200" aria-label="Previous slide">
        <ChevronLeft size={24} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full hover:bg-black/80 transition-colors duration-200" aria-label="Next slide">
        <ChevronRight size={24} />
      </button>
      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {bikes.map((_, index) => <button key={index} onClick={() => setCurrent(index)} className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === current ? 'bg-white' : 'bg-white/30'}`} aria-label={`Go to slide ${index + 1}`} />)}
      </div>
    </div>;
};
export default HeroCarousel;