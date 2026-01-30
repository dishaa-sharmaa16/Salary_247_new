import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Home = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleApplyNow = async (e) => {
    e.preventDefault();
    if (mobileNumber.length === 10) {
      setIsLoading(true);
      setTimeout(() => {
        alert('Application submitted! We\'ll contact you soon.');
        setMobileNumber('');
        setIsLoading(false);
      }, 1500);
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50" data-testid="home-page">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20" data-testid="hero-section">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in" data-testid="hero-content">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight" data-testid="hero-heading">
                <span className="text-gray-800">Instant Loans for </span>
                <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 bg-clip-text text-transparent animate-gradient">
                  Salaried Professionals
                </span>
              </h1>
              <p className="text-xl lg:text-2xl font-semibold text-blue-600" data-testid="hero-subheading">
                Quick. Simple. Transparent.
              </p>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed" data-testid="hero-description">
              Get funds directly in your bank with minimal documentation and clear,
              easy-to-understand terms.
            </p>

            {/* Application Form */}
            <form onSubmit={handleApplyNow} className="space-y-4" data-testid="application-form">
              <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="tel"
                    placeholder="Enter Mobile Number"
                    maxLength="10"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 h-14 text-lg px-6 rounded-xl border-2 border-gray-300 focus:border-orange-500 transition-colors"
                    data-testid="mobile-number-input"
                  />
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-14 px-8 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    data-testid="apply-now-button"
                  >
                    {isLoading ? 'Processing...' : 'Apply Now'}
                  </Button>
                </div>
              </div>
            </form>

            {/* Features */}
            <div className="space-y-3" data-testid="features-list">
              <div className="flex items-center space-x-3 group" data-testid="feature-online">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">100% Online — No Branch Visits</span>
              </div>
              <div className="flex items-center space-x-3 group" data-testid="feature-fast">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">Fast Decisions — Funds in hours</span>
              </div>
              <div className="flex items-center space-x-3 group" data-testid="feature-transparent">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">Transparent Rates & Flexible Repayment</span>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:block animate-float" data-testid="hero-illustration">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-orange-400/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white/40 backdrop-blur-sm p-8 rounded-3xl border border-white/50 shadow-2xl">
                <div className="aspect-square bg-gradient-to-br from-blue-100 via-white to-orange-100 rounded-2xl flex items-center justify-center p-12">
                  <div className="w-full space-y-6">
                    <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xl font-bold">₹</span>
                        </div>
                        <div className="flex-1">
                          <div className="h-3 bg-gray-200 rounded-full w-3/4 mb-2"></div>
                          <div className="h-2 bg-gray-100 rounded-full w-1/2"></div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xl font-bold">⏱</span>
                        </div>
                        <div className="flex-1">
                          <div className="h-3 bg-gray-200 rounded-full w-2/3 mb-2"></div>
                          <div className="h-2 bg-gray-100 rounded-full w-1/3"></div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xl font-bold">✓</span>
                        </div>
                        <div className="flex-1">
                          <div className="h-3 bg-gray-200 rounded-full w-4/5 mb-2"></div>
                          <div className="h-2 bg-gray-100 rounded-full w-2/5"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-white py-16" data-testid="why-choose-us-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Why Choose Salary 24X7?</h2>
            <p className="text-gray-600 text-lg">We make borrowing simple, fast, and transparent</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Instant Approval</h3>
              <p className="text-gray-600">Get loan approval in minutes with our automated system and quick verification process.</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">💰</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Low Interest Rates</h3>
              <p className="text-gray-600">Competitive interest rates starting from 10.99% per annum with flexible repayment options.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4">
                <span className="text-white text-2xl font-bold">🔒</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">100% Secure</h3>
              <p className="text-gray-600">Your data is protected with bank-grade encryption and secure processing systems.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;