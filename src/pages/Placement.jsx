import React from "react";
import PropTypes from 'prop-types';
import Sidebar from "./Sidebar"; // Ensure this import path is correct

const Placement = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;
  
  // Check if any placement data is available
  const hasPlacementData =
    (collegeData.CollegeName || collegeData.name) &&
    (collegeData.Placementyear || collegeData.placementyear) &&
    (collegeData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1 ||
      collegeData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2 ||
      collegeData.Placementhighestpackagelist ||
      collegeData.PlacementAveragepackage ||
      collegeData.PlacementTopRecruiters ||
      collegeData.PlacementCompanyName1 ||
      collegeData.PlacementCompanyName2 ||
      collegeData.PlacementCompanyName3 ||
      collegeData.PlacementCompanyName4 ||
      collegeData.PlacementCompanyName5 ||
      collegeData.PlacementCompanyName6);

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
              {collegeData.CollegeName || collegeData.name} Placement {collegeData.Placementyear || collegeData.placementyear}
            </h1>
            <p className="text-gray-100 text-sm mt-1">
              Highest Package, Average Package, and Top Recruiters
            </p>
          </div>
          
          <div className="p-6">
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                {collegeData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1 || 
                 collegeData.placementDescriptionaboutHighestPackageAveragePackageTopRecruiters1}
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                {collegeData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2 || 
                 collegeData.placementDescriptionaboutHighestPackageAveragePackageTopRecruiters2}
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Highest Package</h3>
                <p className="text-gray-700">{collegeData.Placementhighestpackagelist || collegeData.placementhighestpackagelist}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Average Package</h3>
                <p className="text-gray-700">{collegeData.PlacementAveragepackage || collegeData.placementAveragepackage}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-[#ab0c2f] mb-2">Top Recruiters</h3>
                <p className="text-gray-700">{collegeData.PlacementTopRecruiters || collegeData.placementTopRecruiters}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Placement Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
          <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
            <h2 className="text-xl font-bold text-white">
              {collegeData.CollegeName || collegeData.name} Placement {collegeData.Placementyear || collegeData.placementyear} Recruiters
            </h2>
            <p className="text-gray-100 text-sm mt-1">
              Detailed breakdown of companies, packages, and roles
            </p>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              {(collegeData.PlacementCompanyName1 || collegeData.placementCompanyName1) ||
              (collegeData.PlacementCompanyName2 || collegeData.placementCompanyName2) ||
              (collegeData.PlacementCompanyName3 || collegeData.placementCompanyName3) ||
              (collegeData.PlacementCompanyName4 || collegeData.placementCompanyName4) ||
              (collegeData.PlacementCompanyName5 || collegeData.placementCompanyName5) ||
              (collegeData.PlacementCompanyName6 || collegeData.placementCompanyName6) ? (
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
                    {(collegeData.PlacementCompanyName1 || collegeData.placementCompanyName1) && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName1 || collegeData.placementCompanyName1}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage1 || collegeData.placementHighestPackage1}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector1 || collegeData.placementSector1}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation1 || collegeData.placementDesignation1}</td>
                      </tr>
                    )}
                    {(collegeData.PlacementCompanyName2 || collegeData.placementCompanyName2) && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName2 || collegeData.placementCompanyName2}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage2 || collegeData.placementHighestPackage2}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector2 || collegeData.placementSector2}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation2 || collegeData.placementDesignation2}</td>
                      </tr>
                    )}
                    {(collegeData.PlacementCompanyName3 || collegeData.placementCompanyName3) && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName3 || collegeData.placementCompanyName3}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage3 || collegeData.placementHighestPackage3}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector3 || collegeData.placementSector3}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation3 || collegeData.placementDesignation3}</td>
                      </tr>
                    )}
                    {(collegeData.PlacementCompanyName4 || collegeData.placementCompanyName4) && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName4 || collegeData.placementCompanyName4}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage4 || collegeData.placementHighestPackage4}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector4 || collegeData.placementSector4}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation4 || collegeData.placementDesignation4}</td>
                      </tr>
                    )}
                    {(collegeData.PlacementCompanyName5 || collegeData.placementCompanyName5) && (
                      <tr className="bg-white">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName5 || collegeData.placementCompanyName5}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage5 || collegeData.placementHighestPackage5}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector5 || collegeData.placementSector5}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation5 || collegeData.placementDesignation5}</td>
                      </tr>
                    )}
                    {(collegeData.PlacementCompanyName6 || collegeData.placementCompanyName6) && (
                      <tr className="bg-gray-50">
                        <td className="border px-4 py-3 font-medium text-gray-800">{collegeData.PlacementCompanyName6 || collegeData.placementCompanyName6}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementHighestPackage6 || collegeData.placementHighestPackage6}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementSector6 || collegeData.placementSector6}</td>
                        <td className="border px-4 py-3 text-gray-700">{collegeData.PlacementDesignation6 || collegeData.placementDesignation6}</td>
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
        applynowlink={collegeData.applynowlink || collegeData.applyNowLink}
        brochurelink={collegeData.brochurelink || collegeData.brochureLink}
        SidebarAdvertiseNameVideos1={collegeData.SidebarAdvertiseNameVideos1 || collegeData.sidebarAdvertiseNameVideos1}
        SidebarAdvertiseVideosSction1={collegeData.SidebarAdvertiseVideosSction1 || collegeData.sidebarAdvertiseVideosSction1}
        SidebarAdvertiseVideosSction2={collegeData.SidebarAdvertiseNameVideos2 || collegeData.sidebarAdvertiseNameVideos2}
        SidebarAdvertiseNameVideos2={collegeData.SidebarAdvertiseVideosSction2 || collegeData.sidebarAdvertiseVideosSction2}
      />
    </div>
  );
};

// PropTypes validation for the component
Placement.propTypes = {
  // College data can be passed directly or via collegeData prop
  collegeData: PropTypes.object,
  selectedCategory: PropTypes.string,
  
  // Direct props (PascalCase format)
  CollegeName: PropTypes.string,
  Placementyear: PropTypes.string,
  PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1: PropTypes.string,
  PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2: PropTypes.string,
  Placementhighestpackagelist: PropTypes.string,
  PlacementAveragepackage: PropTypes.string,
  PlacementTopRecruiters: PropTypes.string,
  PlacementCompanyName1: PropTypes.string,
  PlacementCompanyName2: PropTypes.string,
  PlacementCompanyName3: PropTypes.string,
  PlacementCompanyName4: PropTypes.string,
  PlacementCompanyName5: PropTypes.string,
  PlacementCompanyName6: PropTypes.string,
  PlacementHighestPackage1: PropTypes.string,
  PlacementHighestPackage2: PropTypes.string,
  PlacementHighestPackage3: PropTypes.string,
  PlacementHighestPackage4: PropTypes.string,
  PlacementHighestPackage5: PropTypes.string,
  PlacementHighestPackage6: PropTypes.string,
  PlacementSector1: PropTypes.string,
  PlacementSector2: PropTypes.string,
  PlacementSector3: PropTypes.string,
  PlacementSector4: PropTypes.string,
  PlacementSector5: PropTypes.string,
  PlacementSector6: PropTypes.string,
  PlacementDesignation1: PropTypes.string,
  PlacementDesignation2: PropTypes.string,
  PlacementDesignation3: PropTypes.string,
  PlacementDesignation4: PropTypes.string,
  PlacementDesignation5: PropTypes.string,
  PlacementDesignation6: PropTypes.string,
  
  // Sidebar props
  applynowlink: PropTypes.string,
  brochurelink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string
};

export default Placement;
