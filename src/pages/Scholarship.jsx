import PropTypes from 'prop-types';
import CustomSidebar from './CustomSidebar';

const Scholarship = (props) => {
  // Support                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">both direct props and collegeData prop
  const collegeData = props.collegeData || props;
  
  // Check if scholarship data is available
  const hasScholarshipData = collegeData.ScholarshipName1 || collegeData.scholarshipName1 || 
                             collegeData.ScholarshipName2 || collegeData.scholarshipName2 || 
                             collegeData.ScholarshipName3 || collegeData.scholarshipName3 || 
                             collegeData.ScholarshipName4 || collegeData.scholarshipName4 || 
                             collegeData.ScholarshipName5 || collegeData.scholarshipName5 || 
                             collegeData.ScholarshipName6 || collegeData.scholarshipName6 || 
                             collegeData.ScholarshipName7 || collegeData.scholarshipName7 || 
                             collegeData.ScholarshipName8 || collegeData.scholarshipName8 || 
                             collegeData.ScholarshipName9 || collegeData.scholarshipName9 || 
                             collegeData.ScholarshipName10 || collegeData.scholarshipName10;

  return (
    <div className="flex flex-col lg:flex-row p-4 space-y-8 lg:space-y-0 lg:space-x-4">
      {/* Main Content */}
      <div className="lg:w-2/3 space-y-8">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 -mt-8 -mr-8 bg-gradient-to-br from-yellow-100 to-yellow-400 rounded-full opacity-20"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              <span className="relative">
                {collegeData.CollegeName || collegeData.name} Scholarships
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#ab0c2f] rounded-full"></span>
              </span>
            </h2>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg mt-4 border-l-4 border-yellow-400">
              <p className="text-gray-700 leading-relaxed mb-2">
                {collegeData.ScholarshipDescription || collegeData.scholarshipDescription || 
                  "Scholarships are an important financial resource for students. This page details the various scholarship opportunities available at this institution."}
              </p>
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>Updated for academic year {new Date().getFullYear()}-{new Date().getFullYear() + 1}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center mb-6">
          <div className="h-10 w-1.5 bg-gradient-to-b from-yellow-500 to-amber-600 rounded-full mr-4"></div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Available Scholarships
          </h2>
          <div className="ml-auto">
            <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
              {hasScholarshipData ? 'Multiple options available' : 'Check back soon'}
            </span>
          </div>
        </div>

        {/* Scholarship Info Card */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-5 rounded-xl shadow-sm border border-amber-200 mb-6 transform hover:-translate-y-1 transition-transform duration-300">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="bg-gradient-to-br from-amber-400 to-amber-500 p-4 rounded-xl shadow-inner flex-shrink-0 sm:mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-amber-800 mb-2 flex items-center">
                Why Scholarships Matter
                <span className="ml-2 px-2 py-0.5 bg-amber-200 text-amber-800 text-xs rounded-full">Important</span>
              </h4>
              <p className="text-gray-700 leading-relaxed">
                Scholarships provide financial assistance based on academic merit, extracurricular achievements, or financial need. They can significantly reduce education costs and make your college experience more affordable.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <div className="flex items-center px-3 py-1 bg-white rounded-full border border-amber-200 text-sm text-amber-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Merit-based
                </div>
                <div className="flex items-center px-3 py-1 bg-white rounded-full border border-amber-200 text-sm text-amber-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Need-based
                </div>
                <div className="flex items-center px-3 py-1 bg-white rounded-full border border-amber-200 text-sm text-amber-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Talent-based
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Conditional rendering based on scholarship data availability */}
        {hasScholarshipData ? (
          // Scholarship Table
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4 text-white flex justify-between items-center">
              <h3 className="font-bold flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                </svg>
                Scholarship Opportunities
              </h3>
              <span className="bg-white text-amber-700 text-xs px-2 py-1 rounded-full font-medium">
                {Array.from({ length: 10 }, (_, index) => {
                  const num = index + 1;
                  return collegeData[`ScholarshipName${num}`] || collegeData[`scholarshipName${num}`];
                }).filter(Boolean).length} Available
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-amber-200">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                        </svg>
                        Name of the Scholarship
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-amber-200">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Eligibility Criteria
                      </div>
                    </th>
                    <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-amber-200">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                        </svg>
                        Award Amount
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Map through the scholarships */}
                  {Array.from({ length: 10 }, (_, index) => {
                    const num = index + 1;
                    const name = collegeData[`ScholarshipName${num}`] || collegeData[`scholarshipName${num}`];
                    const criteria = collegeData[`ScholarshipEligibilCriteria${num}`] || collegeData[`scholarshipEligibilCriteria${num}`];
                    const award = collegeData[`ScholarshipAward${num}`] || collegeData[`scholarshipAward${num}`];

                    return name ? (
                      <tr key={index} className={`transition duration-300 ease-in-out ${index % 2 === 0 ? 'bg-white hover:bg-amber-50' : 'bg-amber-50/30 hover:bg-amber-50'}`}>
                        <td className="px-6 py-4 whitespace-normal text-sm">
                          <div className="font-semibold text-[#ab0c2f] mb-1">{name}</div>
                          {index < 3 && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                              <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 8 8">
                                <path d="M2.3 6.73L.6 4.53c-.4-1.04.46-1.4 1.1-.8l1.1 1.4 3.4-3.8c.6-.63 1.6-.27 1.2.7l-4 4.6c-.43.5-.8.4-1.1.1z" />
                              </svg>
                              Popular Choice
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-normal">
                          <div className="text-sm text-gray-700">
                            {criteria}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-4 py-2 inline-flex text-sm leading-5 font-bold rounded-lg bg-green-100 text-green-800 border border-green-200">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {award}
                          </span>
                        </td>
                      </tr>
                    ) : null;
                  })}
                </tbody>
              </table>
            </div>
            
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                For the latest scholarship information, please contact the institution&apos;s financial aid office.
              </p>
            </div>
          </div>
        ) : (
          // Fallback content when no scholarship data is available
          <div className="bg-white p-8 rounded-xl shadow-md border border-amber-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 bg-gradient-to-bl from-amber-100 to-transparent rounded-full opacity-50 -mt-20 -mr-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-amber-100 to-transparent rounded-full opacity-50 -mb-20 -ml-20"></div>
            
            <div className="flex flex-col items-center text-center relative z-10">
              <div className="bg-gradient-to-r from-amber-100 to-amber-200 p-6 rounded-full mb-6 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              
              <div className="px-4 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold mb-4">
                Information Notice
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Scholarships Available Yet</h3>
              
              <p className="text-gray-600 mb-6 max-w-md leading-relaxed">
                Currently, there are no scholarship details available for this institution. 
                The information may be updated soon as part of our ongoing data collection process.
              </p>
              
              <div className="w-full max-w-md mb-8">
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full w-1/3"></div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>Data collection in progress</span>
                  <span>Updated regularly</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-xl border border-amber-200 w-full max-w-md shadow-sm">
                <h4 className="text-md font-bold text-amber-800 flex items-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-amber-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1v-3a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Looking for Financial Aid?
                </h4>
                
                <div className="space-y-3">
                  <p className="text-gray-700">
                    Contact the college&apos;s financial aid office directly for the most up-to-date information 
                    regarding scholarships, grants, and other financial assistance programs.
                  </p>
                  
                  <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-amber-100">
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                      <span className="text-sm font-medium">Contact Financial Aid Office</span>
                    </div>
                    <button className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors duration-200">
                      Inquire
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-amber-200 flex justify-between items-center">
                  <span className="text-xs text-gray-500">Last checked: {new Date().toLocaleDateString()}</span>
                  <span className="text-xs bg-amber-100 px-2 py-1 rounded text-amber-800">Will update soon</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar Section */}
      <div className="lg:w-1/3 w-full">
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
  );
};

// PropTypes validation
Scholarship.propTypes = {
  collegeData: PropTypes.object,
  // Direct props for backward compatibility
  CollegeName: PropTypes.string,
  name: PropTypes.string,
  ScholarshipDescription: PropTypes.string,
  scholarshipDescription: PropTypes.string,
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
  // We're not listing all the individual scholarshipName props as they're dynamically accessed
};

export default Scholarship;
