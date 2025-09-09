import React, { useState } from 'react';
import Sidebar from './Sidebar'; // Adjust the path as necessary

const Facilities = (props) => {
  const [showMoreLikes, setShowMoreLikes] = useState(false);
  const [showMoreDislikes, setShowMoreDislikes] = useState(false);

  const additionalLikes = [
    "Improved flexibility for learning at my own pace",
    "Access to a wider variety of online resources",
  ];

  const additionalDislikes = [
    "Lack of immediate feedback from instructors",
    "Difficulty in building in-person relationships",
  ];

  return (
    <div className="flex flex-col lg:flex-row p-4 lg:p-8">
      {/* Main Facilities Section */}
      <div className="w-full lg:w-2/3 pr-0 lg:pr-4 mb-6 lg:mb-0">
        {/* Title Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block mb-6">
            {props.CollegeName} Campus
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {props.CollegeFacilitiesInfo}
          </p>
        </div>

        {/* Campus Highlights Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            Campus Highlights
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {props.collegeHighlights}
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {props.CampusFacility1 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility1}</span>
              </li>
            )}
            {props.CampusFacility2 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility2}</span>
              </li>
            )}
            {props.CampusFacility3 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility3}</span>
              </li>
            )}
            {props.CampusFacility4 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility4}</span>
              </li>
            )}
            {props.CampusFacility5 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility5}</span>
              </li>
            )}
            {props.CampusFacility6 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility6}</span>
              </li>
            )}
            {props.CampusFacility7 && (
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f] mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{props.CampusFacility7}</span>
              </li>
            )}
          </ul>
        </div>

        {/* Image Sections */}
        {props.CampusFacility1 && props.CampusFacility1PhotoURL && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={props.CampusFacility1PhotoURL}
                alt={props.CampusFacility1}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {props.CampusFacility1}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {props.CampusFacility1Paragraph}
              </p>
            </div>
          </div>
        )}

        {props.CampusFacility2 && props.CampusFacility2PhotoURL && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={props.CampusFacility2PhotoURL}
                alt={props.CampusFacility2}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {props.CampusFacility2}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {props.CampusFacility2Paragraph}
              </p>
            </div>
          </div>
        )}

        {props.CampusFacility3 && props.CampusFacility3PhotoURL && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={props.CampusFacility3PhotoURL}
                alt={props.CampusFacility3}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {props.CampusFacility3}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {props.CampusFacility3Paragraph}
              </p>
            </div>
          </div>
        )}
        {props.CampusFacility4 && props.CampusFacility4PhotoURL && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={props.CampusFacility4PhotoURL}
                alt={props.CampusFacility4}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {props.CampusFacility4}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {props.CampusFacility4Paragraph}
              </p>
            </div>
          </div>
        )}

        {props.CampusFacility5 && props.CampusFacility5PhotoURL && (
          <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="relative">
              <img
                src={props.CampusFacility5PhotoURL}
                alt={props.CampusFacility5}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <h3 className="absolute bottom-0 left-0 w-full text-white text-xl font-bold p-4">
                {props.CampusFacility5}
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700 leading-relaxed">
                {props.CampusFacility5Paragraph || props.CampusFacility6Paragraph}
              </p>
            </div>
          </div>
        )}

        {/* Hostel Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            {props.CollegeName} Hostel Facilities
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            {props.HostelParagraph}
          </p>
          
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Available Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {props.CollegeHostelFacility1 && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{props.CollegeHostelFacility1}</span>
                </div>
              )}
              {props.CollegeHostelFacility2 && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{props.CollegeHostelFacility2}</span>
                </div>
              )}
              {props.CollegeHostelFacility3 && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{props.CollegeHostelFacility3}</span>
                </div>
              )}
              {props.CollegeHostelFacility4 && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{props.CollegeHostelFacility4}</span>
                </div>
              )}
              {props.CollegeHostelFacility5 && (
                <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{props.CollegeHostelFacility5}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Hostel Fee Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
            {props.CollegeName} Hostel Fee Structure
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
                    {props.CollegeName}
                  </span>
                  . Candidates can refer to the details provided here.
                </p>
              </div>
            </div>
            
            <div className="w-full md:w-2/3">
              {/* Conditional Rendering for Hostel Fee Table */}
              {props.CollegeCautionFees || props.totalhostelfee ? (
                <div className="overflow-hidden bg-white rounded-lg shadow-sm border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Component</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {props.CollegeCautionFees && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">Caution Deposit</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                              {props.CollegeCautionFees}
                            </span>
                          </td>
                        </tr>
                      )}
                      {props.totalhostelfee && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">Total Hostel Fee</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              {props.totalhostelfee}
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
};

export default Facilities;
