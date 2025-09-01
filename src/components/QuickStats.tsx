import React from 'react';
import { Gauge, Zap, Droplet, Battery, Clock } from 'lucide-react';
const stats = [{
  name: 'Top Speed',
  value: '140 km/h',
  icon: Gauge,
  color: 'text-red-500'
}, {
  name: 'Power',
  value: '29 BHP',
  icon: Zap,
  color: 'text-yellow-500'
}, {
  name: 'Mileage',
  value: '30 km/l',
  icon: Droplet,
  color: 'text-blue-500'
}, {
  name: 'Torque',
  value: '23 Nm',
  icon: Battery,
  color: 'text-green-500'
}, {
  name: '0-100 km/h',
  value: '8.5 sec',
  icon: Clock,
  color: 'text-purple-500'
}];
const QuickStats = () => {
  return <div className="bg-gray-900 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Key Performance Metrics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map(stat => <div key={stat.name} className="flex flex-col items-center text-center">
              <div className={`${stat.color} mb-4`}>
                <stat.icon size={36} />
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="text-gray-400">{stat.name}</p>
            </div>)}
        </div>
      </div>
    </div>;
};
export default QuickStats;