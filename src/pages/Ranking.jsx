import React from 'react';
import CustomSidebar from './CustomSidebar';
import PropTypes from 'prop-types';

const Ranking = (props) => {
  const hasWeekRanking = props.RankingWeekStream1 && props.RankingWeekStream2;
  const hasNIRFRanking = props.RankingNIRFStream1 && props.RankingNIRFStream2;

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 mb-6">
        <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
            {props.CollegeName} Ranking {props.RankingYear || '2025'}
          </h2>
          <p className="text-gray-100 text-sm mt-1">
            {props.RankingInfo || 'National and International Rankings'}
          </p>
        </div>
        
        <div className="p-6">
          <p className="text-gray-700 leading-relaxed">
            {props.RankingDescriptionHeader || 
              `${props.CollegeName} has been consistently ranked among the top institutions in various national and international rankings.`}
          </p>
        </div>
      </div>

      {/* Main container to hold the content and sidebar */}
      <div className="container mx-auto flex flex-col md:flex-row">
        {/* Main Ranking Table Section */}
        <div className="w-full md:w-3/4 pr-0 md:pr-4">
          {/* First Ranking Section */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 mb-6">
            <div className="bg-gray-100 p-4 border-b border-gray-200">
              <h3 className="text-lg md:text-xl font-bold text-gray-800">
                {props.RankingWeekRankingName || 'Weekly Rankings'}
              </h3>
            </div>
            
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                {props.RankingWeekDescription1 || 
                  'These rankings show how the institution compares to others on a yearly basis.'}
              </p>
              
              {hasWeekRanking ? (
                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full table-auto text-left border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-3 font-semibold text-gray-800">Stream</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2024 Ranking</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2023 Ranking</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2022 Ranking</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.RankingWeekStream1}</td>
                        <td className="border px-4 py-3 text-gray-700">
                          <span className="bg-[#ab0c2f] text-white py-1 px-2 rounded-md font-medium">{props.Ranking1Week2024}</span>
                        </td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking1Week2023}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking1Week2022}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.RankingWeekStream2}</td>
                        <td className="border px-4 py-3 text-gray-700">
                          <span className="bg-[#ab0c2f] text-white py-1 px-2 rounded-md font-medium">{props.Ranking2Week2024}</span>
                        </td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking2Week2023}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking2Week2022}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="mt-2 text-gray-600 font-medium">
                    No weekly ranking data available.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* NIRF Ranking Section */}
          <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 mb-6">
            <div className="bg-gray-100 p-4 border-b border-gray-200">
              <h3 className="text-lg md:text-xl font-bold text-gray-800">
                {props.RankingNIRFRankingName || 'NIRF Rankings'}
              </h3>
            </div>
            
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                {props.RankingDescription2 || 
                  'National Institutional Ranking Framework (NIRF) rankings are a key measure of institutional quality in India.'}
              </p>
              
              {hasNIRFRanking ? (
                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full table-auto text-left border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border px-4 py-3 font-semibold text-gray-800">Stream</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2024 Ranking</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2023 Ranking</th>
                        <th className="border px-4 py-3 font-semibold text-gray-800">2022 Ranking</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.RankingNIRFStream1}</td>
                        <td className="border px-4 py-3 text-gray-700">
                          <span className="bg-[#ab0c2f] text-white py-1 px-2 rounded-md font-medium">{props.Ranking1NIRF2024}</span>
                        </td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking1NIRF2023}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking1NIRF2022}</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.RankingNIRFStream2}</td>
                        <td className="border px-4 py-3 text-gray-700">
                          <span className="bg-[#ab0c2f] text-white py-1 px-2 rounded-md font-medium">{props.Ranking2NIRF2024}</span>
                        </td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking2NIRF2023}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.Ranking2NIRF2022}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="mt-2 text-gray-600 font-medium">
                    No NIRF ranking data available.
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
  );
};

export default Ranking;
