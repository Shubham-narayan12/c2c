import PropTypes from 'prop-types';

/**
 * CourseDetails component
 * 
 * This component displays detailed information about a specific course
 * including fee structure, eligibility, quotas, and other details.
 * 
 * @param {Object} course - Course object with detailed information
 */
const CourseDetails = ({ course }) => {
  if (!course) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Course Header with Level Badge */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{course.name}</h2>
            {course.subCategory && (
              <span className="text-gray-600 text-sm">{course.subCategory}</span>
            )}
          </div>
          {course.level && (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              course.level === 'undergraduate' ? 'bg-blue-100 text-blue-800' : 
              course.level === 'postgraduate' ? 'bg-green-100 text-green-800' : 
              course.level === 'doctorate' ? 'bg-purple-100 text-purple-800' :
              course.level === 'certificate' ? 'bg-yellow-100 text-yellow-800' :
              course.level === 'diploma' ? 'bg-orange-100 text-orange-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
            </span>
          )}
        </div>
        
        {course.specialization && (
          <div className="mt-1 text-teal-700 font-medium">
            Specialization: {course.specialization}
          </div>
        )}
        
        {course.description && (
          <div className="mt-4 text-gray-700">
            {course.description}
          </div>
        )}
      </div>
      
      {/* Course Quick Info */}
      <div className="bg-gray-50 p-4 grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-gray-200">
        <div>
          <div className="text-sm font-medium text-gray-500">Duration</div>
          <div className="text-base font-semibold text-gray-900">{course.duration || 'Not specified'}</div>
        </div>
        <div>
          <div className="text-sm font-medium text-gray-500">Fee</div>
          <div className="text-base font-semibold text-gray-900">{course.fee || 'Not specified'}</div>
        </div>
        <div>
          <div className="text-sm font-medium text-gray-500">Application Deadline</div>
          <div className="text-base font-semibold text-red-600">{course.applicationDeadline || 'Not specified'}</div>
        </div>
      </div>
      
      {/* Eligibility Criteria */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Eligibility Criteria</h3>
        <p className="text-gray-700">{course.eligibility || 'No eligibility criteria specified.'}</p>
      </div>
      
      {/* Fee Structure */}
      {course.feeStructure && Object.values(course.feeStructure).some(value => value) && (
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Fee Structure</h3>
          <div className="bg-white rounded-md overflow-hidden border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <tbody className="divide-y divide-gray-200">
                {course.feeStructure.firstYear && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">First Year</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.firstYear}</td>
                  </tr>
                )}
                {course.feeStructure.secondYear && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Second Year</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.secondYear}</td>
                  </tr>
                )}
                {course.feeStructure.thirdYear && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Third Year</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.thirdYear}</td>
                  </tr>
                )}
                {course.feeStructure.fourthYear && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Fourth Year</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.fourthYear}</td>
                  </tr>
                )}
                {course.feeStructure.totalFee && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Total Fee</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 font-medium">{course.feeStructure.totalFee}</td>
                  </tr>
                )}
                {course.feeStructure.hostelFee && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Hostel Fee</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.hostelFee}</td>
                  </tr>
                )}
                {course.feeStructure.messFee && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Mess Fee</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.messFee}</td>
                  </tr>
                )}
                {course.feeStructure.otherCharges && (
                  <tr>
                    <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">Other Charges</td>
                    <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-700">{course.feeStructure.otherCharges}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Quotas and Seats */}
      {course.quotas && course.quotas.length > 0 && (
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Quotas and Seats</h3>
          <div className="bg-white rounded-md overflow-hidden border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quota Type</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Closing Rank</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {course.quotas.map((quota, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{quota.quotaType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{quota.closingRank}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{quota.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Entrance Exams */}
      {course.entranceExams && course.entranceExams.length > 0 && (
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Entrance Exams</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.entranceExams.map((exam, index) => (
              <div key={index} className="border border-gray-200 rounded-md p-4">
                <h4 className="font-medium text-gray-800">{exam.name}</h4>
                {exam.minScore && (
                  <div className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">Minimum Score:</span> {exam.minScore}
                  </div>
                )}
                {exam.requiredSections && exam.requiredSections.length > 0 && (
                  <div className="text-sm text-gray-600 mt-1">
                    <span className="font-medium">Required Sections:</span>{" "}
                    {exam.requiredSections.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Career Prospects */}
      {course.careers && course.careers.length > 0 && (
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Career Prospects</h3>
          <div className="flex flex-wrap gap-2">
            {course.careers.map((career, index) => (
              <span key={index} className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm">
                {career}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {/* Course Specific Placements */}
      {course.courseSpecificPlacements && (
        course.courseSpecificPlacements.averagePackage || 
        course.courseSpecificPlacements.highestPackage ||
        course.courseSpecificPlacements.placementPercentage
      ) && (
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Placement Statistics {course.courseSpecificPlacements.year && `(${course.courseSpecificPlacements.year})`}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {course.courseSpecificPlacements.averagePackage && (
              <div className="bg-blue-50 rounded-md p-4">
                <div className="text-sm font-medium text-blue-800">Average Package</div>
                <div className="text-xl font-bold text-blue-900 mt-1">{course.courseSpecificPlacements.averagePackage}</div>
              </div>
            )}
            {course.courseSpecificPlacements.highestPackage && (
              <div className="bg-green-50 rounded-md p-4">
                <div className="text-sm font-medium text-green-800">Highest Package</div>
                <div className="text-xl font-bold text-green-900 mt-1">{course.courseSpecificPlacements.highestPackage}</div>
              </div>
            )}
            {course.courseSpecificPlacements.placementPercentage && (
              <div className="bg-purple-50 rounded-md p-4">
                <div className="text-sm font-medium text-purple-800">Placement Percentage</div>
                <div className="text-xl font-bold text-purple-900 mt-1">{course.courseSpecificPlacements.placementPercentage}</div>
              </div>
            )}
          </div>
          
          {/* Top Recruiters */}
          {course.courseSpecificPlacements.topRecruiters && course.courseSpecificPlacements.topRecruiters.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium text-gray-800 mb-2">Top Recruiters</h4>
              <div className="flex flex-wrap gap-2">
                {course.courseSpecificPlacements.topRecruiters.map((recruiter, index) => (
                  <span key={index} className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
                    {recruiter}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Alumni */}
      {course.alumni && course.alumni.length > 0 && (
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Notable Alumni</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {course.alumni.map((alumnus, index) => (
              <div key={index} className="border border-gray-200 rounded-md p-4">
                <div className="font-medium text-gray-900">{alumnus.name}</div>
                <div className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">Batch:</span> {alumnus.batch}
                </div>
                {alumnus.currentPosition && alumnus.company && (
                  <div className="text-sm text-gray-600 mt-1">
                    {alumnus.currentPosition} at {alumnus.company}
                  </div>
                )}
                {alumnus.achievement && (
                  <div className="text-sm text-teal-600 mt-1">{alumnus.achievement}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

CourseDetails.propTypes = {
  course: PropTypes.object
};

export default CourseDetails;