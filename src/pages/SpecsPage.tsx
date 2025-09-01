import React, { useState, createElement } from 'react';
import { Gauge, Battery, Ruler, Shield, Disc, Fuel, Smartphone } from 'lucide-react';
const specCategories = [{
  id: 'engine',
  name: 'Engine',
  icon: Gauge
}, {
  id: 'performance',
  name: 'Performance',
  icon: Battery
}, {
  id: 'dimensions',
  name: 'Dimensions',
  icon: Ruler
}, {
  id: 'chassis',
  name: 'Chassis & Suspension',
  icon: Shield
}, {
  id: 'brakes',
  name: 'Brakes & Wheels',
  icon: Disc
}, {
  id: 'features',
  name: 'Features',
  icon: Smartphone
}, {
  id: 'electrical',
  name: 'Electrical',
  icon: Fuel
}];
const specs = {
  engine: [{
    name: 'Engine Type',
    value: 'Hyper Quadra, Single Cylinder, 4-Stroke, SOHC, 4 Valves, Liquid-Cooled'
  }, {
    name: 'Displacement',
    value: '249.6 cc'
  }, {
    name: 'Maximum Power',
    value: '29 BHP @ 9,500 RPM'
  }, {
    name: 'Maximum Torque',
    value: '23 Nm @ 7,500 RPM'
  }, {
    name: 'Bore x Stroke',
    value: '77 mm x 53.6 mm'
  }, {
    name: 'Compression Ratio',
    value: '11.5:1'
  }, {
    name: 'Fuel System',
    value: 'Electronic Fuel Injection (EFI), GPX-Fi technology'
  }, {
    name: 'Cooling System',
    value: 'Liquid-Cooled'
  }, {
    name: 'Starting System',
    value: 'Electric Starter'
  }, {
    name: 'Emission Standard',
    value: 'Euro 4 compliant'
  }],
  performance: [{
    name: 'Top Speed',
    value: '135-140 km/h'
  }, {
    name: 'Acceleration (0-60 km/h)',
    value: '~4 seconds'
  }, {
    name: 'Acceleration (0-100 km/h)',
    value: '~8.5 seconds'
  }, {
    name: 'Mileage (City)',
    value: '~30 km/l'
  }, {
    name: 'Mileage (Highway)',
    value: '~35 km/l'
  }, {
    name: 'Range',
    value: '~330 km'
  }],
  dimensions: [{
    name: 'Overall Length',
    value: '2,020 mm'
  }, {
    name: 'Overall Width',
    value: '747 mm'
  }, {
    name: 'Overall Height',
    value: '1,145 mm'
  }, {
    name: 'Wheelbase',
    value: '1,350 mm'
  }, {
    name: 'Ground Clearance',
    value: '150 mm'
  }, {
    name: 'Seat Height',
    value: '815 mm'
  }, {
    name: 'Kerb Weight',
    value: '155-158 kg'
  }, {
    name: 'Fuel Tank Capacity',
    value: '11 liters'
  }, {
    name: 'Engine Oil Capacity',
    value: '1.3 liters (10W-40)'
  }],
  chassis: [{
    name: 'Frame Type',
    value: 'Steel Trellis Frame'
  }, {
    name: 'Front Suspension',
    value: 'Upside-Down (USD) Telescopic Forks'
  }, {
    name: 'Rear Suspension',
    value: 'Mono-Shock (YSS brand, 7-step preload adjustable, with Multi-Link system)'
  }, {
    name: 'Swingarm',
    value: 'Standard'
  }],
  brakes: [{
    name: 'Front Brake',
    value: 'Disc (hydraulic, single or dual piston)'
  }, {
    name: 'Rear Brake',
    value: 'Disc'
  }, {
    name: 'ABS',
    value: 'Dual Channel ABS'
  }, {
    name: 'Front Tyre',
    value: '110/70-17 (tubeless)'
  }, {
    name: 'Rear Tyre',
    value: '140/70-17 (tubeless)'
  }, {
    name: 'Wheel Size',
    value: '17 inches (front and rear)'
  }, {
    name: 'Wheel Type',
    value: 'Alloy Wheels'
  }, {
    name: 'Tyre Life',
    value: '~15,000 km'
  }],
  features: [{
    name: 'Design Overview',
    value: 'Aggressive full-fairing sport bike with aerodynamic profile'
  }, {
    name: 'Seating',
    value: 'Split Seat (pillion seat with grab rails and footrests)'
  }, {
    name: 'Handle Type',
    value: 'Clip-On'
  }, {
    name: 'Wind Protection',
    value: 'Good (full fairing and windscreen)'
  }, {
    name: 'Footrests',
    value: 'Aluminum footrests (Gold Matt color)'
  }, {
    name: 'Colors',
    value: 'Black, Red, Yellow'
  }, {
    name: 'Target Riders',
    value: 'Young enthusiasts, urban commuters, and sport bike lovers'
  }],
  electrical: [{
    name: 'Battery',
    value: '12V, 5Ah Maintenance-Free (MF)'
  }, {
    name: 'Headlight',
    value: 'Full LED with DRL (dual-pit design)'
  }, {
    name: 'Taillight',
    value: 'LED (devil-like brow pattern)'
  }, {
    name: 'Indicators',
    value: 'LED'
  }, {
    name: 'Instrument Cluster',
    value: 'Full Digital LCD (multi-functional)'
  }, {
    name: 'Other Electricals',
    value: 'Pass Light Switch, Soft-Touch Controls'
  }]
};
const SpecsPage = () => {
  const [activeCategory, setActiveCategory] = useState('engine');
  return <div className="bg-black text-white w-full min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Technical Specifications
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore the detailed specifications of the GPX Demon GR250R,
            engineered for performance and designed for thrill.
          </p>
        </div>
      </div>
      {/* Specs Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {specCategories.map(category => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`flex items-center px-6 py-3 rounded-full transition-colors duration-200 ${activeCategory === category.id ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
              <category.icon size={18} className="mr-2" />
              {category.name}
            </button>)}
        </div>
        {/* Specs Table */}
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              {specCategories.find(cat => cat.id === activeCategory)?.icon && createElement(specCategories.find(cat => cat.id === activeCategory)?.icon as React.ElementType, {
              size: 24,
              className: 'mr-2 text-red-600'
            })}
              {specCategories.find(cat => cat.id === activeCategory)?.name}{' '}
              Specifications
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  {specs[activeCategory as keyof typeof specs].map((spec, index) => <tr key={index} className={index % 2 === 0 ? 'bg-gray-800/50' : 'bg-gray-900'}>
                        <td className="py-4 px-6 font-medium">{spec.name}</td>
                        <td className="py-4 px-6 text-gray-300">
                          {spec.value}
                        </td>
                      </tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-red-900 to-black py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Impressed by the Specs?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the GPX Demon GR250R in person at your nearest dealership
            or pre-order now to secure your bike.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="bg-black text-white py-3 px-8 font-bold hover:bg-gray-900 transition-colors duration-200">
              Find a Dealer
            </a>
            <a href="#" className="bg-red-600 text-white py-3 px-8 font-bold hover:bg-red-700 transition-colors duration-200">
              Pre-Order Now
            </a>
          </div>
        </div>
      </div>
    </div>;
};
export default SpecsPage;