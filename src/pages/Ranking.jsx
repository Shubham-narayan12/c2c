import React from 'react';
import CustomSidebar from './CustomSidebar';
import PropTypes from 'prop-types';

const Ranking = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;
  const hasWeekRanking = collegeData.RankingWeekStream1 && collegeData.RankingWeekStream2;
  const hasNIRFRanking = collegeData.RankingNIRFStream1 && collegeData.RankingNIRFStream2;

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-white shadow-xl rounded-xl overflow-hidden border border-gray-200 mb-6">
        <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-6 relative">
          <div className="absolute top-0 right-0 mt-4 mr-4">
            <span className="bg-white text-[#ab0c2f] text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full shadow-md">
              Updated {new Date().getFullYear()}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
            {collegeData.CollegeName || collegeData.name} Rankings
          </h2>
          <p className="text-gray-100 text-sm mt-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {collegeData.RankingInfo || collegeData.rankingInfo || 'National and International Rankings'}
          </p>
        </div>
        
        <div className="p-6 bg-gradient-to-b from-gray-50 to-white">
          <div className="flex items-center mb-4">
            <div className="h-10 w-1 bg-[#ab0c2f] rounded-full mr-3"></div>
            <p className="text-gray-700 leading-relaxed italic">
              {collegeData.RankingDescriptionHeader || collegeData.rankingDescriptionHeader || 
                `${collegeData.CollegeName || collegeData.name} has been consistently ranked among the top institutions in various national and international rankings.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            <span className="bg-[#ab0c2f]/5 text-[#ab0c2f] text-xs px-3 py-1 rounded-full border border-[#ab0c2f]/20 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Performance Trends
            </span>
            <span className="bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full border border-green-100 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Verified Data
            </span>
            <span className="bg-purple-50 text-purple-700 text-xs px-3 py-1 rounded-full border border-purple-100 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Multiple Rankings
            </span>
          </div>
        </div>
      </div>

      {/* Main container to hold the content and sidebar */}
      <div className="container mx-auto flex flex-col md:flex-row">
        {/* Main Ranking Table Section */}
        <div className="w-full md:w-3/4 pr-0 md:pr-4">
          {/* First Ranking Section */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 mb-6">
            <div className="bg-gradient-to-r from-[#ab0c2f] to-[#8a0a24] p-5 relative">
              <h3 className="text-lg md:text-xl font-bold text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                {collegeData.RankingWeekRankingName || collegeData.rankingWeekRankingName || 'Weekly Rankings'}
              </h3>
              <div className="absolute top-0 right-0 h-full flex items-center mr-5">
                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-[#800920] rounded">
                  Top 100
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start space-x-2 mb-4">
                <div className="text-[#ab0c2f] mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700">
                  {collegeData.RankingWeekDescription1 || collegeData.rankingWeekDescription1 || 
                    'These rankings show how the institution compares to others on a yearly basis.'}
                </p>
              </div>
              
              {hasWeekRanking ? (
                <div className="overflow-x-auto mt-6">
                  <table className="min-w-full table-auto text-left rounded-lg overflow-hidden shadow-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800">
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">
                          Stream
                        </th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">
                          <div className="flex items-center">
                            <span className="text-[#ab0c2f] font-bold">2024</span>
                            <span className="ml-2 px-2 py-0.5 bg-[#ab0c2f]/10 text-[#ab0c2f] text-xs rounded">Current</span>
                          </div>
                        </th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">2023</th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">2022</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {/* Show first row only if RankingWeekStream1 exists */}
                      {(collegeData.RankingWeekStream1 || collegeData.rankingWeekStream1) && (
                        <tr className="bg-white hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-[#ab0c2f] rounded-full mr-2"></span>
                              {collegeData.RankingWeekStream1 || collegeData.rankingWeekStream1}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1Week2024 || collegeData.ranking1Week2024 ? (
                              <div className="flex items-center">
                                {/* Check if ranking contains complex text like "#7 out of 125 in India" */}
                                {(collegeData.Ranking1Week2024 || collegeData.ranking1Week2024).toString().length > 3 ? (
                                  <div className="bg-[#ab0c2f] text-white font-bold shadow-sm py-1.5 px-3 rounded-lg text-sm max-w-[200px]">
                                    {collegeData.Ranking1Week2024 || collegeData.ranking1Week2024}
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center justify-center min-w-[40px] h-10 rounded-full bg-[#ab0c2f] text-white font-bold shadow-sm px-2">
                                    {collegeData.Ranking1Week2024 || collegeData.ranking1Week2024}
                                  </span>
                                )}
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1Week2023 || collegeData.ranking1Week2023 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking1Week2023 || collegeData.ranking1Week2023}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1Week2022 || collegeData.ranking1Week2022 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking1Week2022 || collegeData.ranking1Week2022}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                        </tr>
                      )}
                      
                      {/* Show second row only if RankingWeekStream2 exists */}
                      {(collegeData.RankingWeekStream2 || collegeData.rankingWeekStream2) && (
                        <tr className="bg-white hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                              {collegeData.RankingWeekStream2 || collegeData.rankingWeekStream2}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2Week2024 || collegeData.ranking2Week2024 ? (
                              <div className="flex items-center">
                                {/* Check if ranking contains complex text like "#7 out of 125 in India" */}
                                {(collegeData.Ranking2Week2024 || collegeData.ranking2Week2024).toString().length > 3 ? (
                                  <div className="bg-[#ab0c2f] text-white font-bold shadow-sm py-1.5 px-3 rounded-lg text-sm max-w-[200px]">
                                    {collegeData.Ranking2Week2024 || collegeData.ranking2Week2024}
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center justify-center min-w-[40px] h-10 rounded-full bg-[#ab0c2f] text-white font-bold shadow-sm px-2">
                                    {collegeData.Ranking2Week2024 || collegeData.ranking2Week2024}
                                  </span>
                                )}
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2Week2023 || collegeData.ranking2Week2023 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking2Week2023 || collegeData.ranking2Week2023}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2Week2022 || collegeData.ranking2Week2022 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking2Week2022 || collegeData.ranking2Week2022}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                        </tr>
                      )}
                      
                      {/* Show empty state if no rows are shown */}
                      {!(collegeData.RankingWeekStream1 || collegeData.rankingWeekStream1) && 
                       !(collegeData.RankingWeekStream2 || collegeData.rankingWeekStream2) && (
                        <tr>
                          <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                            No ranking data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10 mt-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-gray-600 font-medium mb-1">
                    No weekly ranking data available.
                  </p>
                  <p className="text-gray-500 text-sm">
                    This information may be updated in the future.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* NIRF Ranking Section */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 mb-6">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-5 relative">
              <h3 className="text-lg md:text-xl font-bold text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {collegeData.RankingNIRFRankingName || collegeData.rankingNIRFRankingName || 'NIRF Rankings'}
              </h3>
              <div className="absolute top-0 right-0 h-full flex items-center mr-5">
                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-green-100 bg-green-800 rounded">
                  Official
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-r">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-green-800">
                      {collegeData.RankingDescription2 || collegeData.rankingDescription2 || 
                        'National Institutional Ranking Framework (NIRF) rankings are a key measure of institutional quality in India.'}
                    </p>
                  </div>
                </div>
              </div>
              
              {hasNIRFRanking ? (
                <div className="overflow-x-auto mt-6">
                  <table className="min-w-full table-auto text-left rounded-lg overflow-hidden shadow-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800">
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">
                          Stream
                        </th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">
                          <div className="flex items-center">
                            <span className="text-green-700 font-bold">2024</span>
                            <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded">Current</span>
                          </div>
                        </th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">2023</th>
                        <th className="px-6 py-4 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-300">2022</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {/* Show first row only if RankingNIRFStream1 exists */}
                      {(collegeData.RankingNIRFStream1 || collegeData.rankingNIRFStream1) && (
                        <tr className="bg-white hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                              {collegeData.RankingNIRFStream1 || collegeData.rankingNIRFStream1}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024 ? (
                              <div className="relative">
                                <div className="flex items-center">
                                  {/* Check if ranking contains complex text like "#7 out of 125 in India" */}
                                  {(collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024).toString().length > 3 ? (
                                    <div className="bg-[#ab0c2f] text-white font-bold shadow-sm py-1.5 px-3 rounded-lg text-sm max-w-[200px]">
                                      {collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024}
                                    </div>
                                  ) : (
                                    <span className="inline-flex items-center justify-center min-w-[40px] h-10 rounded-full bg-[#ab0c2f] text-white font-bold shadow-sm px-2">
                                      {collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024}
                                    </span>
                                  )}
                                  
                                  {/* Check if it's a single number and ≤ 10 */}
                                  {!isNaN(parseInt(collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024)) && 
                                    parseInt(collegeData.Ranking1NIRF2024 || collegeData.ranking1NIRF2024) <= 10 && (
                                    <div className="ml-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                      </svg>
                                      Top 10
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1NIRF2023 || collegeData.ranking1NIRF2023 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking1NIRF2023 || collegeData.ranking1NIRF2023}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking1NIRF2022 || collegeData.ranking1NIRF2022 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking1NIRF2022 || collegeData.ranking1NIRF2022}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                        </tr>
                      )}
                      
                      {/* Show second row only if RankingNIRFStream2 exists */}
                      {(collegeData.RankingNIRFStream2 || collegeData.rankingNIRFStream2) && (
                        <tr className="bg-white hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                              {collegeData.RankingNIRFStream2 || collegeData.rankingNIRFStream2}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024 ? (
                              <div className="relative">
                                <div className="flex items-center">
                                  {/* Check if ranking contains complex text like "#7 out of 125 in India" */}
                                  {(collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024).toString().length > 3 ? (
                                    <div className="bg-[#ab0c2f] text-white font-bold shadow-sm py-1.5 px-3 rounded-lg text-sm max-w-[200px]">
                                      {collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024}
                                    </div>
                                  ) : (
                                    <span className="inline-flex items-center justify-center min-w-[40px] h-10 rounded-full bg-[#ab0c2f] text-white font-bold shadow-sm px-2">
                                      {collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024}
                                    </span>
                                  )}
                                  
                                  {/* Check if it's a single number and ≤ 10 */}
                                  {!isNaN(parseInt(collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024)) && 
                                    parseInt(collegeData.Ranking2NIRF2024 || collegeData.ranking2NIRF2024) <= 10 && (
                                    <div className="ml-2 bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                      </svg>
                                      Top 10
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2NIRF2023 || collegeData.ranking2NIRF2023 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking2NIRF2023 || collegeData.ranking2NIRF2023}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {collegeData.Ranking2NIRF2022 || collegeData.ranking2NIRF2022 ? (
                              <div className="text-gray-600 font-medium bg-gray-100 rounded-lg px-3 py-1 inline-block">
                                {collegeData.Ranking2NIRF2022 || collegeData.ranking2NIRF2022}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                        </tr>
                      )}
                      
                      {/* Show empty state if no rows are shown */}
                      {!(collegeData.RankingNIRFStream1 || collegeData.rankingNIRFStream1) && 
                       !(collegeData.RankingNIRFStream2 || collegeData.rankingNIRFStream2) && (
                        <tr>
                          <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                            No ranking data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  
                  <div className="mt-4 flex justify-end">
                    <a 
                      href="https://www.nirfindia.org" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm text-green-700 hover:text-green-900"
                    >
                      <span>View official NIRF rankings</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 mt-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-gray-600 font-medium mb-1">
                    No NIRF ranking data available.
                  </p>
                  <p className="text-gray-500 text-sm">
                    This information may be updated in the future.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-1/4">
          <div className="w-full">
            <CustomSidebar 
              applynowlink={collegeData.applynowlink || collegeData.brochurelink}
              brochurelink={collegeData.brochurelink}
              SidebarAdvertiseNameVideos1={collegeData.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={collegeData.SidebarAdvertiseVideosSction1}
              SidebarAdvertiseVideosSction2={collegeData.SidebarAdvertiseVideosSction2}
              SidebarAdvertiseNameVideos2={collegeData.SidebarAdvertiseNameVideos2}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

Ranking.propTypes = {
  collegeData: PropTypes.object,
  selectedCategory: PropTypes.string,
  CollegeName: PropTypes.string,
  RankingYear: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  RankingInfo: PropTypes.string,
  RankingDescriptionHeader: PropTypes.string,
  RankingWeekRankingName: PropTypes.string,
  RankingWeekDescription1: PropTypes.string,
  RankingDescription2: PropTypes.string,
  RankingWeekStream1: PropTypes.string,
  Ranking1Week2024: PropTypes.string,
  Ranking1Week2023: PropTypes.string,
  Ranking1Week2022: PropTypes.string,
  RankingWeekStream2: PropTypes.string,
  Ranking2Week2024: PropTypes.string,
  Ranking2Week2023: PropTypes.string,
  Ranking2Week2022: PropTypes.string,
  RankingNIRFRankingName: PropTypes.string,
  RankingNIRFStream1: PropTypes.string,
  Ranking1NIRF2024: PropTypes.string,
  Ranking1NIRF2023: PropTypes.string,
  Ranking1NIRF2022: PropTypes.string,
  RankingNIRFStream2: PropTypes.string,
  Ranking2NIRF2024: PropTypes.string,
  Ranking2NIRF2023: PropTypes.string,
  Ranking2NIRF2022: PropTypes.string,
  applynowlink: PropTypes.string,
  brochurelink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
};

export default Ranking;
