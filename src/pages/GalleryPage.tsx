import React, { useState } from 'react';
import { X } from 'lucide-react';
// Gallery images
const galleryImages = [{
  id: 1,
  src: "/gpx-demon.jpg",
  alt: 'GPX Demon GR250R - Black - Front View',
  category: 'black'
}, {
  id: 2,
  src: "/gpx-demon-gr250r.jpg",
  alt: 'GPX Demon GR250R - Red - Side View',
  category: 'red'
}, {
  id: 3,
  src: "/gpx-.jpg",
  alt: 'GPX Demon GR250R - Yellow - Front View',
  category: 'yellow'
}, {
  id: 4,
  src: "/gpx-demon.jpg",
  alt: 'GPX Demon GR250R - Black - Side View',
  category: 'black'
}, {
  id: 5,
  src: "/gpx-demon-gr250r.jpg",
  alt: 'GPX Demon GR250R - Red - Detail Shot',
  category: 'red'
}, {
  id: 6,
  src: "/gpx-.jpg",
  alt: 'GPX Demon GR250R - Yellow - Front Angle',
  category: 'yellow'
}, {
  id: 7,
  src: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
  alt: 'GPX Demon GR250R - Black - Engine Detail',
  category: 'detail'
}, {
  id: 8,
  src: 'https://images.unsplash.com/photo-1603039078583-13dbffd39d3c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
  alt: 'GPX Demon GR250R - Suspension Detail',
  category: 'detail'
}, {
  id: 9,
  src: 'https://images.unsplash.com/photo-1547549082-6bc09f2049ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
  alt: 'GPX Demon GR250R - Instrument Cluster',
  category: 'detail'
}];
const categories = [{
  id: 'all',
  name: 'All Images'
}, {
  id: 'black',
  name: 'Black Variant'
}, {
  id: 'red',
  name: 'Red Variant'
}, {
  id: 'yellow',
  name: 'Yellow Variant'
}, {
  id: 'detail',
  name: 'Detail Shots'
}];
const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const filteredImages = selectedCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === selectedCategory);
  return <div className="bg-black text-white w-full min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore the stunning visuals of the GPX Demon GR250R from every
            angle. Available in Black, Red, and Yellow variants.
          </p>
        </div>
      </div>
      {/* Gallery Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`px-6 py-3 rounded-full transition-colors duration-200 ${selectedCategory === category.id ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
              {category.name}
            </button>)}
        </div>
        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map(image => <div key={image.id} className="overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-[1.02]" onClick={() => setLightboxImage(image.src)}>
              <img src={image.src} alt={image.alt} className="w-full h-64 object-cover object-center" />
            </div>)}
        </div>
        {/* Video Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-gray-400 mb-2">Video Placeholder</p>
                <p className="text-sm text-gray-500">
                  Action footage would be embedded here
                </p>
              </div>
            </div>
            <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center p-8">
                <p className="text-gray-400 mb-2">Video Placeholder</p>
                <p className="text-sm text-gray-500">
                  Product review would be embedded here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Lightbox */}
      {lightboxImage && <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/80 transition-colors duration-200" onClick={() => setLightboxImage(null)}>
            <X size={24} />
          </button>
          <img src={lightboxImage} alt="Enlarged view" className="max-w-full max-h-[90vh] object-contain" onClick={e => e.stopPropagation()} />
        </div>}
    </div>;
};
export default GalleryPage;