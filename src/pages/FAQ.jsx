import React, { useState } from "react";
import CustomSidebar from "./CustomSidebar";
import PropTypes from "prop-types";

const FAQ = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;

  const [expandedFAQ, setExpandedFAQ] = useState(null);

  // Create an array of FAQ data
  const faqData = [
    { 
      question: collegeData.FAQquestion1 || collegeData.faqQuestion1, 
      answer: collegeData.FAQAns1 || collegeData.faqAns1
    },
    { 
      question: collegeData.FAQquestion2 || collegeData.faqQuestion2, 
      answer: collegeData.FAQAns2 || collegeData.faqAns2
    },
    { 
      question: collegeData.FAQquestion3 || collegeData.faqQuestion3, 
      answer: collegeData.FAQAns3 || collegeData.faqAns3
    },
    { 
      question: collegeData.FAQquestion4 || collegeData.faqQuestion4, 
      answer: collegeData.FAQAns4 || collegeData.faqAns4
    },
    { 
      question: collegeData.FAQquestion5 || collegeData.faqQuestion5, 
      answer: collegeData.FAQAns5 || collegeData.faqAns5
    },
    { 
      question: collegeData.FAQquestion6 || collegeData.faqQuestion6, 
      answer: collegeData.FAQAns6 || collegeData.faqAns6
    },
    { 
      question: collegeData.FAQquestion7 || collegeData.faqQuestion7, 
      answer: collegeData.FAQAns7 || collegeData.faqAns7
    },
    { 
      question: collegeData.FAQquestion8 || collegeData.faqQuestion8, 
      answer: collegeData.FAQAns8 || collegeData.faqAns8
    },
    { 
      question: collegeData.FAQquestion9 || collegeData.faqQuestion9, 
      answer: collegeData.FAQAns9 || collegeData.faqAns9
    },
    { 
      question: collegeData.FAQquestion10 || collegeData.faqQuestion10, 
      answer: collegeData.FAQAns10 || collegeData.faqAns10
    },
    { 
      question: collegeData.FAQquestion11 || collegeData.faqQuestion11, 
      answer: collegeData.FAQAns11 || collegeData.faqAns11
    },
    { 
      question: collegeData.FAQquestion12 || collegeData.faqQuestion12, 
      answer: collegeData.FAQAns12 || collegeData.faqAns12
    },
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
              <div className="mt-8 bg-[#ab0c2f]/5 p-4 rounded-lg border border-[#ab0c2f]/20 flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#ab0c2f] mt-0.5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-[#ab0c2f]">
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
                applynowlink={collegeData.applynowlink || collegeData.applyNowLink}
                brochurelink={collegeData.brochurelink || collegeData.brochureLink}
                SidebarAdvertiseNameVideos1={collegeData.SidebarAdvertiseNameVideos1 || collegeData.sidebarAdvertiseNameVideos1}
                SidebarAdvertiseVideosSction1={collegeData.SidebarAdvertiseVideosSction1 || collegeData.sidebarAdvertiseVideosSction1}
                SidebarAdvertiseNameVideos2={collegeData.SidebarAdvertiseNameVideos2 || collegeData.sidebarAdvertiseNameVideos2}
                SidebarAdvertiseVideosSction2={collegeData.SidebarAdvertiseVideosSction2 || collegeData.sidebarAdvertiseVideosSction2}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// PropTypes validation
FAQ.propTypes = {
  collegeData: PropTypes.object,
  // Direct props for backward compatibility
  FAQquestion1: PropTypes.string,
  FAQAns1: PropTypes.string,
  FAQquestion2: PropTypes.string,
  FAQAns2: PropTypes.string,
  FAQquestion3: PropTypes.string,
  FAQAns3: PropTypes.string,
  FAQquestion4: PropTypes.string,
  FAQAns4: PropTypes.string,
  FAQquestion5: PropTypes.string,
  FAQAns5: PropTypes.string,
  FAQquestion6: PropTypes.string,
  FAQAns6: PropTypes.string,
  FAQquestion7: PropTypes.string,
  FAQAns7: PropTypes.string,
  FAQquestion8: PropTypes.string,
  FAQAns8: PropTypes.string,
  FAQquestion9: PropTypes.string,
  FAQAns9: PropTypes.string,
  FAQquestion10: PropTypes.string,
  FAQAns10: PropTypes.string,
  FAQquestion11: PropTypes.string,
  FAQAns11: PropTypes.string,
  FAQquestion12: PropTypes.string,
  FAQAns12: PropTypes.string,
  applynowlink: PropTypes.string,
  applyNowLink: PropTypes.string,
  brochurelink: PropTypes.string,
  brochureLink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  sidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  sidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
  sidebarAdvertiseNameVideos2: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  sidebarAdvertiseVideosSction2: PropTypes.string
};

export default FAQ;
