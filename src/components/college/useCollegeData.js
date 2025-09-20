import { useContext } from 'react';
import CollegeDataContext from './CollegeDataContext';

// Custom hook to use college data context
const useCollegeData = () => {
  const context = useContext(CollegeDataContext);
  if (!context) {
    throw new Error('useCollegeData must be used within a CollegeDataProvider');
  }
  return context;
};

export default useCollegeData;