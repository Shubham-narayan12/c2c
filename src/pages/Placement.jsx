import React from "react";
import Sidebar from "./sidebar"; // Ensure this import path is correct

const Placement = (props) => {
  // Check if any placement data is available
  const hasPlacementData =
    props.CollegeName &&
    props.Placementyear &&
    (props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1 ||
      props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2 ||
      props.Placementhighestpackagelist ||
      props.PlacementAveragepackage ||
      props.PlacementTopRecruiters ||
      props.PlacementCompanyName1 ||
      props.PlacementCompanyName2 ||
      props.PlacementCompanyName3 ||
      props.PlacementCompanyName4 ||
      props.PlacementCompanyName5 ||
      props.PlacementCompanyName6);

  // If no data, return null to avoid rendering
  if (!hasPlacementData) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <h4 className="text-xl font-semibold mt-4 text-gray-700">No Placement Data Available</h4>
        <p className="mt-2 text-gray-500">This college has not provided placement statistics at this time. Please contact the admissions office for more information.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 flex flex-col lg:flex-row">
      {/* Main Content */}
      <div className="lg:w-3/4 w-full lg:pr-6 placement-content mb-6 lg:mb-0">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 mb-6">
          <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
            <h1 className="text-xl md:text-2xl font-bold text-white">
              {props.CollegeName} Placement {props.Placementyear}
            </h1>
            <p className="text-gray-100 text-sm mt-1">
              Highest Package, Average Package, and Top Recruiters
            </p>
          </div>
          
          <div className="p-6">
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                {props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1}
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                {props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2}
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Highest Package</h3>
                <p className="text-gray-700">{props.Placementhighestpackagelist}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Average Package</h3>
                <p className="text-gray-700">{props.PlacementAveragepackage}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Top Recruiters</h3>
                <p className="text-gray-700">{props.PlacementTopRecruiters}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Placement Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
          <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
            <h2 className="text-xl font-bold text-white">
              {props.CollegeName} Placement {props.Placementyear} Recruiters
            </h2>
            <p className="text-gray-100 text-sm mt-1">
              Detailed breakdown of companies, packages, and roles
            </p>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              {props.PlacementCompanyName1 ||
              props.PlacementCompanyName2 ||
              props.PlacementCompanyName3 ||
              props.PlacementCompanyName4 ||
              props.PlacementCompanyName5 ||
              props.PlacementCompanyName6 ? (
                <table className="min-w-full table-auto text-left border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border px-4 py-3 font-semibold text-gray-800">Company</th>
                      <th className="border px-4 py-3 font-semibold text-gray-800">Package</th>
                      <th className="border px-4 py-3 font-semibold text-gray-800">Sector</th>
                      <th className="border px-4 py-3 font-semibold text-gray-800">Designation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.PlacementCompanyName1 && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName1}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage1}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector1}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation1}</td>
                      </tr>
                    )}
                    {props.PlacementCompanyName2 && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName2}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage2}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector2}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation2}</td>
                      </tr>
                    )}
                    {props.PlacementCompanyName3 && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName3}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage3}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector3}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation3}</td>
                      </tr>
                    )}
                    {props.PlacementCompanyName4 && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName4}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage4}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector4}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation4}</td>
                      </tr>
                    )}
                    {props.PlacementCompanyName5 && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName5}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage5}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector5}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation5}</td>
                      </tr>
                    )}
                    {props.PlacementCompanyName6 && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{props.PlacementCompanyName6}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementHighestPackage6}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementSector6}</td>
                        <td className="border px-4 py-3 text-gray-700">{props.PlacementDesignation6}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="mt-2 text-gray-600 font-medium">
                    No detailed placement data available.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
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

export default Placement;
