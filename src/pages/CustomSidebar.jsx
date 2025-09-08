import React from "react";
import PropTypes from 'prop-types';

const CustomSidebar = (props) => {

  return (
    <div className="bg-white p-6 shadow-md rounded-lg border border-gray-100 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 border-b border-gray-200 pb-2">
        Quick Actions
      </h3>
      {props.applynowlink && (
        <button
          className="bg-teal-600 hover:bg-teal-700 w-full text-white py-2 px-4 rounded-md font-medium transition-colors duration-300 flex items-center justify-center shadow-sm"
          onClick={() => {
            window.open(props.applynowlink, '_blank');
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Apply Now
        </button>
      )}

      {props.brochurelink && (
        <a href={props.brochurelink} target="_blank" rel="noopener noreferrer" className="block mt-4">
          <button className="bg-purple-600 hover:bg-purple-700 w-full text-white py-2 px-4 rounded-md font-medium transition-colors duration-300 flex items-center justify-center shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Brochure
          </button>
        </a>
      )}
      
      {/* Video Advertisements Section */}
      {props.SidebarAdvertiseNameVideos1 && props.SidebarAdvertiseVideosSction1 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-700 mb-3">{props.SidebarAdvertiseNameVideos1}</h4>
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src={props.SidebarAdvertiseVideosSction1} 
              title={props.SidebarAdvertiseNameVideos1}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
      
      {props.SidebarAdvertiseNameVideos2 && props.SidebarAdvertiseVideosSction2 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-700 mb-3">{props.SidebarAdvertiseNameVideos2}</h4>
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src={props.SidebarAdvertiseVideosSction2} 
              title={props.SidebarAdvertiseNameVideos2}
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

CustomSidebar.propTypes = {
  applynowlink: PropTypes.string,
  brochurelink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string
};

export default CustomSidebar;
