import React, { useState } from "react";
// import CompulsoryTimesignup from "../SignUp/CompulsoryTimesignup";

const Sidebar = (props) => {
  const [showSignupModal, setShowSignupModal] = useState(false);

  return (
    <aside className="w-full md:w-1/3 p-4">
      <div className="bg-white p-6 shadow-md rounded-lg border border-gray-100 mb-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 border-b border-gray-200 pb-2">
          Quick Actions
        </h3>
        <button
          className="bg-teal-600 hover:bg-teal-700 w-full text-white py-3 px-4 rounded-md font-medium transition-colors duration-300 flex items-center justify-center shadow-sm"
          onClick={() => {
            setShowSignupModal(true);
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Apply Now
        </button>

        <a href={props.brochurelink}>
          <button className="bg-purple-600 hover:bg-purple-700 w-full text-white py-3 px-4 mt-4 rounded-md font-medium transition-colors duration-300 flex items-center justify-center shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Brochure
          </button>
        </a>
      </div>

      {/* Debugging Console Log */}
      {console.log("showSignupModal state:", showSignupModal)}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Apply Now</h3>
              <button 
                className="text-gray-500 hover:text-gray-800"
                onClick={() => setShowSignupModal(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="mb-4">Please fill out the form to apply.</p>
            <div className="flex justify-end mt-4">
              <button 
                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded"
                onClick={() => setShowSignupModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
