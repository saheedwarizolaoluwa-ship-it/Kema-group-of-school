
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Animation on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 100) {
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full max-w-full overflow-x-hidden font-sans">
      {/* Hero Section - Pure Animation Design */}
      <div className="relative h-screen min-h-[600px] overflow-hidden w-full bg-gradient-to-br from-green-600 to-green-800">
        {/* Floating Bubbles/Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full animate-float delay-1000"></div>
          <div className="absolute top-20 right-20 w-24 h-24 bg-white/5 rounded-full animate-float delay-2000"></div>
          <div className="absolute bottom-10 left-20 w-40 h-40 bg-white/5 rounded-full animate-float delay-3000"></div>
          <div className="absolute bottom-20 right-10 w-28 h-28 bg-white/5 rounded-full animate-float delay-1500"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-float delay-2500"></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-white/5 rounded-full animate-float delay-1800"></div>
          
          {/* Decorative lines */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-0 w-64 h-0.5 bg-white/10 animate-slideRight"></div>
            <div className="absolute bottom-1/3 right-0 w-48 h-0.5 bg-white/10 animate-slideLeft"></div>
          </div>
        </div>
        
        {/* Content */}
        <div className="relative h-full flex items-center justify-center px-5 z-10">
          <div className="text-center text-white max-w-4xl w-full px-5">
            {/* Floating Emoji */}
            <div className="text-8xl mb-6 animate-bounce-slow">🏫</div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fadeInUp">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-sm font-medium">Kema Group of School</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4 drop-shadow-lg animate-fadeInUp delay-200">
              Building Bright Minds <br />
              <span className="text-green-200">for a Better Future</span>
            </h1>
            
            <p className="text-base md:text-lg opacity-95 max-w-2xl mx-auto mb-8 leading-relaxed animate-fadeInUp delay-400">
              Providing quality education that develops academically excellent, morally upright, 
              and globally relevant learners who will make a difference in the world.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp delay-600">
              <Link 
                to="/admissions" 
                className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:scale-105 transition-transform inline-block hover:shadow-2xl"
              >
                Enroll Now →
              </Link>
              <Link 
                to="/about" 
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-white hover:text-green-600 transition-all inline-block"
              >
                Learn More
              </Link>
            </div>

            {/* Floating down arrow indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
              <div className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center">
                <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-scroll"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className={`py-16 px-5 w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-6xl mx-auto px-5 text-center">
          <span className="text-green-600 font-semibold text-sm tracking-[2px] uppercase block mb-3 animate-pulse">
            Welcome on Our Site
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-slideUp">
            Kema Group of School
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">
            At Kema Group of School, we are committed to providing quality education that 
            develops academically excellent, morally upright, and globally relevant learners 
            who will make a difference in the world.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-6">
            <Link to="/about" className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-1 group">
              Learn more 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <span className="text-gray-300">|</span>
            <Link to="/teachers" className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-1 group">
              Our teachers 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <span className="text-gray-300">|</span>
            <Link to="/programs" className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-1 group">
              All classes 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <span className="text-gray-300">|</span>
            <Link to="/contact" className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-1 group">
              Contact us 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Features/Services Section */}
      <div className="py-16 px-5 bg-gray-50 w-full">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-gray-100 hover:-translate-y-2 hover:border-green-200 group">
              <div className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300 animate-float-slow">📚</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">Quality Education</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Comprehensive curriculum designed for academic excellence and holistic development.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-gray-100 hover:-translate-y-2 hover:border-green-200 group">
              <div className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300 animate-float-slow delay-200">👨‍🏫</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">Expert Teachers</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Dedicated and qualified educators committed to student success and growth.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-gray-100 hover:-translate-y-2 hover:border-green-200 group">
              <div className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300 animate-float-slow delay-400">🏆</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">Character Building</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Developing moral values, leadership skills, and responsible citizenship.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 px-5 bg-white w-full">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "👨‍🎓", number: "500+", label: "Students" },
              { icon: "👨‍🏫", number: "50+", label: "Teachers" },
              { icon: "🏆", number: "15+", label: "Years" },
              { icon: "📈", number: "95%", label: "Success Rate" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 hover:bg-gray-50 rounded-xl transition-all duration-300 group">
                <div className="text-4xl mb-2 block group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">{stat.number}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Programs Section */}
      <div className="py-16 px-5 bg-gray-50 w-full">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Our Academic Programs
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive educational programs designed to nurture every student's potential.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🧸", title: "Nursery School", desc: "Early childhood education for ages 3-5", link: "/academics/nursery" },
              { icon: "📖", title: "Primary School", desc: "Strong academic foundations for ages 6-11", link: "/academics/primary" },
              { icon: "🎓", title: "Secondary School", desc: "Advanced education for ages 12-16", link: "/academics/secondary" }
            ].map((program, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 text-center border border-gray-100 hover:-translate-y-2 hover:border-green-200 group">
                <div className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300">{program.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">{program.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{program.desc}</p>
                <Link to={program.link} className="text-green-600 font-semibold hover:text-green-700 transition-colors text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 px-5 text-center w-full overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1523050854058-8df90110c7f1?w=1200&h=400&fit=crop)',
            filter: 'brightness(0.4)',
            transform: 'scale(1.1)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-700/80" />
        <div className="relative max-w-3xl mx-auto px-5 z-10">
          <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-4 animate-pulse">
            Ready to Join Us?
          </h2>
          <p className="text-green-100 text-base md:text-lg mb-6 leading-relaxed">
            Give your child the gift of quality education that builds bright minds for a better future.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/admissions" 
              className="inline-block bg-white text-green-600 px-8 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:scale-105 transition-transform hover:shadow-2xl"
            >
              Buy Now →
            </Link>
            <Link 
              to="/contact" 
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-white hover:text-green-600 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(15px);
            opacity: 0;
          }
        }
        @keyframes slideRight {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideLeft {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease forwards;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease forwards;
          opacity: 0;
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease forwards;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float 4s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .animate-bounce {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
        .animate-slideRight {
          animation: slideRight 2s ease-out forwards;
        }
        .animate-slideLeft {
          animation: slideLeft 2s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 200ms;
        }
        .delay-400 {
          animation-delay: 400ms;
        }
        .delay-600 {
          animation-delay: 600ms;
        }
        .delay-1000 {
          animation-delay: 1000ms;
        }
        .delay-1500 {
          animation-delay: 1500ms;
        }
        .delay-1800 {
          animation-delay: 1800ms;
        }
        .delay-2000 {
          animation-delay: 2000ms;
        }
        .delay-2500 {
          animation-delay: 2500ms;
        }
        .delay-3000 {
          animation-delay: 3000ms;
        }
      `}</style>
    </div>
  );
};

export default Home;
