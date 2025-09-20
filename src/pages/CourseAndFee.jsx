import React from "react";
import PropTypes from 'prop-types';

const CourseandFee = ({ collegeData }) => {
  const collegeName = collegeData?.CollegeName || collegeData?.name || "College";
  const courses = collegeData?.courses || [];

  return (
    <div className="mt-8">
      {/* Table Section */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
        <div className="bg-gradient-to-r from-[#ab0c2f] to-[#cc0e38] p-4">
          <h2 className="text-xl font-bold text-white">
            {`${collegeName} Fees & Eligibility`}
          </h2>
          <p className="text-gray-100 text-sm mt-1">
            Comprehensive details about courses offered and their fee structure
          </p>
        </div>

        <div className="overflow-x-auto p-4">
          {courses && courses.length > 0 ? (
            <table className="min-w-full table-auto text-left border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-4 py-3 font-semibold text-gray-800">Course</th>
                  <th className="border px-4 py-3 font-semibold text-gray-800">Indian Fees</th>
                  <th className="border px-4 py-3 font-semibold text-gray-800">NRI Fees</th>
                  <th className="border px-4 py-3 font-semibold text-gray-800">Eligibility</th>
                  <th className="border px-4 py-3 font-semibold text-gray-800">Application Deadline</th>
                </tr>
              </thead>
              <tbody>
                {courses
                  .filter((course) => course.name) // Exclude rows without a course name
                  .map((course, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="border px-4 py-3 font-medium text-gray-800">{course.name}</td>
                      <td className="border px-4 py-3 text-gray-700">{course.fee}</td>
                      <td className="border px-4 py-3 text-gray-700">{course.nriFee || "-"}</td>
                      <td className="border px-4 py-3 text-gray-700">{course.eligibility}</td>
                      <td className="border px-4 py-3 text-gray-700">
                        {course.applicationDeadline || "Contact college"}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-2 text-gray-600 font-medium">
                No course fee data is available at this time.
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Please contact the institution directly for more information.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

CourseandFee.propTypes = {
  collegeData: PropTypes.shape({
    CollegeName: PropTypes.string,
    name: PropTypes.string,
    courses: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string,
        fee: PropTypes.string,
        nriFee: PropTypes.string,
        eligibility: PropTypes.string,
        applicationDeadline: PropTypes.string
      })
    )
  })
};

export default CourseandFee;
