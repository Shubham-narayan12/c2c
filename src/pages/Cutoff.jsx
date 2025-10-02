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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-2xl font-bold mb-3 md:mb-0 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
          {collegeData.ManagementCourseName || collegeData.managementHeaderName1 || 'Course Cutoffs'}
        </h2>
        <div className="flex items-center bg-[#ab0c2f]/10 text-[#ab0c2f] rounded-full px-3 py-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium">Updated for {new Date().getFullYear()}</span>
        </div>
      </div>
      
      {isDataAvailable ? (
        <>
          <div className="bg-gradient-to-r from-white to-[#ab0c2f]/5 p-6 rounded-xl shadow-md border border-gray-200 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#ab0c2f]"></div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800 pl-3">
              Filter Options
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quota Filter */}
              <div className="relative">
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
                  </svg>
                  Filter by Quota:
                </label>
                <div className="relative">
                  <select
                    className="block w-full pl-4 pr-10 py-2.5 text-base border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-[#ab0c2f] appearance-none bg-white"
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
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Course Dropdown */}
              <div className="relative">
                <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-[#ab0c2f]" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                  Select Course:
                </label>
                <div className="relative">
                  <select
                    className="block w-full pl-4 pr-10 py-2.5 text-base border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ab0c2f] focus:border-[#ab0c2f] appearance-none bg-white"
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
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Filter chips/tags */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              {selectedQuota && (
                <div className="bg-[#ab0c2f]/10 text-[#ab0c2f] px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  Quota: {selectedQuota}
                  <button 
                    onClick={() => {setSelectedQuota(''); setCurrentPage(1);}}
                    className="ml-1.5 focus:outline-none text-[#ab0c2f] hover:text-[#800920]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              )}
              {localSelectedCourse && (
                <div className="bg-[#ab0c2f]/10 text-[#ab0c2f] px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  Course: {localSelectedCourse}
                  <button 
                    onClick={() => {setLocalSelectedCourse(''); setCurrentPage(1);}}
                    className="ml-1.5 focus:outline-none text-[#ab0c2f] hover:text-[#800920]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              )}
              {(selectedQuota || localSelectedCourse) && (
                <button 
                  onClick={() => {
                    setSelectedQuota('');
                    setLocalSelectedCourse('');
                    setCurrentPage(1);
                  }}
                  className="text-xs text-gray-500 hover:text-gray-700 underline ml-2"
                >
                  Clear all filters
                </button>
              )}
              
              {(selectedQuota || localSelectedCourse) && filteredRows.length > 0 && (
                <div className="ml-auto text-sm text-gray-600">
                  {filteredRows.length} {filteredRows.length === 1 ? 'result' : 'results'} found
                </div>
              )}
            </div>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-200 mb-8">
            <div className="p-4 bg-[#ab0c2f]/5 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-[#ab0c2f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Cutoff Rankings
              </h3>
              <div className="text-sm text-[#ab0c2f]">
                {filteredRows.length} {filteredRows.length === 1 ? 'entry' : 'entries'}
              </div>
            </div>
            
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <th className="px-6 py-3.5 text-left text-xs font-bold text-[#ab0c2f] uppercase tracking-wider">Course Name</th>
                  <th className="px-6 py-3.5 text-left text-xs font-bold text-[#ab0c2f] uppercase tracking-wider">Quota</th>
                  <th className="px-6 py-3.5 text-left text-xs font-bold text-[#ab0c2f] uppercase tracking-wider">Cutoff Rank</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentRows.length > 0 ? (
                  currentRows.map((row, index) => (
                    <tr key={index} 
                      className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} transition-colors duration-150 hover:bg-[#ab0c2f]/5 cursor-default`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">{row.courseName}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 font-medium text-xs inline-block">
                          {row.quotaType}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center">
                          <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-lg bg-[#ab0c2f]/10 text-[#ab0c2f]">
                            {row.closingRank}
                          </span>
                          
                          {/* Visual indicator of rank range */}
                          <div className="ml-3 flex items-center">
                            {parseInt(row.closingRank) < 1000 ? (
                              <span className="text-[#ab0c2f] flex items-center text-xs font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </svg>
                                Top Rank
                              </span>
                            ) : parseInt(row.closingRank) < 10000 ? (
                              <span className="text-[#ab0c2f]/80 flex items-center text-xs font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                Mid Rank
                              </span>
                            ) : (
                              <span className="text-[#ab0c2f]/60 flex items-center text-xs font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-0.5" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                High Rank
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="px-6 py-10 text-center">
                      <div className="flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-gray-600 font-medium mb-1">No cutoff data available</p>
                        <p className="text-gray-400 text-sm">Try changing your filter criteria</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination Controls */}
          {filteredRows.length > itemsPerPage && (
            <div className="bg-white border border-gray-200 rounded-xl px-6 py-4 shadow-sm mt-6">
              <div className="flex flex-col sm:flex-row justify-between items-center">
                <p className="text-sm text-gray-700 mb-4 sm:mb-0">
                  Showing <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
                  <span className="font-medium">
                    {Math.min(currentPage * itemsPerPage, filteredRows.length)}
                  </span>{" "}
                  of <span className="font-medium">{filteredRows.length}</span> results
                </p>
                
                <div className="flex items-center space-x-2">
                  {/* First Page */}
                  <button
                    className={`p-2 rounded-md ${
                      currentPage === 1
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-[#ab0c2f] hover:bg-[#ab0c2f]/5"
                    }`}
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(1)}
                    aria-label="Go to first page"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {/* Previous Button */}
                  <button
                    className={`flex items-center px-3 py-2 rounded-lg ${
                      currentPage === 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-[#ab0c2f]/5 text-[#ab0c2f] hover:bg-[#ab0c2f]/10"
                    }`}
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Prev
                  </button>
                  
                  {/* Page Number Display */}
                  <div className="px-4 py-2 rounded-lg bg-[#ab0c2f]/10 text-[#ab0c2f] font-bold flex items-center">
                    <span>{currentPage}</span>
                    <span className="mx-2 text-[#ab0c2f]/50">/</span>
                    <span>{totalPages}</span>
                  </div>
                  
                  {/* Next Button */}
                  <button
                    className={`flex items-center px-3 py-2 rounded-lg ${
                      currentPage === totalPages
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-[#ab0c2f]/5 text-[#ab0c2f] hover:bg-[#ab0c2f]/10"
                    }`}
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
                    Next
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {/* Last Page */}
                  <button
                    className={`p-2 rounded-md ${
                      currentPage === totalPages
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-[#ab0c2f] hover:bg-[#ab0c2f]/5"
                    }`}
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(totalPages)}
                    aria-label="Go to last page"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4.293 15.707a1 1 0 001.414 0l5-5a1 1 0 000-1.414l-5-5a1 1 0 00-1.414 1.414L8.586 10 4.293 14.293a1 1 0 000 1.414zm6 0a1 1 0 001.414 0l5-5a1 1 0 000-1.414l-5-5a1 1 0 00-1.414 1.414L14.586 10l-4.293 4.293a1 1 0 000 1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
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
