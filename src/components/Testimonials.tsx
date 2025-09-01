import React from 'react';
import { Star } from 'lucide-react';
const testimonials = [{
  id: 1,
  name: 'Alex Chen',
  title: 'Motorcycle Enthusiast',
  quote: "The GPX Demon GR250R exceeds expectations in every way. The power delivery is smooth, and the handling is precise. It's the perfect entry-level sport bike.",
  rating: 5,
  image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
}, {
  id: 2,
  name: 'Sarah Johnson',
  title: 'Track Day Rider',
  quote: "I've taken my GR250R to multiple track days, and it performs brilliantly. The suspension is adjustable and the brakes are responsive. Couldn't ask for more at this price point.",
  rating: 4,
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
}, {
  id: 3,
  name: 'Michael Wong',
  title: 'Daily Commuter',
  quote: "I use my Demon GR250R for daily commuting, and it's been fantastic. Great fuel economy, comfortable for city riding, and turns heads wherever I go. The LED lights are especially useful at night.",
  rating: 5,
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80'
}];
const Testimonials = () => {
  return <div className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          What Riders Are Saying
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map(testimonial => <div key={testimonial.id} className="bg-black p-8 rounded-lg">
              <div className="flex items-center mb-6">
                <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                <div>
                  <h3 className="font-bold">{testimonial.name}</h3>
                  <p className="text-gray-400 text-sm">{testimonial.title}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6">"{testimonial.quote}"</p>
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className={i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'} />)}
              </div>
            </div>)}
        </div>
      </div>
    </div>;
};
export default Testimonials;