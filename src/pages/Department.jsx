import React from "react";
import Sidebar from "./Sidebar";

const Department = (props) => {
  return (
    <div className="flex flex-col lg:flex-row p-4 space-y-8 lg:space-y-0 lg:space-x-4">
      {/* Department Content Section */}
      <div className="lg:w-2/3 space-y-8">
        {/* Department Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
            {props.CollegeName} Departments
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
                {props.DepartmentName1}, {props.CollegeName}
              </h3>
              <div className="flex items-center mb-2 text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{props.DepartmentName1Location}</span>
              </div>
              <div className="mb-3 p-3 bg-white rounded-md border border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-1">Courses Offered:</h4>
                <p className="text-gray-600">{props.CoursesinDepartment1}</p>
              </div>
              <div className="inline-block bg-[#ab0c2f] text-white py-1 px-4 rounded-full text-sm font-semibold">
                {props.DepartmentFees1}
              </div>
            </div>
          </div>
        </div>

        {/* Q&A Section */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b-2 border-[#ab0c2f] pb-2 inline-block">
            FAQs about {props.CollegeName} Departments
          </h3>

          {/* Check if table1 data is available */}
          {props.table1Data ? (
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
                  {props.table1Data.map((item, index) => (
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
          {props.table2Data && (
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
                    {props.table2Data.map((item, index) => (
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
              props.Question1,
              props.Question2,
              props.Question3,
              props.Question4,
            ].map(
              (question, index) =>
                question && (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <h4 className="font-semibold text-gray-800">{question}</h4>
                    </div>
                    <div className="px-4 py-3">
                      <p className="text-gray-700">{props[`Answer${index + 1}`]}</p>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Section */}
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

export default Department;

