import PropTypes from 'prop-types';
import CustomSidebar from './CustomSidebar';

const Facilities = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;

  return (
    <div className="flex flex-col lg:flex-row p-4 space-y-8 lg:space-y-0 lg:space-x-4">
      {/* Main Facilities Section */}
      <div className="lg:w-2/3 space-y-8">
        {/* Title Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block mb-6">
            {collegeData.CollegeName || collegeData.name} Campus
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {collegeData.CollegeFacilitiesInfo || collegeData.collegeFacilitiesInfo}
          </p>
        </div>

        {/* Campus Highlights Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            Campus Highlights
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {collegeData.collegeHighlights}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {(collegeData.CampusFacility1 || collegeData.campusFacility1) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility1 || collegeData.campusFacility1}</span>
              </li>
            )}
            {(collegeData.CampusFacility2 || collegeData.campusFacility2) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility2 || collegeData.campusFacility2}</span>
              </li>
            )}
            {(collegeData.CampusFacility3 || collegeData.campusFacility3) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility3 || collegeData.campusFacility3}</span>
              </li>
            )}
            {(collegeData.CampusFacility4 || collegeData.campusFacility4) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility4 || collegeData.campusFacility4}</span>
              </li>
            )}
            {(collegeData.CampusFacility5 || collegeData.campusFacility5) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility5 || collegeData.campusFacility5}</span>
              </li>
            )}
            {(collegeData.CampusFacility6 || collegeData.campusFacility6) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility6 || collegeData.campusFacility6}</span>
              </li>
            )}
            {(collegeData.CampusFacility7 || collegeData.campusFacility7) && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{collegeData.CampusFacility7 || collegeData.campusFacility7}</span>
              </li>
            )}
          </ul>
        </div>

        {/* Image Sections */}
        {(collegeData.CampusFacility1 || collegeData.campusFacility1) && 
         (collegeData.CampusFacility1PhotoURL || collegeData.campusFacility1PhotoURL) && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={collegeData.CampusFacility1PhotoURL || collegeData.campusFacility1PhotoURL}
                alt={collegeData.CampusFacility1 || collegeData.campusFacility1}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {collegeData.CampusFacility1 || collegeData.campusFacility1}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {collegeData.CampusFacility1Paragraph || collegeData.campusFacility1Paragraph}
              </p>
            </div>
          </div>
        )}

        {(collegeData.CampusFacility2 || collegeData.campusFacility2) && 
         (collegeData.CampusFacility2PhotoURL || collegeData.campusFacility2PhotoURL) && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={collegeData.CampusFacility2PhotoURL || collegeData.campusFacility2PhotoURL}
                alt={collegeData.CampusFacility2 || collegeData.campusFacility2}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {collegeData.CampusFacility2 || collegeData.campusFacility2}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {collegeData.CampusFacility2Paragraph || collegeData.campusFacility2Paragraph}
              </p>
            </div>
          </div>
        )}

        {(collegeData.CampusFacility3 || collegeData.campusFacility3) && 
         (collegeData.CampusFacility3PhotoURL || collegeData.campusFacility3PhotoURL) && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={collegeData.CampusFacility3PhotoURL || collegeData.campusFacility3PhotoURL}
                alt={collegeData.CampusFacility3 || collegeData.campusFacility3}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {collegeData.CampusFacility3 || collegeData.campusFacility3}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {collegeData.CampusFacility3Paragraph || collegeData.campusFacility3Paragraph}
              </p>
            </div>
          </div>
        )}
        
        {(collegeData.CampusFacility4 || collegeData.campusFacility4) && 
         (collegeData.CampusFacility4PhotoURL || collegeData.campusFacility4PhotoURL) && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={collegeData.CampusFacility4PhotoURL || collegeData.campusFacility4PhotoURL}
                alt={collegeData.CampusFacility4 || collegeData.campusFacility4}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {collegeData.CampusFacility4 || collegeData.campusFacility4}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {collegeData.CampusFacility4Paragraph || collegeData.campusFacility4Paragraph}
              </p>
            </div>
          </div>
        )}

        {(collegeData.CampusFacility5 || collegeData.campusFacility5) && 
         (collegeData.CampusFacility5PhotoURL || collegeData.campusFacility5PhotoURL) && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={collegeData.CampusFacility5PhotoURL || collegeData.campusFacility5PhotoURL}
                alt={collegeData.CampusFacility5 || collegeData.campusFacility5}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {collegeData.CampusFacility5 || collegeData.campusFacility5}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {collegeData.CampusFacility5Paragraph || collegeData.campusFacility5Paragraph}
              </p>
            </div>
          </div>
        )}

        {/* Hostel Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            {collegeData.CollegeName || collegeData.name} Hostel Facilities
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            {collegeData.HostelParagraph || collegeData.hostelParagraph}
          </p>
          
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Available Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(collegeData.CollegeHostelFacility1 || collegeData.collegeHostelFacility1) && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{collegeData.CollegeHostelFacility1 || collegeData.collegeHostelFacility1}</span>
                </div>
              )}
              {(collegeData.CollegeHostelFacility2 || collegeData.collegeHostelFacility2) && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{collegeData.CollegeHostelFacility2 || collegeData.collegeHostelFacility2}</span>
                </div>
              )}
              {(collegeData.CollegeHostelFacility3 || collegeData.collegeHostelFacility3) && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{collegeData.CollegeHostelFacility3 || collegeData.collegeHostelFacility3}</span>
                </div>
              )}
              {(collegeData.CollegeHostelFacility4 || collegeData.collegeHostelFacility4) && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{collegeData.CollegeHostelFacility4 || collegeData.collegeHostelFacility4}</span>
                </div>
              )}
              {(collegeData.CollegeHostelFacility5 || collegeData.collegeHostelFacility5) && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{collegeData.CollegeHostelFacility5 || collegeData.collegeHostelFacility5}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hostel Fee Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            {collegeData.CollegeName || collegeData.name} Hostel Fee Structure
          </h3>

          <div className="flex flex-col md:flex-row items-start gap-6 mb-6">
            <div className="w-full md:w-1/3">
              <div className="bg-[#ab0c2f]/5 p-4 rounded-lg">
                <div className="flex items-center mb-3">
                  <div className="p-2 bg-[#ab0c2f]/10 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#ab0c2f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-medium text-gray-800">Hostel Information</h4>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  The hostel fee is added to the total course fee of{" "}
                  <span className="font-medium text-[#ab0c2f]">
                    {collegeData.CollegeName || collegeData.name}
                  </span>
                  . Candidates can refer to the details provided here.
                </p>
              </div>
            </div>
            
            <div className="w-full md:w-2/3">
              {/* Conditional Rendering for Hostel Fee Table */}
              {(collegeData.CollegeCautionFees || collegeData.collegeCautionFees || 
                collegeData.totalhostelfee || collegeData.totalHostelFee) ? (
                <div className="overflow-hidden bg-white rounded-lg shadow-sm border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Component</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {(collegeData.CollegeCautionFees || collegeData.collegeCautionFees) && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">Caution Deposit</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-[#ab0c2f]/10 text-[#ab0c2f]">
                              {collegeData.CollegeCautionFees || collegeData.collegeCautionFees}
                            </span>
                          </td>
                        </tr>
                      )}
                      {(collegeData.totalhostelfee || collegeData.totalHostelFee) && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">Total Hostel Fee</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              {collegeData.totalhostelfee || collegeData.totalHostelFee}
                            </span>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="bg-white p-6 rounded-lg border border-gray-200 text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h4 className="text-lg font-medium text-gray-800 mb-2">No Fee Details Available</h4>
                  <p className="text-gray-600 max-w-md mx-auto">
                    Currently, there are no specific fee details available. Please
                    contact the administration for more information.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <div className="flex">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-yellow-700">
                Note: The fee mentioned here is as per an unofficial source and is indicative. Please verify with the institution directly for the most current and accurate information.
              </p>
            </div>
          </div>
        </div>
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
Facilities.propTypes = {
  collegeData: PropTypes.object,
  // Direct props for backward compatibility
  CollegeName: PropTypes.string,
  name: PropTypes.string,
  CollegeFacilitiesInfo: PropTypes.string,
  collegeFacilitiesInfo: PropTypes.string,
  collegeHighlights: PropTypes.string,
  CampusFacility1: PropTypes.string,
  campusFacility1: PropTypes.string,
  CampusFacility2: PropTypes.string,
  campusFacility2: PropTypes.string,
  CampusFacility3: PropTypes.string,
  campusFacility3: PropTypes.string,
  CampusFacility4: PropTypes.string,
  campusFacility4: PropTypes.string,
  CampusFacility5: PropTypes.string,
  campusFacility5: PropTypes.string,
  CampusFacility6: PropTypes.string,
  campusFacility6: PropTypes.string,
  CampusFacility7: PropTypes.string,
  campusFacility7: PropTypes.string,
  CampusFacility1PhotoURL: PropTypes.string,
  campusFacility1PhotoURL: PropTypes.string,
  CampusFacility2PhotoURL: PropTypes.string,
  campusFacility2PhotoURL: PropTypes.string,
  CampusFacility3PhotoURL: PropTypes.string,
  campusFacility3PhotoURL: PropTypes.string,
  CampusFacility4PhotoURL: PropTypes.string,
  campusFacility4PhotoURL: PropTypes.string,
  CampusFacility5PhotoURL: PropTypes.string,
  campusFacility5PhotoURL: PropTypes.string,
  CampusFacility1Paragraph: PropTypes.string,
  campusFacility1Paragraph: PropTypes.string,
  CampusFacility2Paragraph: PropTypes.string,
  campusFacility2Paragraph: PropTypes.string,
  CampusFacility3Paragraph: PropTypes.string,
  campusFacility3Paragraph: PropTypes.string,
  CampusFacility4Paragraph: PropTypes.string,
  campusFacility4Paragraph: PropTypes.string,
  CampusFacility5Paragraph: PropTypes.string,
  campusFacility5Paragraph: PropTypes.string,
  HostelParagraph: PropTypes.string,
  hostelParagraph: PropTypes.string,
  CollegeHostelFacility1: PropTypes.string,
  collegeHostelFacility1: PropTypes.string,
  CollegeHostelFacility2: PropTypes.string,
  collegeHostelFacility2: PropTypes.string,
  CollegeHostelFacility3: PropTypes.string,
  collegeHostelFacility3: PropTypes.string,
  CollegeHostelFacility4: PropTypes.string,
  collegeHostelFacility4: PropTypes.string,
  CollegeHostelFacility5: PropTypes.string,
  collegeHostelFacility5: PropTypes.string,
  CollegeCautionFees: PropTypes.string,
  collegeCautionFees: PropTypes.string,
  totalhostelfee: PropTypes.string,
  totalHostelFee: PropTypes.string,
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

export default Facilities;