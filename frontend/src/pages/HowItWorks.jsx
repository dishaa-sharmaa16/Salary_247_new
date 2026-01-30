import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FileText, CheckCircle, CreditCard, Banknote } from 'lucide-react';

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50" data-testid="how-it-works-page">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-20" data-testid="how-it-works-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">How It Works</h1>
          <p className="text-xl lg:text-2xl text-blue-100">Get your loan in 4 simple steps</p>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="steps-section">
        <div className="space-y-16">
          {/* Step 1 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center" data-testid="step-1">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-12 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-100 rounded"></div>
                    <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-4">
              <div className="inline-block bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Step 1</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Fill Application Form</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Enter your basic details including mobile number, employment information, and loan amount required. The form takes less than 3 minutes to complete.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Simple online form</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">No physical paperwork</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Takes only 3 minutes</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center" data-testid="step-2">
            <div className="space-y-4">
              <div className="inline-block bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Step 2</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Instant Verification</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our automated system instantly verifies your employment and income details. We use advanced AI algorithms to process your application in real-time.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">AI-powered verification</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Instant credit assessment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Real-time status updates</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-3xl p-12 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-green-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-green-100 rounded"></div>
                    <div className="h-3 bg-green-100 rounded w-5/6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center" data-testid="step-3">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-12 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                      <CreditCard className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-blue-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">APPROVED</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-4">
              <div className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Step 3</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Get Approval</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Receive instant loan approval notification via SMS and email. Review your loan terms, interest rate, and repayment schedule before final acceptance.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Instant approval decision</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Transparent terms</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">No hidden charges</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 4 */}
          <div className="grid lg:grid-cols-2 gap-12 items-center" data-testid="step-4">
            <div className="space-y-4">
              <div className="inline-block bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Step 4</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Receive Funds</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Once you accept the loan terms, funds are disbursed directly to your bank account within 2-4 hours. Start using your money immediately for any purpose.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Direct bank transfer</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Funds in 2-4 hours</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Use for any purpose</span>
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl p-12 shadow-2xl">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Banknote className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-purple-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">₹50,000</div>
                    <div className="text-sm text-gray-600">Credited to your account</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 py-16" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">Apply now and get funds in your account within hours!</p>
          <button className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            Apply for Loan Now
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HowItWorks;