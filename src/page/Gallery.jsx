import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // Categories
  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'school', label: 'School' },
    { id: 'staff', label: 'Staff' },
    { id: 'students', label: 'Students' },
    { id: 'events', label: 'Events' },
    { id: 'facilities', label: 'Facilities' },
  ];

  // Staff Data
  const staffMembers = [
    {
      id: 2,
      name: "Mr. oluwafikayo",
      position: "Vice Principal",
      department: "Administration",
      image: "/fikayo.jpeg",
      category: "staff",
    },
    {
      id: 3,
      name: "Mrs. Amos",
      position: "Head of Academics",
      department: "Academic",
      image: "/3.jpeg",
      category: "staff",
    },
    // NEW STAFF MEMBER ADDED HERE
    {
      id: 4,
      name: "Mr. Titiloye Oluwaseyifunmi",
      position: "Sports Coordinator",
      department: "Sports",
      image: "/titiloye oluwaseyifunmi.jpg", // Change this to your image path
      category: "staff",
    },
  ];

  // Gallery Images
  const galleryImages = [
    // School Images
    {
      id: 101,
      title: "School Front View",
      category: "school",
      image: "/1.jpeg",
      description: ""
    },
    {
      id: 102,
      title: "School Building",
      category: "school",
      image: "/2.jpeg",
      description: ""
    },
    {
      id: 103,
      title: "School Gate",
      category: "school",
      image: "/3.jpeg",
      description: ""
    },
    {
      id: 104,
      title: "School Environment",
      category: "school",
      image: "/4.jpeg",
      description: ""
    },
    {
      id: 105,
      title: "School Campus",
      category: "school",
      image: "/5.jpeg",
      description: ""
    },

    // Facilities Images
    {
      id: 201,
      title: "Modern Library",
      category: "facilities",
      image: "/6.jpeg",
      description: ""
    },
    {
      id: 203,
      title: "ICT Center",
      category: "facilities",
      image: "/8.jpeg",
      description: ""
    },
    {
      id: 204,
      title: "Sports Field",
      category: "facilities",
      image: "/9.jpeg",
      description: ""
    },
    {
      id: 205,
      title: "School Hall",
      category: "facilities",
      image: "/10.jpeg",
      description: ""
    },

    // Students Images
    {
      id: 301,
      title: "Students in Class",
      category: "students",
      image: "/11.jpeg",
      description: ""
    },
    {
      id: 303,
      title: "Group Study",
      category: "students",
      image: "/13.jpeg",
      description: ""
    },
    {
      id: 304,
      title: "Students Activities",
      category: "students",
      image: "/14.jpeg",
      description: ""
    },
    {
      id: 305,
      title: "Student Life",
      category: "students",
      image: "/15.jpeg",
      description: ""
    },

    // Events Images
    {
      id: 401,
      title: "Graduation Ceremony",
      category: "events",
      image: "/16.jpeg",
      description: ""
    },
    {
      id: 402,
      title: "Sports Day",
      category: "events",
      image: "/17.jpeg",
      description: ""
    },
    {
      id: 403,
      title: "School Assembly",
      category: "events",
      image: "/18.jpeg",
      description: ""
    },
    {
      id: 404,
      title: "Cultural Event",
      category: "events",
      image: "/19.jpeg",
      description: ""
    },
    {
      id: 405,
      title: "Award Ceremony",
      category: "events",
      image: "/20.jpeg",
      description: ""
    },
    {
      id: 406,
      title: "School Celebration",
      category: "events",
      image: "/21.jpeg",
      description: ""
    },
  ];

  // Filter images based on category
  const getFilteredImages = () => {
    if (activeCategory === 'all') {
      return galleryImages;
    }
    if (activeCategory === 'staff') {
      return staffMembers;
    }
    return galleryImages.filter(img => img.category === activeCategory);
  };

  const filteredItems = getFilteredImages();

  // Open image modal
  const openModal = (item) => {
    setSelectedImage(item);
  };

  // Close modal
  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen pt-[70px]">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-green-800 py-20 px-5 text-center w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">📸</span>
            <span className="text-white/90 text-sm font-medium">Our Gallery</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            School Gallery
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Meet our amazing staff and explore our beautiful campus
          </p>
        </div>
      </div>

      {/* Staff Section - Featured at Top */}
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-3 tracking-wider">
            MEET OUR TEAM
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Our Dedicated Staff
          </h2>
          <div className="w-20 h-1 bg-green-500 rounded-full mx-auto"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Committed to excellence in education and student development
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {staffMembers.map((staff) => (
            <div
              key={staff.id}
              onClick={() => openModal(staff)}
              className="group cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(staff.name)}&size=300&background=16A34A&color=fff&font-size=0.5`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm font-medium text-green-300">{staff.department}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                  Staff
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {staff.name}
                </h3>
                <p className="text-green-600 font-semibold text-sm mt-1">{staff.position}</p>
                <p className="text-gray-500 text-sm mt-1">{staff.department}</p>
                <div className="mt-4 w-12 h-1 bg-green-500 rounded-full mx-auto"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-5">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-5 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-green-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-600 border border-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-5 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => {
            // Skip staff in 'all' view (already shown at top)
            if (activeCategory === 'all' && item.category === 'staff') {
              return null;
            }

            return (
              <div
                key={item.id}
                onClick={() => openModal(item)}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.title || item.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/600x400/16A34A/FFFFFF?text=Image+Not+Found';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white">
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs opacity-90">{item.description}</p>
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </div>
                <div className="absolute bottom-3 left-3 bg-green-500/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  📸 View
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📷</div>
            <h3 className="text-xl font-semibold text-gray-700">No images found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-black/50 text-white w-12 h-12 rounded-full hover:bg-black/70 transition-all flex items-center justify-center text-2xl hover:scale-110"
            >
              ✕
            </button>

            {/* Staff Modal */}
            {selectedImage.category === 'staff' ? (
              <div className="p-8 text-center bg-gradient-to-b from-green-50 to-white">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.name}
                  className="w-48 h-48 rounded-full mx-auto border-4 border-green-200 shadow-xl object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedImage.name)}&size=300&background=16A34A&color=fff&font-size=0.5`;
                  }}
                />
                <h2 className="text-3xl font-bold text-gray-900 mt-6">{selectedImage.name}</h2>
                <p className="text-green-600 font-semibold text-lg">{selectedImage.position}</p>
                <p className="text-gray-500">{selectedImage.department}</p>
                <div className="mt-4 flex justify-center gap-4">
                  <span className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-medium">
                    📧 {selectedImage.name.split(' ').pop()?.toLowerCase()}@kemaschool.com
                  </span>
                </div>
              </div>
            ) : (
              // Image Modal
              <>
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[75vh] object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/800x500/16A34A/FFFFFF?text=Image+Not+Found';
                  }}
                />
                <div className="p-6 bg-white border-t border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedImage.title}</h3>
                  <p className="text-gray-600 mt-1">{selectedImage.description}</p>
                  <span className="inline-block mt-3 px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-medium capitalize">
                    {selectedImage.category}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="py-20 px-5 bg-gradient-to-br from-green-600 to-green-800 text-center w-full">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Want to See More?
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
            Visit our school to see our facilities and meet our amazing staff in person.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-3.5 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform hover:shadow-2xl"
          >
            Book a Tour →
          </Link>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;