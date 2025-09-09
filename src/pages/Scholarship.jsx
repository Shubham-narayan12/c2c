import React from 'react';
import Sidebar from './Sidebar';

const Scholarship = (props) => {
  // Check if scholarship data is available
  const hasScholarshipData = props.ScholarshipName1 || props.ScholarshipName2 || props.ScholarshipName3 || 
                             props.ScholarshipName4 || props.ScholarshipName5 || props.ScholarshipName6 || 
                             props.ScholarshipName7 || props.ScholarshipName8 || props.ScholarshipName9 || 
                             props.ScholarshipName10;

  return (
    <div className="flex flex-col lg:flex-row p-5 lg:space-x-4">
      {/* Main Content */}
      <main className="lg:w-2/3 w-full py-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block mb-6">
            {props.CollegeName} Scholarships
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {props.ScholarshipDescription}
          </p>
        </div>
        
        <h2 className="text-xl sm:text-2xl mb-6 font-bold text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
          Available Scholarships
        </h2>

        {/* Scholarship Info Card */}
        <div className="bg-gray-50 p-5 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex items-start">
            <div className="bg-[#ab0c2f]/10 p-3 rounded-full mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-1">Why Scholarships Matter</h4>
              <p className="text-gray-600 text-sm">Scholarships provide financial assistance based on academic merit, extracurricular achievements, or financial need. They can significantly reduce education costs.</p>
            </div>
          </div>
        </div>

        {/* Conditional rendering based on scholarship data availability */}
        {hasScholarshipData ? (
          // Scholarship Table
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name of the Scholarship</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Eligibility Criteria</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Award Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Map through the scholarships */}
                  {Array.from({ length: 10 }, (_, index) => {
                    const name = props[`ScholarshipName${index + 1}`];
                    const criteria = props[`ScholarshipEligibilCriteria${index + 1}`];
                    const award = props[`ScholarshipAward${index + 1}`];

                    return name ? (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'}>
                        <td className="px-6 py-4 whitespace-normal text-sm font-medium text-[#ab0c2f]">{name}</td>
                        <td className="px-6 py-4 whitespace-normal text-sm text-gray-700">{criteria}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {award}
                          </span>
                        </td>
                      </tr>
                    ) : null;
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          // Fallback content when no scholarship data is available
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="bg-gray-100 p-4 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">No Scholarships Available</h3>
              <p className="text-gray-600 mb-6 max-w-md">
                Currently, there are no scholarships data available for this institute. 
                Please check back later for updated information.
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 w-full max-w-md">
                <h4 className="text-md font-medium text-gray-800 flex items-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1v-3a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Looking for Financial Aid?
                </h4>
                <p className="text-sm text-gray-600">
                  Contact the college's financial aid office directly for the most up-to-date information 
                  regarding scholarships, grants, and other financial assistance programs.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sidebar Section - Right on desktop, below on mobile */}

      <Sidebar
        applynowlink={props.applynowlink}
        brochurelink={props.brochurelink}
        SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
        SidebarAdvertiseVideosSction1={props.SidebarAdvertiseVideosSction1}
        SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
        SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
      />
    </div>
  );
}

export default Scholarship;
