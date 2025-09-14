import PropTypes from "prop-types";
import CustomSidebar from "./CustomSidebar";

const Department = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;
  return (
    <div className="flex flex-col lg:flex-row p-4 space-y-8 lg:space-y-0 lg:space-x-4">
      {/* Department Content Section */}
      <div className="lg:w-2/3 space-y-8">
        {/* Department Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
            {collegeData.CollegeName || collegeData.name} Departments
          </h2>
          <div className="flex flex-col lg:flex-row items-start space-y-4 lg:space-y-0 lg:space-x-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="relative lg:w-48 w-full aspect-video overflow-hidden rounded-lg shadow-md">
              <img
                src="https://th.bing.com/th/id/OIP.8BN2nqytLEh4-arek0TRDwHaEK?w=283&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7"
                alt="Department Image"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {collegeData.DepartmentName1 || collegeData.departmentName1}, {collegeData.CollegeName || collegeData.name}
              </h3>
              <div className="flex items-center mb-2 text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{collegeData.DepartmentName1Location || collegeData.departmentName1Location}</span>
              </div>
              <div className="mb-3 p-3 bg-white rounded-md border border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-1">Courses Offered:</h4>
                <p className="text-gray-600">{collegeData.CoursesinDepartment1 || collegeData.coursesInDepartment1}</p>
              </div>
              <div className="inline-block bg-[#ab0c2f] text-white py-1 px-4 rounded-full text-sm font-semibold">
                {collegeData.DepartmentFees1 || collegeData.departmentFees1}
              </div>
            </div>
          </div>
        </div>

        {/* Q&A Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
            FAQs about {collegeData.CollegeName || collegeData.name} Departments
          </h3>

          {/* Check if table1 data is available */}
          {(collegeData.table1Data || collegeData.tableOneData) ? (
            <div className="overflow-hidden bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              {/* Table 1 - If data exists */}
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Question</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Answer</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {/* Render table rows based on the provided data */}
                  {(collegeData.table1Data || collegeData.tableOneData).map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-normal text-sm font-medium text-[#ab0c2f]">{item.question}</td>
                      <td className="px-6 py-4 whitespace-normal text-sm text-gray-700">{item.answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600">
              {/* Currently, there is no FAQ available. */}
            </p>
          )}

          {/* Check if table2 data is available */}
          {(collegeData.table2Data || collegeData.tableTwoData) && (
            <div className="mb-6">
              {/* Table 2 - Always shown if data exists */}
              <h4 className="text-lg font-semibold mb-4 text-gray-800 border-l-4 border-[#ab0c2f] pl-3">
                Additional Information
              </h4>
              <div className="overflow-hidden bg-white rounded-lg shadow-sm border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Detail</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {(collegeData.table2Data || collegeData.tableTwoData).map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-normal text-sm font-medium text-gray-800">{item.detail}</td>
                        <td className="px-6 py-4 whitespace-normal text-sm text-gray-700">{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Individual questions in accordion style */}
          <div className="space-y-4">
            {[
              collegeData.Question1 || collegeData.question1,
              collegeData.Question2 || collegeData.question2,
              collegeData.Question3 || collegeData.question3,
              collegeData.Question4 || collegeData.question4,
            ].map(
              (question, index) =>
                question && (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h4 className="font-semibold text-gray-800">{question}</h4>
                    </div>
                    <div className="px-4 py-3">
                      <p className="text-gray-700">
                        {collegeData[`Answer${index + 1}`] || collegeData[`answer${index + 1}`]}
                      </p>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Section */}
      <div className="lg:w-1/3 w-full">
        <CustomSidebar
          applynowlink={collegeData.applynowlink || collegeData.applyNowLink}
          brochurelink={collegeData.brochurelink || collegeData.brochureLink}
          SidebarAdvertiseNameVideos1={collegeData.SidebarAdvertiseNameVideos1 || collegeData.sidebarAdvertiseNameVideos1}
          SidebarAdvertiseVideosSction1={collegeData.SidebarAdvertiseVideosSction1 || collegeData.sidebarAdvertiseVideosSction1}
          SidebarAdvertiseNameVideos2={collegeData.SidebarAdvertiseNameVideos2 || collegeData.sidebarAdvertiseNameVideos2}
          SidebarAdvertiseVideosSction2={collegeData.SidebarAdvertiseVideosSction2 || collegeData.sidebarAdvertiseVideosSction2}ertiseVideosSction2={collegeData.SidebarAdvertiseVideosSction2 || collegeData.sidebarAdvertiseVideosSction2}
        />
      </div>
    </div>
  );
};

// PropTypes validation
Department.propTypes = {
  collegeData: PropTypes.object,
  // Direct props for backward compatibility
  CollegeName: PropTypes.string,
  name: PropTypes.string,
  DepartmentName1: PropTypes.string,
  departmentName1: PropTypes.string,
  DepartmentName1Location: PropTypes.string,
  departmentName1Location: PropTypes.string,
  CoursesinDepartment1: PropTypes.string,
  coursesInDepartment1: PropTypes.string,
  DepartmentFees1: PropTypes.string,
  departmentFees1: PropTypes.string,
  table1Data: PropTypes.array,
  tableOneData: PropTypes.array,
  table2Data: PropTypes.array,
  tableTwoData: PropTypes.array,
  Question1: PropTypes.string,
  question1: PropTypes.string,
  Question2: PropTypes.string,
  question2: PropTypes.string,
  Question3: PropTypes.string,
  question3: PropTypes.string,
  Question4: PropTypes.string,
  question4: PropTypes.string,
  Answer1: PropTypes.string,
  answer1: PropTypes.string,
  Answer2: PropTypes.string,
  answer2: PropTypes.string,
  Answer3: PropTypes.string,
  answer3: PropTypes.string,
  Answer4: PropTypes.string,
  answer4: PropTypes.string,
  applynowlink: PropTypes.string,
  applyNowLink: PropTypes.string,
  brochurelink: PropTypes.string,
  brochureLink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  sidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  sidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
  sidebarAdvertiseNameVideos2: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  sidebarAdvertiseVideosSction2: PropTypes.string
};

export default Department;

