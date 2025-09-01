import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp } from 'lucide-react';
const faqs = [{
  question: 'What colors are available for the GPX Demon GR250R?',
  answer: 'The GPX Demon GR250R is available in three color variants: Black, Red, and Yellow. Each color has been carefully designed to highlight the aggressive styling and sporty character of the motorcycle.'
}, {
  question: 'What is the fuel tank capacity and range?',
  answer: 'The GPX Demon GR250R features an 11-liter fuel tank. With an average mileage of 30 km/l in city conditions and up to 35 km/l on highways, you can expect a range of approximately 330 kilometers on a full tank.'
}, {
  question: 'Does the GPX Demon GR250R come with ABS?',
  answer: 'Yes, the GPX Demon GR250R is equipped with dual channel ABS (Anti-lock Braking System) for enhanced safety and control during emergency braking situations.'
}, {
  question: 'What is the warranty period?',
  answer: 'The GPX Demon GR250R comes with a standard 1-year manufacturer warranty covering parts and labor for any manufacturing defects. Extended warranty options may be available at additional cost.'
}, {
  question: 'How often does the bike need servicing?',
  answer: 'We recommend the first service at 1,000 km, followed by regular service intervals every 3,000 km or 3 months, whichever comes first. The valve adjustment is recommended every 10,000 km.'
}, {
  question: 'Is financing available for the GPX Demon GR250R?',
  answer: 'Yes, financing options are available through our partner banks and financial institutions. Please contact your nearest dealer for specific financing plans, interest rates, and eligibility criteria.'
}];
const ContactPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const toggleFaq = (index: number) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };
  return <div className="bg-black text-white w-full min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have questions about the GPX Demon GR250R? Our team is here to help.
            Reach out to us for inquiries, test rides, or dealer information.
          </p>
        </div>
      </div>
      {/* Contact Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Form */}
          <div className="w-full lg:w-2/3">
            <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                    First Name
                  </label>
                  <input type="text" id="firstName" className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                    Last Name
                  </label>
                  <input type="text" id="lastName" className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input type="email" id="email" className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <input type="tel" id="phone" className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <select id="subject" className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600">
                  <option value="">Select a subject</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="test-ride">Schedule Test Ride</option>
                  <option value="dealer">Dealer Information</option>
                  <option value="service">Service & Support</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea id="message" rows={6} className="w-full bg-gray-900 border border-gray-700 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-red-600"></textarea>
              </div>
              <div>
                <button type="submit" className="bg-red-600 hover:bg-red-700 text-white py-3 px-8 font-bold transition-colors duration-200">
                  Submit Message
                </button>
              </div>
            </form>
          </div>
          {/* Contact Info */}
          <div className="w-full lg:w-1/3">
            <div className="bg-gray-900 p-8 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex">
                  <MapPin size={24} className="text-red-600 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Address</h4>
                    <p className="text-gray-400">
                      GPX Motorcycle Co., Ltd.
                      <br />
                      123 Motorsport Avenue
                      <br />
                      Bangkok, Thailand 10110
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <Phone size={24} className="text-red-600 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Phone</h4>
                    <p className="text-gray-400">+66 2 123 4567</p>
                    <p className="text-gray-400">+66 2 765 4321 (Support)</p>
                  </div>
                </div>
                <div className="flex">
                  <Mail size={24} className="text-red-600 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Email</h4>
                    <p className="text-gray-400">info@gpxdemon.com</p>
                    <p className="text-gray-400">support@gpxdemon.com</p>
                  </div>
                </div>
                <div className="flex">
                  <Clock size={24} className="text-red-600 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium mb-1">Business Hours</h4>
                    <p className="text-gray-400">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-gray-400">
                      Saturday: 10:00 AM - 4:00 PM
                    </p>
                    <p className="text-gray-400">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Dealer Locator</h3>
              <p className="text-gray-400 mb-4">
                Find your nearest GPX Demon dealer for test rides, purchases,
                and service.
              </p>
              <button className="w-full bg-white text-black py-3 font-bold hover:bg-gray-200 transition-colors duration-200">
                Find a Dealer
              </button>
            </div>
          </div>
        </div>
        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => <div key={index} className="border border-gray-800 rounded-lg overflow-hidden">
                <button className="w-full flex justify-between items-center p-6 text-left font-medium focus:outline-none" onClick={() => toggleFaq(index)}>
                  {faq.question}
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openFaq === index && <div className="p-6 pt-0 text-gray-400 border-t border-gray-800">
                    {faq.answer}
                  </div>}
              </div>)}
          </div>
        </div>
      </div>
    </div>;
};
export default ContactPage;