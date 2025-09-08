import React, { useState } from "react";
import CustomSidebar from "./CustomSidebar";
import PropTypes from "prop-types";

const FAQ = (props) => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  // Create an array of FAQ data
  const faqData = [
    { question: props.FAQquestion1, answer: props.FAQAns1 },
    { question: props.FAQquestion2, answer: props.FAQAns2 },
    { question: props.FAQquestion3, answer: props.FAQAns3 },
    { question: props.FAQquestion4, answer: props.FAQAns4 },
    { question: props.FAQquestion5, answer: props.FAQAns5 },
    { question: props.FAQquestion6, answer: props.FAQAns6 },
    { question: props.FAQquestion7, answer: props.FAQAns7 },
    { question: props.FAQquestion8, answer: props.FAQAns8 },
    { question: props.FAQquestion9, answer: props.FAQAns9 },
    { question: props.FAQquestion10, answer: props.FAQAns10 },
    { question: props.FAQquestion11, answer: props.FAQAns11 },
    { question: props.FAQquestion12, answer: props.FAQAns12 },
  ];

  // Filter out any FAQs that don't have questions
  const filteredFAQs = faqData.filter((faq) => faq.question);

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen p-4">
      <div className="container mx-auto">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 mb-6">
          <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
            <h2 className="text-xl md:text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-100 text-sm mt-1">
              Common questions about admissions, programs, and campus life
            </p>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* FAQ Section */}
          <div className="w-full md:w-2/3">
            {filteredFAQs.length > 0 ? (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-md rounded-lg border border-gray-200 overflow-hidden"
                  >
                    <button
                      className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 focus:outline-none"
                      onClick={() => toggleFAQ(index)}
                    >
                      <h3 className="text-lg font-medium text-gray-800">
                        {faq.question}
                      </h3>
                      <svg
                        className={`h-5 w-5 text-gray-500 transition-transform ${
                          expandedFAQ === index ? "transform rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {expandedFAQ === index && (
                      <div className="p-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-700 mt-4">No FAQs Available</h3>
                <p className="text-gray-500 mt-2">Please check back later for frequently asked questions.</p>
              </div>
            )}
            
            {filteredFAQs.length > 0 && (
              <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-200 flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-blue-800">
                    Still have questions? Contact the admissions office directly for more information about programs, admission requirements, and campus visits.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Section */}
          <div className="w-full md:w-1/3 mt-6 md:mt-0">
            <div className="w-full">
              <CustomSidebar
                applynowlink={props.applynowlink}
                brochurelink={props.brochurelink}
                SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
                SidebarAdvertiseVideosSction1={props.SidebarAdvertiseVideosSction1}
                SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
                SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
