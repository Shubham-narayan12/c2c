import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import './TabsNavigation.css';

/**
 * MobileTabsNavigation component
 * 
 * A horizontally scrollable tabs navigation for mobile view with active tab indicator
 * and scrolling buttons. Includes a swipeable interaction and dropdown menu fallback.
 * 
 * @param {Array} tabs - Array of tab objects with path and label properties
 * @param {String} baseUrl - Base URL for the tabs
 * @param {Function} onTabChange - Optional callback when tab changes
 */
const MobileTabsNavigation = ({ tabs, baseUrl, onTabChange }) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const scrollContainerRef = useRef(null);
  const activeTabRef = useRef(null);
  
  // Detect active tab based on current URL and hash
  useEffect(() => {
    // First check if there's a hash in the URL, which has priority
    const hash = window.location.hash.replace('#', '');
    if (hash && tabs.some(tab => tab.path === hash)) {
      setActiveTab(hash);
      return;
    }
    
    // If no valid hash, check the path
    const currentPath = location.pathname;
    const pathParts = currentPath.split('/');
    const lastPart = pathParts[pathParts.length - 1];
    
    // Try exact match with the last path segment
    let currentTab = tabs.find(tab => lastPart === tab.path);
    
    // If no match, try to find if any tab path is in the URL
    if (!currentTab) {
      currentTab = tabs.find(tab => currentPath.includes(`/${tab.path}`));
    }
    
    // If still no match, use the first tab
    const newActiveTab = currentTab ? currentTab.path : tabs[0].path;
    setActiveTab(newActiveTab);
    
    // Ensure the hash is updated to match the active tab
    if (newActiveTab && !hash) {
      window.location.hash = newActiveTab;
    }
  }, [location.pathname, location.hash, tabs]);
  
  // Scroll active tab into view
  useEffect(() => {
    if (activeTabRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeElement = activeTabRef.current;
      
      // Calculate scroll position to center the active tab
      const scrollLeft = activeElement.offsetLeft - (container.clientWidth / 2) + (activeElement.clientWidth / 2);
      
      // Smooth scroll to position
      container.scrollTo({
        left: Math.max(0, scrollLeft),
        behavior: 'smooth'
      });
    }
  }, [activeTab]);
  
  // Handle horizontal scroll with buttons
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth / 2;
      
      container.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  // Touch handling for swipe navigation
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      scroll('right');
    } else if (isRightSwipe) {
      scroll('left');
    }
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <div className="sticky top-0 z-30 bg-white shadow-md mb-4">
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <button 
          onClick={() => scroll('left')}
          className="flex-shrink-0 p-1 rounded-full bg-[#ab0c2f]/5 text-[#ab0c2f] hover:bg-[#ab0c2f]/10"
          aria-label="Scroll left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
        
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-x-auto whitespace-nowrap scrollbar-hide px-2 mx-1"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <Link
                key={tab.path}
                to={baseUrl === '.' ? tab.path : `${baseUrl.replace(/\/[^/]+$/, '')}/${tab.path}`}
                ref={activeTab === tab.path ? activeTabRef : null}
                onClick={(e) => {
                  e.preventDefault();
                  // Get the base URL without the current tab
                  let pathParts = location.pathname.split('/');
                  
                  // Check if the last part is already a tab
                  const lastPart = pathParts[pathParts.length - 1];
                  const isLastPartATab = tabs.some(t => t.path === lastPart);
                  
                  // If last part is a tab, replace it; otherwise add the new tab
                  if (isLastPartATab) {
                    pathParts[pathParts.length - 1] = tab.path;
                  } else {
                    pathParts.push(tab.path);
                  }
                  
                  // Create new path with hash for proper anchor navigation
                  const newPath = `${pathParts.join('/')}#${tab.path}`;
                  window.history.pushState({}, '', newPath);
                  
                  // Explicitly update the active tab state
                  setActiveTab(tab.path);
                  
                  // Update window.location.hash directly to ensure hash-based navigation works
                  window.location.hash = tab.path;
                  
                  // Call the onTabChange callback to notify parent components
                  onTabChange && onTabChange(tab.path);
                }}
                className={`inline-flex items-center px-3 py-2 border-b-2 text-sm font-medium transition-colors duration-200 ${
                  activeTab === tab.path
                    ? 'border-[#ab0c2f] text-[#ab0c2f]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.icon && (
                  <span className="mr-1.5">{tab.icon}</span>
                )}
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
        
        <button 
          onClick={() => scroll('right')}
          className="flex-shrink-0 p-1 rounded-full bg-[#ab0c2f]/5 text-[#ab0c2f] hover:bg-[#ab0c2f]/10"
          aria-label="Scroll right"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      {/* Dropdown for alternative navigation */}
      <div className="sm:hidden px-3 py-2 relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center justify-between w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ab0c2f]"
        >
          <span className="flex items-center">
            <span className="h-2 w-2 bg-[#ab0c2f] rounded-full mr-2"></span>
            <span className="font-medium">
              {tabs.find(tab => tab.path === activeTab)?.label || 'Select Tab'}
            </span>
          </span>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-gray-500 transition-transform ${showDropdown ? 'transform rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
        
        {showDropdown && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg animate-slideDown">
            {tabs.map((tab) => (
              <Link
                key={`dropdown-${tab.path}`}
                to={baseUrl === '.' ? tab.path : `${baseUrl.replace(/\/[^/]+$/, '')}/${tab.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  setShowDropdown(false);
                  
                  // Get the base URL without the current tab
                  let pathParts = location.pathname.split('/');
                  
                  // Check if the last part is already a tab
                  const lastPart = pathParts[pathParts.length - 1];
                  const isLastPartATab = tabs.some(t => t.path === lastPart);
                  
                  // If last part is a tab, replace it; otherwise add the new tab
                  if (isLastPartATab) {
                    pathParts[pathParts.length - 1] = tab.path;
                  } else {
                    pathParts.push(tab.path);
                  }
                  
                  // Create new path with hash for proper anchor navigation
                  const newPath = `${pathParts.join('/')}#${tab.path}`;
                  window.history.pushState({}, '', newPath);
                  
                  // Explicitly update the active tab state
                  setActiveTab(tab.path);
                  
                  // Update window.location.hash directly to ensure hash-based navigation works
                  window.location.hash = tab.path;
                  
                  // Call the onTabChange callback to notify parent components
                  onTabChange && onTabChange(tab.path);
                }}
                className={`block px-4 py-2.5 text-sm hover:bg-gray-50 ${
                  activeTab === tab.path 
                    ? 'bg-[#ab0c2f]/10 text-[#ab0c2f] font-medium' 
                    : 'text-gray-700'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

MobileTabsNavigation.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.node
    })
  ).isRequired,
  baseUrl: PropTypes.string.isRequired,
  onTabChange: PropTypes.func
};

export default MobileTabsNavigation;