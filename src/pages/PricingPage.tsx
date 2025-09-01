import React, { useState } from 'react';
import { Check } from 'lucide-react';
const colorOptions = [{
  id: 'black',
  name: 'Black',
  image: "/gpx-demon.jpg"
}, {
  id: 'red',
  name: 'Red',
  image: "/gpx-demon-gr250r.jpg"
}, {
  id: 'yellow',
  name: 'Yellow',
  image: "/gpx-.jpg"
}];
const includedFeatures = ['29 BHP Hyper Quadra Engine', 'Full LED Lighting System', 'Digital LCD Instrument Cluster', 'Dual Channel ABS', 'Adjustable Rear Mono-Shock', 'Steel Trellis Frame', '1-Year Manufacturer Warranty', 'Free First Service'];
const PricingPage = () => {
  const [selectedColor, setSelectedColor] = useState('black');
  return <div className="bg-black text-white w-full min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Pricing & Pre-Order
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Secure your GPX Demon GR250R today with our exclusive pre-order
            offer. Choose your preferred color and customize your ride.
          </p>
        </div>
      </div>
      {/* Pricing Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Color Selection */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-2xl font-bold mb-6">Choose Your Color</h2>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {colorOptions.map(color => <button key={color.id} onClick={() => setSelectedColor(color.id)} className={`relative rounded-lg overflow-hidden border-2 transition-all duration-200 ${selectedColor === color.id ? 'border-red-600 shadow-lg shadow-red-600/20' : 'border-gray-700 hover:border-gray-500'}`}>
                  <img src={color.image} alt={`GPX Demon GR250R in ${color.name}`} className="w-full aspect-square object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-center">
                    {color.name}
                  </div>
                  {selectedColor === color.id && <div className="absolute top-2 right-2 bg-red-600 rounded-full p-1">
                      <Check size={16} />
                    </div>}
                </button>)}
            </div>
            <div className="bg-gray-900 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Selected Configuration</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Model:</span>
                  <span>GPX Demon GR250R</span>
                </div>
                <div className="flex justify-between">
                  <span>Color:</span>
                  <span className="capitalize">{selectedColor}</span>
                </div>
                <div className="flex justify-between">
                  <span>Engine:</span>
                  <span>249.6cc Liquid-Cooled</span>
                </div>
                <div className="flex justify-between">
                  <span>Transmission:</span>
                  <span>6-Speed Manual</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">What's Included</h3>
              <ul className="space-y-2">
                {includedFeatures.map((feature, index) => <li key={index} className="flex items-center">
                    <Check size={16} className="mr-2 text-green-500" />
                    {feature}
                  </li>)}
              </ul>
            </div>
          </div>
          {/* Right: Pricing & Order Form */}
          <div className="w-full lg:w-1/2">
            <div className="bg-gray-900 p-8 rounded-lg mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Price</h2>
                <div className="text-right">
                  <div className="text-3xl font-bold">BDT 450,000</div>
                  <div className="text-sm text-gray-400">Ex-showroom price</div>
                </div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between">
                  <span>Registration Fee:</span>
                  <span>BDT 7,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance:</span>
                  <span>BDT 8,000</span>
                </div>
                <div className="border-t border-gray-700 pt-4 flex justify-between font-bold">
                  <span>Total On-Road Price:</span>
                  <span>BDT 465,000</span>
                </div>
              </div>
              <div className="space-y-4">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 font-bold rounded-sm transition-colors duration-200">
                  Pre-Order Now
                </button>
                <button className="w-full bg-transparent border border-white hover:bg-white/10 text-white py-3 font-bold rounded-sm transition-colors duration-200">
                  Find a Dealer
                </button>
              </div>
            </div>
            {/* Contact Form */}
            <div className="bg-gray-900 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">
                Request More Information
              </h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Full Name
                  </label>
                  <input type="text" id="name" className="w-full bg-gray-800 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input type="email" id="email" className="w-full bg-gray-800 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1">
                    Phone Number
                  </label>
                  <input type="tel" id="phone" className="w-full bg-gray-800 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea id="message" rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600"></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-black py-3 font-bold rounded-sm hover:bg-gray-200 transition-colors duration-200">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default PricingPage;