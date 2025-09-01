import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const AboutPage = () => {
  return <div className="bg-black text-white w-full min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About The GPX Demon GR250R
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Engineered for performance, designed for thrill seekers. Discover
            the story behind the GPX Demon GR250R.
          </p>
        </div>
      </div>
      {/* Overview Section */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold mb-6">
                Engineering Excellence
              </h2>
              <p className="text-gray-300 mb-4">
                The GPX Demon GR250R represents the pinnacle of Thai motorcycle
                engineering, combining aggressive styling inspired by larger
                superbikes with practical performance for everyday riders.
                Manufactured by GPX Moto, this full-fairing sport bike delivers
                an exhilarating riding experience without the premium price tag.
              </p>
              <p className="text-gray-300 mb-6">
                With its powerful 249.6cc Hyper Quadra engine producing 29 BHP,
                the Demon GR250R offers impressive acceleration and a top speed
                of 140 km/h, while maintaining excellent fuel efficiency of
                approximately 30 km/l for urban commuting.
              </p>
              <div className="h-1 w-16 bg-red-600"></div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="rounded-lg overflow-hidden bg-gradient-to-b from-gray-900 to-black p-6">
                <img src="/gpx-demon.jpg" alt="GPX Demon GR250R" className="rounded-lg w-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Key Features Section */}
      <div className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-black p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Performance</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>29 BHP @ 9,500 RPM maximum power</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>23 Nm @ 7,500 RPM maximum torque</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Top speed of 135-140 km/h</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>0-100 km/h in approximately 8.5 seconds</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Excellent fuel efficiency of 30 km/l</span>
                </li>
              </ul>
            </div>
            <div className="bg-black p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Handling & Safety</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Steel trellis frame for balanced handling</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Upside-down (USD) telescopic front forks</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>7-step adjustable rear mono-shock</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Dual channel ABS for confident braking</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Tubeless tires for added safety</span>
                </li>
              </ul>
            </div>
            <div className="bg-black p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Design & Comfort</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Aggressive full-fairing sport design</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Full LED lighting with DRL</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Digital LCD instrument cluster</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Split seat with pillion grab rails</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                  <span>Clip-on handlebars for sporty riding position</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Target Audience Section */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Designed For You</h2>
              <p className="text-gray-300 mb-4">
                The GPX Demon GR250R is designed for young enthusiasts, urban
                commuters, and sport bike lovers seeking thrill without high
                costs. It's perfect for daily commuting in city traffic, weekend
                rides on highways, and even occasional touring.
              </p>
              <p className="text-gray-300 mb-4">
                With its balanced weight distribution and responsive handling,
                the Demon GR250R instills confidence in riders of various
                experience levels, from beginners stepping up from smaller bikes
                to experienced riders looking for an affordable yet capable
                sport bike.
              </p>
              <p className="text-gray-300 mb-6">
                The bike's aggressive styling turns heads wherever it goes,
                while practical features like good fuel economy and comfortable
                ergonomics make it suitable for everyday use.
              </p>
              <Link to="/pricing" className="inline-flex items-center bg-red-600 text-white py-3 px-8 font-bold hover:bg-red-700 transition-colors duration-200">
                Pre-Order Now <ChevronRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="rounded-lg overflow-hidden bg-gradient-to-b from-gray-900 to-black p-6">
                <img src="/gpx-demon-gr250r.jpg" alt="GPX Demon GR250R Red" className="rounded-lg w-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Competitor Comparison */}
      <div className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">
            How It Compares
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-4 px-6 text-left">Feature</th>
                  <th className="py-4 px-6 text-left">
                    <span className="text-red-600">GPX Demon GR250R</span>
                  </th>
                  <th className="py-4 px-6 text-left">Yamaha R15 V4</th>
                  <th className="py-4 px-6 text-left">Honda CBR250R</th>
                  <th className="py-4 px-6 text-left">KTM RC 200</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 font-medium">Engine</td>
                  <td className="py-4 px-6">249.6cc</td>
                  <td className="py-4 px-6">155cc</td>
                  <td className="py-4 px-6">249.6cc</td>
                  <td className="py-4 px-6">199.5cc</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 font-medium">Power</td>
                  <td className="py-4 px-6 text-red-600 font-bold">29 BHP</td>
                  <td className="py-4 px-6">18.6 BHP</td>
                  <td className="py-4 px-6">26.5 BHP</td>
                  <td className="py-4 px-6">25 BHP</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 font-medium">Torque</td>
                  <td className="py-4 px-6 text-red-600 font-bold">23 Nm</td>
                  <td className="py-4 px-6">14.2 Nm</td>
                  <td className="py-4 px-6">22.9 Nm</td>
                  <td className="py-4 px-6">19.2 Nm</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 font-medium">Weight</td>
                  <td className="py-4 px-6">155 kg</td>
                  <td className="py-4 px-6">142 kg</td>
                  <td className="py-4 px-6">167 kg</td>
                  <td className="py-4 px-6">147 kg</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium">Price Range</td>
                  <td className="py-4 px-6 text-red-600 font-bold">
                    BDT 450,000
                  </td>
                  <td className="py-4 px-6">BDT 480,000</td>
                  <td className="py-4 px-6">BDT 490,000</td>
                  <td className="py-4 px-6">BDT 500,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>;
};
export default AboutPage;