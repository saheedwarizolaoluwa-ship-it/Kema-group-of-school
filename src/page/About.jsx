import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 font-sans">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-green-800 py-20 md:py-28 text-center w-full">
        <div className="max-w-4xl mx-auto px-5">
          <span className="inline-block px-4 py-1.5 bg-white/20 text-white rounded-full text-sm font-semibold mb-4 tracking-wider">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
            Kema <span className="text-green-200">Group of Schools</span>
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto leading-relaxed">
            We help students reach their full potential through inspired teaching and personalized learning.
          </p>
        </div>
      </div>

      {/* Programs & Courses Section */}
      <div className="py-16 px-5 bg-white w-full">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-4">
                Programs & Courses
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Who Are We?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                We help students reach their full potential through inspired teaching and 
                personalized learning. Our teachers are state-certified, many of them bring 
                years of brick-and-mortar school experience.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Schools and families affected by coronavirus can access our free courses.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link to="/programs" className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-green-700 transition-all">
                  Explore Programs
                </Link>
                <Link to="/contact" className="border-2 border-green-600 text-green-600 px-6 py-2.5 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-full h-[350px] rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex flex-col items-center justify-center p-8 border-2 border-green-200">
                <span className="text-8xl block mb-4">🎓</span>
                <h3 className="text-2xl font-bold text-gray-800">FREE COURSES</h3>
                <p className="text-green-600 font-semibold text-lg">AVAILABLE</p>
                <div className="mt-4 text-center">
                  <p className="text-gray-600">www.education.edu</p>
                  <p className="text-gray-600">(620) 454-1799</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <div className="py-16 px-5 bg-gray-50 w-full">
        <div className="max-w-4xl mx-auto px-5">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border-t-4 border-green-600 text-center">
            <div className="text-6xl mb-4 block">👁️</div>
            <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-4">
              Our Vision
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Strive For
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              To raise learners who are <span className="text-green-600 font-bold">academically excellent</span>, 
              <span className="text-green-600 font-bold"> morally upright</span>, and <span className="text-green-600 font-bold">globally relevant</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                🎓 Academic Excellence
              </span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                💪 Moral Uprightness
              </span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                🌍 Global Relevance
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 px-5 bg-white w-full">
        <div className="max-w-4xl mx-auto px-5">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg border-t-4 border-green-500 text-center">
            <div className="text-6xl mb-4 block">🎯</div>
            <span className="inline-block px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-sm font-semibold mb-4">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Achieve Excellence
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              To provide a <span className="text-green-600 font-bold">safe, nurturing, and innovative learning environment</span> 
              that develops <span className="text-green-600 font-bold">critical thinkers</span>, 
              <span className="text-green-600 font-bold"> compassionate leaders</span>, 
              and <span className="text-green-600 font-bold">responsible citizens</span> through quality education, 
              character formation, and community service.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                💡 Critical Thinkers
              </span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                🤝 Compassionate Leaders
              </span>
              <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                🛡️ Responsible Citizens
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Support Section */}
      <div className="py-16 px-5 bg-gray-50 w-full">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all">
              <div className="text-6xl mb-4 block">🏫</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Schools & Families</h3>
              <p className="text-gray-600 leading-relaxed">
                Support for schools and families affected by coronavirus. We offer free courses 
                to help continue education during these challenging times.
              </p>
              <Link to="/contact" className="inline-block mt-4 text-green-600 font-semibold hover:text-green-700">
                Get Support →
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-all">
              <div className="text-6xl mb-4 block">📚</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Free Courses Available</h3>
              <p className="text-gray-600 leading-relaxed">
                Access our free Kema courses designed to support students and families 
                during these unprecedented times.
              </p>
              <Link to="/programs" className="inline-block mt-4 text-green-600 font-semibold hover:text-green-700">
                Browse Courses →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-5 bg-gradient-to-br from-green-600 to-green-800 text-center w-full">
        <div className="max-w-3xl mx-auto px-5">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-5">
            Join Us on This Journey
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            Be part of a community that nurtures academically excellent, morally upright, 
            and globally relevant leaders for tomorrow.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/admissions" className="inline-block bg-white text-green-600 px-10 py-3.5 rounded-full font-semibold text-lg shadow-lg hover:scale-105 transition-transform">
              Start Admission →
            </Link>
            <Link to="/contact" className="inline-block border-2 border-white text-white px-10 py-3.5 rounded-full font-semibold text-lg hover:bg-white hover:text-green-600 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;