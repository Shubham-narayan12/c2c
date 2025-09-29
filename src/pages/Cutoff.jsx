import React, { useState } from "react";
import PropTypes from 'prop-types';
import Sidebar from "./Sidebar";

const Cutoff = (props) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedQuota, setSelectedQuota] = useState("");
  const [localSelectedCourse, setLocalSelectedCourse] = useState(""); // For internal state
  const itemsPerPage = 5;

  // Extract data from props or collegeData prop
  const collegeData = props.collegeData || props;
  // Use the selected category from parent if available, otherwise use local state
  const selectedCategory = props.selectedCategory || localSelectedCourse;
  
  // Get courses based on the selected category if applicable
  const getCoursesByCategory = () => {
    const allCourses = collegeData?.courses || [];
    
    if (!selectedCategory || !collegeData.courseCategories) {
      return allCourses;
    }
    
    // If your data structure has a way to associate courses with categories,
    // filter by that. This is a placeholder implementation.
    return allCourses.filter(course => 
      course.category === selectedCategory || !course.category
    );
  };
  
  const courses = getCoursesByCategory();
  const isDataAvailable = courses && courses.length > 0;

  const allQuotas =
    courses.flatMap((course) =>
      (course.quotas || []).map((quota) => quota.quotaType)
    );
  const uniqueQuotas = Array.from(new Set(allQuotas)).sort();

  const allCourses = courses.map((course) => course.name) || []; // List of all course names
  const uniqueCourses = Array.from(new Set(allCourses)).sort(); // Unique course names

  const rows =
    courses.flatMap((course) =>
      (course.quotas || []).map((quota) => ({
        courseName: course.name,
        quotaType: quota.quotaType,
        closingRank: quota.closingRank,
      }))
    );

  // Filter based on selected quota and course
  const filteredRows = rows.filter((row) => {
    const isQuotaMatch = selectedQuota ? row.quotaType === selectedQuota : true;
    const isCategoryMatch = true; // The category filtering is already done in getCoursesByCategory()

    // Ensure that rows with missing or empty course names are excluded
    const isValidCourseName = row.courseName && row.courseName.trim() !== "";

    return isQuotaMatch && isCategoryMatch && isValidCourseName;
  });

  const totalPages = Math.ceil(filteredRows.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentRows = filteredRows.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleQuotaChange = (event) => {
    setSelectedQuota(event.target.value);
    setCurrentPage(1);
  };

  // Note: We're still using localSelectedCourse for internal state,
  // but it now represents a selected course within the already filtered by-category data
  const handleCourseChange = (event) => {
    setLocalSelectedCourse(event.target.value);
    setCurrentPage(1);
  };

  const managementTable = (
    <div className="overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
        {collegeData.ManagementCourseName || collegeData.managementHeaderName1 || 'Course Cutoffs'}
      </h2>
      {isDataAvailable ? (
        <>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
              Filter Options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quota Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter by Quota:
                </label>
                <select
                  className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-[#ab0c2f]"
                  value={selectedQuota}
                  onChange={handleQuotaChange}
                >
                  <option value="">All Quotas</option>
                  {uniqueQuotas.map((quota, index) => (
                    <option key={index} value={quota}>
                      {quota}
                    </option>
                  ))}
                </select>
              </div>

              {/* Course Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Course:
                </label>
                <select
                  className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-[#ab0c2f]"
                  value={localSelectedCourse}
                  onChange={handleCourseChange}
                >
                  <option value="">All Courses</option>
                  {uniqueCourses.map((course, index) => (
                    <option key={index} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-100 mb-8">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Course Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Quota</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Cutoff Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentRows.length > 0 ? (
                  currentRows.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white hover:bg-gray-100' : 'bg-gray-50 hover:bg-gray-100'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{row.courseName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.quotaType}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-[#ab0c2f]/10 text-[#ab0c2f]">
                          {row.closingRank}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                      No cutoff data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {filteredRows.length > itemsPerPage && (
            <div className="flex justify-center items-center mt-6 space-x-4">
              {/* Previous Button */}
              <button
                className={`px-4 py-2 rounded-md shadow-sm ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-[#ab0c2f] hover:bg-[#8a0a24] text-white"
                }`}
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <span className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </span>
              </button>
              {/* Current Page Display */}
              <span className="px-4 py-2 rounded-md bg-gray-100 text-sm font-medium">
                Page {currentPage} of {totalPages}
              </span>
              {/* Next Button */}
              <button
                className={`px-4 py-2 rounded-md shadow-sm ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-[#ab0c2f] hover:bg-[#8a0a24] text-white"
                }`}
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <span className="flex items-center">
                  Next
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6 text-center">
          <div className="p-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 mb-2">No cutoff data available for this college.</p>
            <p className="text-sm text-gray-500">Please check back later for updated information.</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6 flex flex-col lg:flex-row">
      <div className="lg:w-3/4 w-full lg:pr-6">
        {collegeData.CutoffParagraph1 && (
          <div className="mb-6">
            <p className="text-2xl font-bold text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
              {collegeData.CutoffParagraph1}
            </p>
          </div>
        )}

        {/* Table of Contents */}
        {(collegeData.CutoffTopic || collegeData.CutoffAboutInfo) && (
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
              {collegeData.CutoffTopic || "Entrance Exam Cutoff"}
            </h2>
            <p className="text-gray-700 leading-relaxed">{collegeData.CutoffAboutInfo}</p>
          </div>
        )}
        {managementTable}
      </div>

      {/* Sidebar */}
      <Sidebar
        applynowlink={collegeData.applynowlink || collegeData.brochurelink}
        brochurelink={collegeData.brochurelink}
        SidebarAdvertiseNameVideos1={collegeData.SidebarAdvertiseNameVideos1}
        SidebarAdvertiseVideosSction1={collegeData.SidebarAdvertiseVideosSction1}
        SidebarAdvertiseVideosSction2={collegeData.SidebarAdvertiseVideosSction2}
        SidebarAdvertiseNameVideos2={collegeData.SidebarAdvertiseNameVideos2}
      />
    </div>
  );
};

Cutoff.propTypes = {
  collegeData: PropTypes.object,
  selectedCategory: PropTypes.string,
  courses: PropTypes.array,
  CutoffParagraph1: PropTypes.string,
  CutoffTopic: PropTypes.string,
  CutoffAboutInfo: PropTypes.string,
  ManagementCourseName: PropTypes.string,
  managementHeaderName1: PropTypes.string,
  managementheadernameCutoff1: PropTypes.string,
  applynowlink: PropTypes.string,
  brochurelink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
};

export default Cutoff;
