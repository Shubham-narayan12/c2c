import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import CollegeDataProvider from "../components/college/CollegeDataProvider";
import useCollegeData from "../components/college/useCollegeData";
import CollegeHeader from "../components/college/CollegeHeader";
import CollegeTabs from "../components/college/CollegeTabs";
import CollegeAboutTab from "../components/college/CollegeAboutTab";
import CourseSelector from "../components/college/CourseSelector";
import Review from "./Review";
import CourseandFee from "./CourseAndFee";
import Placement from "./Placement";
import Department from "./Department";
import Ranking from "./Ranking";
import { Helmet } from "react-helmet";
import Scholarship from "./Scholarship";
import Facilities from "./Facilities";
import Cutoff from "./Cutoff";
import FAQ from "./FAQ";
import SeatIntakeTable from "./SeatIntake";
import { extractCourseCategories, filterCoursesByCategory } from "../utils/courseCategoryHelper";

const ClickColleges = () => {
  // Extract only the slug parameter which is used for API calls
  const { collegeName: slug } = useParams();
  
  return (
    <CollegeDataProvider slug={slug}>
      <CollegeContent />
    </CollegeDataProvider>
  );
};

const CollegeContent = () => {
  const { collegeData, isLoading, error } = useCollegeData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('info');
  const [selectedCategory, setSelectedCategory] = React.useState('');
  
  // Log college data for debugging
  React.useEffect(() => {
    if (collegeData) {
      console.log("College data in CollegeContent:", collegeData);
    }
  }, [collegeData]);
  
  // Handle tab change from URL hash - now listens for hash changes
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['info', 'courses', 'cutoff', 'ranking', 'placement', 'facilities', 'scholarship', 'reviews', 'faq', 'department', 'seat-intake'].includes(hash)) {
        console.log("Setting active tab from hash:", hash);
        setActiveTab(hash);
      }
    };
    
    // Initialize on mount
    handleHashChange();
    
    // Listen for hash changes (mobile navigation can change the hash)
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash when tab changes
  React.useEffect(() => {
    if (window.location.hash.replace('#', '') !== activeTab) {
      console.log("Updating hash to match active tab:", activeTab);
      window.location.hash = activeTab;
    }
  }, [activeTab]);
  
  // Handle custom tab change events from components
  React.useEffect(() => {
    const handleTabChange = (event) => {
      if (event.detail && event.detail.tab) {
        setActiveTab(event.detail.tab);
        // Scroll to the top of the tab content area
        setTimeout(() => {
          const scrollTarget = document.getElementById('tab-content-scroll-target');
          if (scrollTarget) {
            // Scroll to the target element
            scrollTarget.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100); // Small delay to ensure the DOM has updated
      }
    };
    
    window.addEventListener('tabChange', handleTabChange);
    return () => window.removeEventListener('tabChange', handleTabChange);
  }, []);
  
  // Listen for category changes from CourseAndFee component to keep in sync
  React.useEffect(() => {
    const handleCoursesCategoryChange = (event) => {
      if (event.detail !== undefined) {
        // Handle both empty string (All Categories) and specific categories
        console.log(`Syncing category from courses tab: ${event.detail.category === "" ? "All Categories" : event.detail.category}`);
        setSelectedCategory(event.detail.category);
      }
    };
    
    document.addEventListener('coursesCategoryChange', handleCoursesCategoryChange);
    return () => document.removeEventListener('coursesCategoryChange', handleCoursesCategoryChange);
  }, []);
  
  // Handle course category selection change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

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
                Error loading college data. Please try again later.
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

  if (!collegeData) {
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
                College not found. Please try another college.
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
  
  // Set meta title and description for SEO
  const collegeName = collegeData?.CollegeName || collegeData?.name || "College";
  const metaTitle = `${collegeName} - Courses, Fees, Cutoff, Ranking`;
  const metaDescription = `Information about ${collegeName} including courses offered, fee structure, cutoff, ranking, placements, and more.`;

  // Render appropriate tab content based on activeTab
  const renderTabContent = () => {
    // Category selection is only needed for certain tabs
    // Excluding 'courses' tab since it has its own course selector
    const needsCategorySelection = ['cutoff', 'ranking', 'placement', 'seat-intake'].includes(activeTab);
    
    // Extract unique course categories from collegeData
    const getCourseCategories = () => {
      return extractCourseCategories(collegeData);
    };
    
    const courseCategories = getCourseCategories();
    
    // Filter college data by selected category if needed
    const getFilteredData = () => {
      if (!collegeData.courses) {
        return collegeData;
      }
      
      // Handle empty string as "All Categories" - no filtering
      if (selectedCategory === "") {
        return {
          ...collegeData,
          selectedCategory: selectedCategory
        };
      }
      
      // If no category selected or empty string, return all courses
      if (!selectedCategory) {
        return collegeData;
      }
      
      // Create a filtered version of the college data with filtered courses
      const filteredCourses = filterCoursesByCategory(collegeData.courses, selectedCategory);
      
      const filteredData = {
        ...collegeData,
        courses: filteredCourses,
        selectedCategory: selectedCategory
      };
      
      return filteredData;
    };
    
    const filteredData = getFilteredData();
    
    // Determine which component to render
    const renderComponent = () => {
      switch (activeTab) {
        case 'info':
          return <CollegeAboutTab collegeData={collegeData} />;
        case 'courses':
          // For courses tab, we pass all courses data but keep the selected category for synchronization
          // This ensures all categories are always available in the dropdown
          return <CourseandFee collegeData={{
            ...collegeData,
            allCourses: collegeData.courses, // Store the complete courses list
            courses: selectedCategory ? filterCoursesByCategory(collegeData.courses, selectedCategory) : collegeData.courses,
            selectedCategory: selectedCategory
          }} selectedCategory={selectedCategory} />;
        case 'cutoff':
          return <Cutoff collegeData={filteredData} selectedCategory={selectedCategory} />;
        case 'ranking':
          return <Ranking collegeData={filteredData} selectedCategory={selectedCategory} />;
        case 'placement':
          return <Placement collegeData={filteredData} selectedCategory={selectedCategory} />;
        case 'facilities':
          return <Facilities collegeData={collegeData} />;
        case 'scholarship':
          return <Scholarship collegeData={collegeData} />;
        case 'reviews':
          return <Review collegeData={collegeData} />;
        case 'faq':
          return <FAQ collegeData={collegeData} />;
        case 'department':
          return <Department collegeData={collegeData} />;
        case 'seat-intake':
          return <SeatIntakeTable collegeData={filteredData} selectedCategory={selectedCategory} />;
        default:
          return <CollegeAboutTab collegeData={collegeData} />;
      }
    };
    
    return (
      <>
        {/* Show category selector only for tabs that need it and if there are multiple categories */}
        {needsCategorySelection && courseCategories && courseCategories.length > 1 && (
          <CourseSelector 
            courseCategories={courseCategories} 
            selectedCategory={selectedCategory} 
            onCategoryChange={handleCategoryChange} 
          />
        )}
        {renderComponent()}
      </>
    );
  };

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={collegeData.LogoLink || "https://connect2college.com/logo.png"} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={collegeData.LogoLink || "http://localhost:5000/logo.png"} />
      </Helmet>

      <div className="container mx-auto px-4 py-6">
        <CollegeHeader collegeData={collegeData} />
        <CollegeTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <div id="tab-content-scroll-target"></div>
        {renderTabContent()}
      </div>
    </>
  );
};

export default ClickColleges;
