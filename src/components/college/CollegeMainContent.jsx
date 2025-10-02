import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CollegeHeader from './CollegeHeader';
import CollegeTabs from './CollegeTabs';
import CollegeAboutTab from './CollegeAboutTab';
import DiagnosticsPanel from './DiagnosticsPanel';
import CollegeDataContext from './CollegeDataContext';
import NotFound from '../../pages/NotFound';
import MetaHeader from '../../pages/MetaHeader';
import Department from '../../pages/Department';
import Facilities from '../../pages/Facilities';
import CourseAndFee from '../../pages/CourseAndFee';
import Scholarship from '../../pages/Scholarship';
import Review from '../../pages/Review';

// Main college content component
const CollegeMainContent = () => {
  const { collegeData, isLoading, error } = useContext(CollegeDataContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('about');
  const [showDebug, setShowDebug] = useState(false);

  // Debug key handler - Press Ctrl+Shift+D to toggle debug panel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        setShowDebug(prev => !prev);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle tab change from URL hash
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['about', 'courses', 'cutoff', 'ranking', 'placement', 'facilities', 'scholarship', 'reviews', 'faq', 'department', 'seat-intake'].includes(hash)) {
      setActiveTab(hash);
    }
  }, []);

  // Update URL hash when tab changes
  useEffect(() => {
    window.location.hash = activeTab;
  }, [activeTab]);
  
  // Handle custom tab change events from components
  useEffect(() => {
    const handleTabChange = (event) => {
      if (event.detail && event.detail.tab) {
        setActiveTab(event.detail.tab);
      }
    };
    
    window.addEventListener('tabChange', handleTabChange);
    return () => window.removeEventListener('tabChange', handleTabChange);
  }, []);

  // Show loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Error loading college data: {error}
              </p>
            </div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-md font-medium text-sm"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // If college not found
  if (!collegeData) {
    return <NotFound />;
  }

  // Set meta tags for SEO
  const metaTitle = `${collegeData.CollegeName} - Courses, Fees, Cutoff, Ranking`;
  const metaDescription = collegeData.AboutCollege ? 
    collegeData.AboutCollege.replace(/<[^>]*>?/gm, '').slice(0, 160) + '...' : 
    `Information about ${collegeData.CollegeName} including courses offered, fee structure, cutoff, ranking, placements, and more.`;

  // Render appropriate tab content based on activeTab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return <CollegeAboutTab collegeData={collegeData} />;
      case 'courses':
        return <CourseAndFee collegeData={collegeData} />;
      case 'department':
        return <Department collegeData={collegeData} />;
      case 'facilities':
        return <Facilities collegeData={collegeData} />;
      case 'scholarship':
        return <Scholarship collegeData={collegeData} />;
      case 'reviews':
        return <Review collegeData={collegeData} />;
      // Other tab cases will be added as we create those components
      default:
        return <CollegeAboutTab collegeData={collegeData} />;
    }
  };

  return (
    <>
      <MetaHeader title={metaTitle} description={metaDescription} />
      <div className="container mx-auto px-4 py-6">
        <CollegeHeader collegeData={collegeData} />
        <CollegeTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        {renderTabContent()}
        <DiagnosticsPanel enabled={showDebug} />
      </div>
    </>
  );
};

export default CollegeMainContent;