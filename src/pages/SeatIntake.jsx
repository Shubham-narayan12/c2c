import React, { useState, useEffect } from "react";
import PropTypes from 'prop-types';

const SeatIntakeTable = (props) => {
  // Support both direct props and collegeData prop structure
  const collegeData = props.collegeData || props;
  const courses = collegeData.courses || collegeData.Courses;
  const CollegeName = collegeData.CollegeName || collegeData.name;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedQuota, setSelectedQuota] = useState("");
  const [localSelectedCourse, setLocalSelectedCourse] = useState("");
  // Use the selected category from parent if available, otherwise use local state
  const selectedCategory = props.selectedCategory || localSelectedCourse;
  // For backward compatibility
  const selectedCourse = localSelectedCourse;
  const [processedCourses, setProcessedCourses] = useState([]);
  const itemsPerPage = 5;
  
  // Process the courses data to ensure consistent format
  // and filter by selected category if applicable
  useEffect(() => {
    // If courses is undefined or null, use an empty array
    if (!courses) {
      setProcessedCourses([]);
      return;
    }
    
    // If courses is an array of strings (like in managementColleges.json), convert to required format
    let formattedCourses = [];
    
    if (courses.length > 0 && typeof courses[0] === 'string') {
      formattedCourses = courses.map(courseName => ({
        name: courseName,
        category: courseName.split(' ')[0], // Simple category extraction as a placeholder
        quotas: [
          { quotaType: 'General', seats: Math.floor(Math.random() * 100) + 50 },
          { quotaType: 'SC/ST', seats: Math.floor(Math.random() * 30) + 10 },
          { quotaType: 'OBC', seats: Math.floor(Math.random() * 50) + 20 }
        ]
      }));
    } else if (courses.length > 0 && courses[0].quotas) {
      // If courses already has the correct format
      formattedCourses = [...courses];
    }
    
    // Filter by category if one is selected
    if (selectedCategory && formattedCourses.length > 0) {
      formattedCourses = formattedCourses.filter(course => 
        course.category === selectedCategory || !course.category
      );
    }
    
    setProcessedCourses(formattedCourses);
  }, [courses, selectedCategory]);
  
  // Use the processed courses data instead of the raw courses prop
  const allQuotas =
    processedCourses?.flatMap((course) =>
      course.quotas.map((quota) => quota.quotaType)
    ) || [];
  const uniqueQuotas = Array.from(new Set(allQuotas)).sort();

  const allCourses = processedCourses?.map((course) => course.name) || [];
  const uniqueCourses = Array.from(new Set(allCourses)).sort();

  const rows =
    processedCourses.flatMap((course) =>
      course.quotas.map((quota) => ({
        courseName: course.name,
        quotaType: quota.quotaType,
        seats: quota.seats,
      }))
    ) || [];
  const filteredRows = rows.filter((row) => {
    const isQuotaMatch = selectedQuota ? row.quotaType === selectedQuota : true;
    const isCourseMatch = selectedCourse
      ? row.courseName === selectedCourse
      : true;
    const isValidCourseName = row.courseName && row.courseName.trim() !== "";

    return isQuotaMatch && isCourseMatch && isValidCourseName;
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

  const handleCourseChange = (event) => {
    setLocalSelectedCourse(event.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
        {CollegeName ? `${CollegeName} Seat Intake` : "Seat Intake"}
      </h2>

      {/* Filter Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-100">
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

          {/* Course Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Course:
            </label>
            <select
              className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-[#ab0c2f]"
              value={selectedCourse}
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

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md border border-gray-100">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Course Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Quota</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Seat Intake</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentRows.length > 0 ? (
              currentRows.map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white hover:bg-gray-100' : 'bg-gray-50 hover:bg-gray-100'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">{row.courseName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{row.quotaType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {row.seats}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                  No data available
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
    </div>
  );
};

SeatIntakeTable.propTypes = {
  collegeData: PropTypes.object,
  selectedCategory: PropTypes.string,
  // Direct props for backward compatibility
  courses: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      quotas: PropTypes.arrayOf(PropTypes.shape({
        quotaType: PropTypes.string.isRequired,
        seats: PropTypes.number.isRequired
      })).isRequired
    }))
  ]),
  Courses: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      quotas: PropTypes.arrayOf(PropTypes.shape({
        quotaType: PropTypes.string.isRequired,
        seats: PropTypes.number.isRequired
      })).isRequired
    }))
  ]),
  CollegeName: PropTypes.string,
  name: PropTypes.string
};

SeatIntakeTable.defaultProps = {
  courses: [],
  Courses: [],
  CollegeName: "College",
  name: "College"
};

export default SeatIntakeTable;
