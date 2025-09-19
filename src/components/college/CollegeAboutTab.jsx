import PropTypes from 'prop-types';

const CollegeAboutTab = ({ collegeData }) => {
  if (!collegeData) return null;

  // Extract course count if courses array exists
  const courseCount = collegeData.courses ? collegeData.courses.length : 0;

  return (
    <div className="mt-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Information: {collegeData.CollegeName || collegeData.name}</h2>
      
      {/* Overview Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Overview
        </h3>
        
        <div className="prose prose-teal max-w-none text-gray-600">
          {(collegeData.AboutUs || collegeData.AboutCollege || collegeData.abt_clg || collegeData.CollegeInfoNewThings || collegeData.clg_info) && (
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[600px] p-4 bg-gray-50 rounded-lg">
                {collegeData.AboutUs && <div dangerouslySetInnerHTML={{ __html: collegeData.AboutUs }} />}
                {!collegeData.AboutUs && collegeData.AboutCollege && <p>{collegeData.AboutCollege}</p>}
                {!collegeData.AboutUs && !collegeData.AboutCollege && collegeData.abt_clg && <p>{collegeData.abt_clg}</p>}
                
                {/* Additional sections from API */}
                {(collegeData.AboutCollegeMore || collegeData.abt_clg_more) && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-700 mb-2">More Information</h4>
                    <p>{collegeData.AboutCollegeMore || collegeData.abt_clg_more}</p>
                  </div>
                )}
                
                {(collegeData.CollegeInfoNewThings || collegeData.clg_info) && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Latest Updates</h4>
                    <p>{collegeData.CollegeInfoNewThings || collegeData.clg_info}</p>
                  </div>
                )}
              </div>
            </div>
          )}
          {!collegeData.AboutUs && !collegeData.AboutCollege && !collegeData.abt_clg && !collegeData.CollegeInfoNewThings && !collegeData.clg_info && (
            <p>Information about {collegeData.CollegeName || collegeData.name} will be available soon.</p>
          )}
        </div>
      </div>
      
      {/* Enhanced College Sections Overview */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center border-b pb-2 border-teal-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          College At A Glance
        </h3>
        
        {/* Key Information Cards */}
        <div className="grid grid-cols-1 gap-2 mb-6">
          <div className="flex flex-wrap items-center text-sm text-gray-600 bg-teal-50 p-2 rounded-md">
            {collegeData.EstablishmentYear && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span><strong>Est.</strong> {collegeData.EstablishmentYear}</span>
              </div>
            )}
            
            {collegeData.CollegeType && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span><strong>Type:</strong> {collegeData.CollegeType}</span>
              </div>
            )}
            
            {collegeData.Approvals && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span><strong>Approved By:</strong> {collegeData.Approvals}</span>
              </div>
            )}
            
            {collegeData.Affiliation && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span><strong>Affiliated To:</strong> {collegeData.Affiliation}</span>
              </div>
            )}
            
            {collegeData.Website && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <a href={collegeData.Website} target="_blank" rel="noopener noreferrer" className="text-teal-600 hover:text-teal-800 hover:underline">
                  {collegeData.Website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            
            {collegeData.Email && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${collegeData.Email}`} className="text-teal-600 hover:text-teal-800 hover:underline">
                  {collegeData.Email}
                </a>
              </div>
            )}
            
            {collegeData.collegeRank && (
              <div className="mr-6 my-1 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span><strong>Rank:</strong> {collegeData.collegeRank}</span>
              </div>
            )}
          </div>
        </div>

        {/* Interactive College Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Courses */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'courses' } });
              window.dispatchEvent(event);
            }} 
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-700 to-teal-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  Courses
                </h4>
                <p className="text-sm text-white/90">
                  {courseCount > 0 
                    ? `${courseCount} courses across various disciplines` 
                    : `Undergraduate and postgraduate programs`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">
                  {courseCount > 0 ? `${Math.min(3, courseCount)} popular courses` : 'View all courses'}
                </span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Departments */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'department' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-700 to-blue-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Departments
                </h4>
                <p className="text-sm text-white/90">
                  {collegeData.DepartmentName1 
                    ? `Including ${collegeData.DepartmentName1}` 
                    : `Academic schools and departments`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">Explore departments</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Cutoff */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'cutoff' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-700 to-amber-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Cutoff
                </h4>
                <p className="text-sm text-white/90">
                  {collegeData.CutoffTopic 
                    ? `${collegeData.CutoffTopic} cutoffs and requirements` 
                    : `Admission cutoffs and eligibility criteria`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">View detailed cutoffs</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Rankings */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'ranking' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-700 to-emerald-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Rankings
                </h4>
                <p className="text-sm text-white/90">
                  {collegeData.collegeRank 
                    ? `Ranked ${collegeData.collegeRank} in ${collegeData.rankBasis || 'rankings'}` 
                    : `National and international college rankings`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">Explore ranking details</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Placements */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'placement' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-700 to-indigo-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Placements
                </h4>
                <p className="text-sm text-white/90">
                  {collegeData.PlacementAveragepackage 
                    ? `Average package: ${collegeData.PlacementAveragepackage}` 
                    : `Placement statistics and top recruiters`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">View placement records</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Facilities */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'facilities' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-700 to-purple-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Facilities
                </h4>
                <p className="text-sm text-white/90">
                  {collegeData.CampusFacility1 
                    ? `${collegeData.CampusFacility1}${collegeData.CampusFacility2 ? ', ' + collegeData.CampusFacility2 : ''} and more` 
                    : `Campus amenities and student facilities`}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">View all facilities</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Scholarships */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'scholarship' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-700 to-rose-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                  </svg>
                  Scholarships
                </h4>
                <p className="text-sm text-white/90">
                  Financial aid options and merit scholarships available
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">Explore scholarship options</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* Reviews */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'reviews' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-700 to-cyan-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  Reviews
                </h4>
                <p className="text-sm text-white/90">
                  Student and alumni experiences and ratings
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">Read reviews</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          
          {/* FAQ */}
          <div onClick={() => {
              const event = new CustomEvent('tabChange', { detail: { tab: 'faq' } });
              window.dispatchEvent(event);
            }}
            className="group relative block h-40 overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-700 to-orange-500 opacity-90 group-hover:opacity-95 transition-opacity"></div>
            <div className="relative h-full flex flex-col justify-between p-5 text-white">
              <div>
                <h4 className="text-lg font-bold mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  FAQs
                </h4>
                <p className="text-sm text-white/90">
                  Common questions about admissions and academics
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs opacity-75">Get your questions answered</span>
                <span className="bg-white/25 rounded-full p-1 group-hover:bg-white/40 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campus Section */}
      {collegeData.Campus && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Campus
          </h3>
          
          <div className="prose prose-teal max-w-none text-gray-600">
            <div dangerouslySetInnerHTML={{ __html: collegeData.Campus }} />
          </div>
        </div>
      )}

      {/* Admission Process Section */}
      {collegeData.AdmissionProcess && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Admission Process
          </h3>
          
          <div className="prose prose-teal max-w-none text-gray-600">
            <div dangerouslySetInnerHTML={{ __html: collegeData.AdmissionProcess }} />
          </div>
        </div>
      )}
    </div>
  );
};

CollegeAboutTab.propTypes = {
  collegeData: PropTypes.shape({
    // Support both mapped and direct API property names
    CollegeName: PropTypes.string,
    name: PropTypes.string,
    AboutUs: PropTypes.string,
    AboutCollege: PropTypes.string,
    abt_clg: PropTypes.string,
    EstablishmentYear: PropTypes.string,
    CollegeType: PropTypes.string,
    Approvals: PropTypes.string,
    Affiliation: PropTypes.string,
    Website: PropTypes.string,
    Email: PropTypes.string,
    Campus: PropTypes.string,
    AdmissionProcess: PropTypes.string,
    
    // API-specific fields
    CollegeInfoNewThings: PropTypes.string,
    clg_info: PropTypes.string,
    AboutCollegeMore: PropTypes.string, 
    abt_clg_more: PropTypes.string,
    
    // Course-related
    courses: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string,
      fee: PropTypes.string,
      eligibility: PropTypes.string
    })),
    
    // Department-related
    DepartmentName1: PropTypes.string,
    
    // Cutoff-related
    CutoffTopic: PropTypes.string,
    
    // Ranking-related
    collegeRank: PropTypes.string,
    rankBasis: PropTypes.string,
    
    // Placement-related
    PlacementAveragepackage: PropTypes.string,
    
    // Facilities-related
    CampusFacility1: PropTypes.string,
    CampusFacility2: PropTypes.string
  })
};

export default CollegeAboutTab;