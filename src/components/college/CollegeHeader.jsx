import PropTypes from 'prop-types';

const CollegeHeader = ({ collegeData }) => {
  if (!collegeData) return null;

  return (
    <div className="mt-4 bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-xl shadow-md border border-gray-200">
      <div className="flex flex-col md:flex-row items-start md:items-center">
        <div className="relative mb-4 md:mb-0">
          <img
            src={collegeData.LogoLink || collegeData.logo_link}
            alt={collegeData.CollegeName || collegeData.name}
            className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-contain bg-white border border-gray-200 p-2 shadow-sm"
          />
          <div className="absolute -bottom-2 -right-2 bg-teal-600 text-white py-1 px-3 rounded-full text-sm font-bold shadow-md flex items-center">
            <span className="mr-1">#</span>{collegeData.collegeRank || collegeData.college_rank || 1}
          </div>
        </div>
        
        <div className="md:ml-6 flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 mb-1 bg-clip-text text-transparent bg-gradient-to-r from-gray-700 to-gray-900">
                {collegeData.CollegeName || collegeData.name}
              </h1>
              <p className="text-gray-600 flex items-center mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-medium">{collegeData.CollegeLocation || collegeData.location}</span>
              </p>
            </div>
            
            <div className="flex space-x-3 mt-4 md:mt-0">
              {(collegeData.applynowlink || collegeData.brochurelink) && (
                <a 
                  href={collegeData.applynowlink || collegeData.brochurelink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Apply Now
                </a>
              )}
              {collegeData.brochurelink && (
                <a 
                  href={collegeData.brochurelink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Brochure
                </a>
              )}
            </div>
          </div>
          
          <div className="mt-3">
            <div className="inline-flex items-center bg-white px-3 py-1 rounded-full text-sm font-medium border border-gray-200 shadow-sm">
              <span className="text-gray-600 mr-1">Rank Basis:</span>
              <span className="text-teal-700">{collegeData.rankBasis || collegeData.rank_basis || "NIRF"}</span>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">CutOff</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Courses</span>
              <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium">Fees</span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Ranking</span>
              <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-medium">Placement</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

CollegeHeader.propTypes = {
  collegeData: PropTypes.shape({
    // Support both mapped and direct API property names
    LogoLink: PropTypes.string,
    logo_link: PropTypes.string,
    CollegeName: PropTypes.string,
    name: PropTypes.string,
    CollegeLocation: PropTypes.string,
    location: PropTypes.string,
    collegeRank: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    college_rank: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    rankBasis: PropTypes.string,
    rank_basis: PropTypes.string,
    applynowlink: PropTypes.string,
    brochurelink: PropTypes.string
  })
};

export default CollegeHeader;