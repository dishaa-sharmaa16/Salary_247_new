import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What is the minimum and maximum loan amount I can apply for?',
      answer: 'You can apply for loans ranging from ₹10,000 to ₹5,00,000 depending on your salary and eligibility criteria.'
    },
    {
      question: 'How long does it take to get loan approval?',
      answer: 'Our automated system provides instant approval decisions. Once approved, funds are disbursed to your bank account within 2-4 hours.'
    },
    {
      question: 'What documents do I need to apply?',
      answer: 'You need minimal documentation: Valid ID proof (Aadhaar/PAN), last 3 months salary slips, and bank statements. Everything can be uploaded online.'
    },
    {
      question: 'What is the interest rate on loans?',
      answer: 'Interest rates start from 10.99% per annum and vary based on your credit profile, loan amount, and tenure. All rates are clearly mentioned before you accept the loan.'
    },
    {
      question: 'Can I prepay my loan without penalties?',
      answer: 'Yes, we offer flexible prepayment options with minimal or no prepayment charges depending on your loan agreement.'
    },
    {
      question: 'Who is eligible for a loan?',
      answer: 'Salaried individuals aged 21-58 years with a minimum monthly income of ₹15,000 and at least 3 months of employment are eligible to apply.'
    },
    {
      question: 'Is my data and information secure?',
      answer: 'Absolutely! We use bank-grade 256-bit SSL encryption to protect your data. Your information is never shared with third parties without your consent.'
    },
    {
      question: 'What are the repayment options available?',
      answer: 'We offer flexible EMI options ranging from 3 to 36 months. You can choose monthly, bi-weekly, or custom repayment schedules that suit your financial situation.'
    },
    {
      question: 'Will applying for a loan affect my credit score?',
      answer: 'Initial application involves a soft credit check which does not impact your score. Only when you accept the loan offer, a hard inquiry is made.'
    },
    {
      question: 'Can I apply if I have an existing loan?',
      answer: 'Yes, you can apply even if you have existing loans. However, approval will depend on your debt-to-income ratio and overall credit profile.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50" data-testid="faq-page">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-20" data-testid="faq-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl lg:text-2xl text-blue-100">Find answers to common questions about our loan services</p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16" data-testid="faq-list">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all"
              data-testid={`faq-item-${index}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                data-testid={`faq-question-${index}`}
              >
                <span className="text-lg font-semibold text-gray-800 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-orange-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5" data-testid={`faq-answer-${index}`}>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Still Have Questions */}
      <div className="bg-white py-16" data-testid="contact-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Still Have Questions?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Can't find the answer you're looking for? Our support team is here to help!
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Contact Support
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;