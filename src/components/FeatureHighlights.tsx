import React from 'react';
const features = [{
  id: 1,
  title: 'Hyper Quadra Engine',
  description: 'Single cylinder, 4-stroke, SOHC, 4-valve, liquid-cooled 249.6cc engine delivering 29 BHP of raw power.',
  image: "/gpx-demon-gr250r.jpg"
}, {
  id: 2,
  title: 'Steel Trellis Frame',
  description: 'Perfectly balanced handling and stability with a premium steel trellis frame designed for both track and street performance.',
  image: "/gpx-demon.jpg"
}, {
  id: 3,
  title: 'Full LED Lighting',
  description: 'Aggressive dual-pit LED headlight design with DRL and devil-like brow pattern taillights for maximum visibility and style.',
  image: "/gpx-.jpg"
}];
const FeatureHighlights = () => {
  return <div className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Engineering Excellence
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            The GPX Demon GR250R combines cutting-edge technology with precision
            engineering to deliver an unmatched riding experience.
          </p>
        </div>
        <div className="space-y-24">
          {features.map((feature, index) => <div key={feature.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
              <div className="w-full md:w-1/2">
                <div className="rounded-lg overflow-hidden bg-gradient-to-b from-gray-900 to-black p-4">
                  <img src={feature.image} alt={feature.title} className="rounded-lg w-full h-80 object-contain" />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-lg mb-6">
                  {feature.description}
                </p>
                <div className="h-1 w-16 bg-red-600"></div>
              </div>
            </div>)}
        </div>
      </div>
    </div>;
};
export default FeatureHighlights;