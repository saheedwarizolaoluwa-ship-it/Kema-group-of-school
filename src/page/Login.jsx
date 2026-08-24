import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="w-full max-w-full overflow-x-hidden bg-gray-50 min-h-screen pt-[70px]">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-green-800 py-20 px-5 text-center w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">🔐</span>
            <span className="text-white/90 text-sm font-medium">Login</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Login to Your Account
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Click the button below to sign in and access your dashboard.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-5 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <div className="text-6xl mb-6">🏫</div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Kema Group of School
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Sign in to your account to access your dashboard, view results, 
            and manage your profile.
          </p>

          {/* Login Button - Links to Schoolifix */}
          <a
            href="https://schoolifix.com/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            🔐 Login
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          <p className="text-sm text-gray-500 mt-4 flex items-center justify-center gap-2">
            <span className="text-green-500">🔒</span>
            You will be redirected to our secure login portal
          </p>
        </div>

        {/* Info Boxes */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-gray-600 text-sm">
              If you're having trouble logging in, please contact the school administration.
            </p>
            <Link to="/contact" className="text-green-600 font-semibold text-sm hover:text-green-700 transition-colors inline-block mt-3">
              Contact Us →
            </Link>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all">
            <div className="text-3xl mb-3">📌</div>
            <h3 className="font-semibold text-gray-900 mb-2">Information</h3>
            <p className="text-gray-600 text-sm">
              Make sure you have your username and password ready before clicking the button above.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-5 bg-gradient-to-br from-green-600 to-green-800 text-center w-full">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Don't Have an Account?
          </h2>
          <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">
            Create your account today and get access to all the features and resources.
          </p>
          <a
            href="https://schoolifix.com/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-3.5 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform hover:shadow-2xl"
          >
            Create Account →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;