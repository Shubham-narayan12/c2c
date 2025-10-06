import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { getCollege } from '../../api/collegeService';
import CollegeDataContext from './CollegeDataContext';
import { extractCourseCategories } from '../../utils/courseCategoryHelper';

const CollegeDataProvider = ({ children, slug }) => {
  const [collegeData, setCollegeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        console.log(`CollegeDataProvider: Fetching college data for slug: ${slug}`);
        // Always fetch from the management/slug endpoint
        let backend_data = await getCollege(null, slug);
        
        console.log("Backend data received:", backend_data);
        
        if (!backend_data) {
          throw new Error("No college data returned from API");
        }
        
        // Map backend data to component props
        const mappedData = {
          LogoLink: backend_data.logo_link,
          CollegeName: backend_data.name,
          CollegeLocation: backend_data.location,
          collegeRank: backend_data.college_rank,
          rankBasis: backend_data.rank_basis,
          courses: backend_data.courses,
          CollegeInfoNewThings: backend_data.clg_info,
          AboutCollege: backend_data.abt_clg,
          AboutCollegeMore: backend_data.abt_clg_more,
          Course1: backend_data.course1,
          Course1Fee: backend_data.course1Fee,
          Course1Eligibility: backend_data.course1Eligibility,
          Course1ApplicationDeadline: backend_data.course1ApplicationDeadline,
          Course2: backend_data.course2,
          Course2Fee: backend_data.course2Fee,
          Course2Eligibility: backend_data.course2Eligibility,
          Course2ApplicationDeadline: backend_data.course2ApplicationDeadline,
          Course3: backend_data.course3,
          Course3Fee: backend_data.course3Fee,
          Course3Eligibility: backend_data.course3Eligibility,
          Course3ApplicationDeadline: backend_data.course3ApplicationDeadline,
          Course4: backend_data.course4,
          Course4Fee: backend_data.course4Fee,
          Course4Eligibility: backend_data.course4Eligibility,
          Course4ApplicationDeadline: backend_data.course4ApplicationDeadline,
          Course5: backend_data.course5,
          Course5Fee: backend_data.course5Fee,
          Course5Eligibility: backend_data.course5Eligibility,
          Course5ApplicationDeadline: backend_data.course5ApplicationDeadline,
          Course6: backend_data.course6,
          Course6Fee: backend_data.course6Fee,
          Course6Eligibility: backend_data.course6Eligibility,
          Course6ApplicationDeadline: backend_data.course6ApplicationDeadline,
          Course7: backend_data.course7,
          Course7Fee: backend_data.course7Fee,
          Course7Eligibility: backend_data.course7Eligibility,
          Course7ApplicationDeadline: backend_data.course7ApplicationDeadline,
          Course8: backend_data.course8,
          Course8Fee: backend_data.course8Fee,
          Course8Eligibility: backend_data.course8Eligibility,
          Course8ApplicationDeadline: backend_data.course8ApplicationDeadline,
          Course9: backend_data.course9,
          Course9Fee: backend_data.course9Fee,
          Course9Eligibility: backend_data.course9Eligibility,
          Course9ApplicationDeadline: backend_data.course9ApplicationDeadline,
          Course10: backend_data.course10,
          Course10Fee: backend_data.course10Fee,
          Course10Eligibility: backend_data.course10Eligibility,
          Course10ApplicationDeadline: backend_data.course10ApplicationDeadline,
          Course11: backend_data.course11,
          Course11Fee: backend_data.course11Fee,
          Course11Eligibility: backend_data.course11Eligibility,
          Course11ApplicationDeadline: backend_data.course11ApplicationDeadline,
          Course12: backend_data.course12,
          Course12Fee: backend_data.course12Fee,
          Course12Eligibility: backend_data.course12Eligibility,
          Course12ApplicationDeadline: backend_data.course12ApplicationDeadline,
          Course13: backend_data.course13,
          Course13Fee: backend_data.course13Fee,
          Course13Eligibility: backend_data.course13Eligibility,
          Course13ApplicationDeadline: backend_data.course13ApplicationDeadline,
          DistanceCourseName1: backend_data.distanceCourseName1,
          DistanceCourseFee1: backend_data.distanceCourseFee1,
          DistanceEligiblity1: backend_data.distanceEligibility1,
          DistanceApllicationdate1: backend_data.distanceApplicationDate1,
          DistanceCourseName2: backend_data.distanceCourseName2,
          DistanceCourseFee2: backend_data.distanceCourseFee2,
          DistanceEligiblity2: backend_data.distanceEligibility2,
          DistanceApllicationdate2: backend_data.distanceApplicationDate2,
          DistanceCourseName3: backend_data.distanceCourseName3,
          DistanceCourseFee3: backend_data.distanceCourseFee3,
          DistanceEligiblity3: backend_data.distanceEligibility3,
          DistanceApllicationdate3: backend_data.distanceApplicationDate3,
          
          // Placement data
          Placementyear: backend_data.Placementyear,
          PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1: backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1,
          PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2: backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2,
          Placementhighestpackagelist: backend_data.Placementhighestpackagelist,
          PlacementAveragepackage: backend_data.PlacementAveragepackage,
          PlacementTopRecruiters: backend_data.PlacementTopRecruiters,
          
          // Placement companies
          PlacementCompanyName1: backend_data.PlacementCompanyName1,
          PlacementHighestPackage1: backend_data.PlacementHighestPackage1,
          PlacementSector1: backend_data.PlacementSector1,
          PlacementDesignation1: backend_data.PlacementDesignation1,
          PlacementCompanyName2: backend_data.PlacementCompanyName2,
          PlacementHighestPackage2: backend_data.PlacementHighestPackage2,
          PlacementSector2: backend_data.PlacementSector2,
          PlacementDesignation2: backend_data.PlacementDesignation2,
          PlacementCompanyName3: backend_data.PlacementCompanyName3,
          PlacementHighestPackage3: backend_data.PlacementHighestPackage3,
          PlacementSector3: backend_data.PlacementSector3,
          PlacementDesignation3: backend_data.PlacementDesignation3,
          PlacementCompanyName4: backend_data.PlacementCompanyName4,
          PlacementHighestPackage4: backend_data.PlacementHighestPackage4,
          PlacementSector4: backend_data.PlacementSector4,
          PlacementDesignation4: backend_data.PlacementDesignation4,
          PlacementCompanyName5: backend_data.PlacementCompanyName5,
          PlacementHighestPackage5: backend_data.PlacementHighestPackage5,
          PlacementSector5: backend_data.PlacementSector5,
          PlacementDesignation5: backend_data.PlacementDesignation5,
          PlacementCompanyName6: backend_data.PlacementCompanyName6,
          PlacementHighestPackage6: backend_data.PlacementHighestPackage6,
          PlacementSector6: backend_data.PlacementSector6,
          PlacementDesignation6: backend_data.PlacementDesignation6,
          
          // Reviews
          ReviewLike1: backend_data.reviewLike1,
          ReviewLike2: backend_data.reviewLike2,
          ReviewLike3: backend_data.reviewLike3,
          ReviewLike4: backend_data.reviewLike4,
          ReviewDilike1: backend_data.reviewDislike1,
          ReviewDilike2: backend_data.reviewDislike2,
          ReviewDilike3: backend_data.reviewDislike3,
          ReviewDilike4: backend_data.reviewDislike4,
          
          // Links
          applynowlink: backend_data.applynowlink || backend_data.brochurelink, // Fallback to brochure link if apply now is missing
          brochurelink: backend_data.brochurelink,
          
          // Facilities
          CollegeFacilitiesInfo: backend_data.CollegeFacilitiesInfo,
          collegeHighlights: backend_data.collegeHighlights,
          CampusFacility1: backend_data.CampusFacility1,
          CampusFacility1PhotoURL: backend_data.CampusFacility1PhotoURL,
          CampusFacility1Paragraph: backend_data.CampusFacility1Paragraph,
          CampusFacility2: backend_data.CampusFacility2,
          CampusFacility2PhotoURL: backend_data.CampusFacility2PhotoURL,
          CampusFacility2Paragraph: backend_data.CampusFacility2Paragraph,
          CampusFacility3: backend_data.CampusFacility3,
          CampusFacility3PhotoURL: backend_data.CampusFacility3PhotoURL,
          CampusFacility3Paragraph: backend_data.CampusFacility3Paragraph,
          CampusFacility4: backend_data.CampusFacility4,
          CampusFacility4PhotoURL: backend_data.CampusFacility4PhotoURL,
          CampusFacility4Paragraph: backend_data.CampusFacility4Paragraph,
          CampusFacility5: backend_data.CampusFacility5,
          CampusFacility5PhotoURL: backend_data.CampusFacility5PhotoURL,
          CampusFacility5Paragraph: backend_data.CampusFacility5Paragraph,
          CampusFacility6: backend_data.CampusFacility6,
          CampusFacility6PhotoURL: backend_data.CampusFacility6PhotoURL,
          CampusFacility6Paragraph: backend_data.CampusFacility6Paragraph,
          CampusFacility7: backend_data.CampusFacility7,
          CampusFacility7PhotoURL: backend_data.CampusFacility7PhotoURL,
          CampusFacility7Paragraph: backend_data.CampusFacility7Paragraph,
          
          // Hostel related information
          HostelParagraph: backend_data.HostelParagraph,
          CollegeHostelFacility1: backend_data.CollegeHostelFacility1,
          CollegeHostelFacility2: backend_data.CollegeHostelFacility2,
          CollegeHostelFacility3: backend_data.CollegeHostelFacility3,
          CollegeHostelFacility4: backend_data.CollegeHostelFacility4,
          CollegeCautionFees: backend_data.CollegeCautionFees,
          totalhostelfee: backend_data.totalhostelfee,
          hosteldislikereview1: backend_data.hosteldislikereview1,
          hosteldislikereview2: backend_data.hosteldislikereview2,
          hosteldislikereview3: backend_data.hosteldislikereview3,
          hosteldislikereview4: backend_data.hosteldislikereview4,
          hostellikereview1: backend_data.hostellikereview1,
          hostellikereview2: backend_data.hostellikereview2,
          hostellikereview3: backend_data.hostellikereview3,
          hostellikereview4: backend_data.hostellikereview4,
          
          // FAQ
          FAQquestion1: backend_data.FAQquestion1,
          FAQAns1: backend_data.FAQAns1,
          FAQquestion2: backend_data.FAQquestion2,
          FAQAns2: backend_data.FAQAns2,
          FAQquestion3: backend_data.FAQquestion3,
          FAQAns3: backend_data.FAQAns3,
          FAQquestion4: backend_data.FAQquestion4,
          FAQAns4: backend_data.FAQAns4,
          FAQquestion5: backend_data.FAQquestion5,
          FAQAns5: backend_data.FAQAns5,
          FAQquestion6: backend_data.FAQquestion6,
          FAQAns6: backend_data.FAQAns6,
          FAQquestion7: backend_data.FAQquestion7,
          FAQAns7: backend_data.FAQAns7,
          FAQquestion8: backend_data.FAQquestion8,
          FAQAns8: backend_data.FAQAns8,
          FAQquestion9: backend_data.FAQquestion9,
          FAQAns9: backend_data.FAQAns9,
          FAQquestion10: backend_data.FAQquestion10,
          FAQAns10: backend_data.FAQAns10,
          FAQquestion11: backend_data.FAQquestion11,
          FAQAns11: backend_data.FAQAns11,
          FAQquestion12: backend_data.FAQquestion12,
          FAQAns12: backend_data.FAQAns12,
          
          // Ranking
          RankingYear: backend_data.rankingYear,
          RankingInfo: backend_data.rankingInfo,
          RankingDescriptionHeader: backend_data.rankingDescriptionHeader,
          RankingWeekRankingName: backend_data.rankingWeekRankingName,
          RankingWeekDescription1: backend_data.rankingWeekDescription1,
          RankingDescription2: backend_data.rankingDescription2,
          RankingWeekStream1: backend_data.rankingWeekStream1,
          Ranking1Week2024: backend_data.ranking1Week2024,
          Ranking1Week2023: backend_data.ranking1Week2023,
          Ranking1Week2022: backend_data.ranking1Week2022,
          RankingWeekStream2: backend_data.rankingWeekStream2,
          Ranking2Week2024: backend_data.ranking2Week2024,
          Ranking2Week2023: backend_data.ranking2Week2023,
          Ranking2Week2022: backend_data.ranking2Week2022,
          RankingNIRFRankingName: backend_data.rankingNIRFRankingName,
          RankingNIRFStream1: backend_data.rankingNIRFStream1,
          Ranking1NIRF2024: backend_data.ranking1NIRF2024,
          Ranking1NIRF2023: backend_data.ranking1NIRF2023,
          Ranking1NIRF2022: backend_data.ranking1NIRF2022,
          RankingNIRFStream2: backend_data.rankingNIRFStream2,
          Ranking2NIRF2024: backend_data.ranking2NIRF2024,
          Ranking2NIRF2023: backend_data.ranking2NIRF2023,
          Ranking2NIRF2022: backend_data.ranking2NIRF2022,
          
          // Cutoff
          CutoffTopic: backend_data.CutoffTopic,
          CutoffAboutInfo: backend_data.CutoffAboutInfo,
          CutoffAboutExam: backend_data.CutoffAboutExam,
          CutoffAcademicProgramName1: backend_data.CutoffAcademicProgramName1,
          CutoffAcademicOpeningranke1: backend_data.CutoffAcademicOpeningranke1,
          cutoffAcademicClossingrank1: backend_data.cutoffAcademicClossingrank1,
          CutoffAcademicProgramName2: backend_data.CutoffAcademicProgramName2,
          CutoffAcademicOpeningranke2: backend_data.CutoffAcademicOpeningranke2,
          cutoffAcademicClossingrank2: backend_data.cutoffAcademicClossingrank2,
          CutoffAcademicProgramName3: backend_data.CutoffAcademicProgramName3,
          CutoffAcademicOpeningranke3: backend_data.CutoffAcademicOpeningranke3,
          cutoffAcademicClossingrank3: backend_data.cutoffAcademicClossingrank3,
          CutoffAcademicProgramName4: backend_data.CutoffAcademicProgramName4,
          CutoffAcademicOpeningranke4: backend_data.CutoffAcademicOpeningranke4,
          cutoffAcademicClossingrank4: backend_data.cutoffAcademicClossingrank4,
          
          // Scholarship
          ScholarshipName1: backend_data.scholarshipName1,
          ScholarshipEligibilCriteria1: backend_data.scholarshipEligibilCriteria1,
          ScholarshipAward1: backend_data.scholarshipAward1,
          ScholarshipDescription: backend_data.scholarshipDescription,
          
          // Department
          DepartmentName1: backend_data.DepartmentName1,
          DepartmentName1Location: backend_data.DepartmentName1Location,
          CoursesinDepartment1: backend_data.CoursesinDepartment1,
          DepartmentFees1: backend_data.DepartmentFees1,
          Question1: backend_data.Question1,
          Answer1: backend_data.Answer1,
          Question2: backend_data.Question2,
          Answer2: backend_data.Answer2,
          Question3: backend_data.Question3,
          Answer3: backend_data.Answer3,
          Question4: backend_data.Question4,
          Answer4: backend_data.Answer4,
          
          // Additional fields not always present in the API
          SidebarAdvertiseNameVideos1: backend_data.SidebarAdvertiseNameVideos1 || '',
          SidebarAdvertiseVideosSction1: backend_data.SidebarAdvertiseVideosSction1 || '',
          SidebarAdvertiseVideosSction2: backend_data.SidebarAdvertiseVideosSction2 || '',
          SidebarAdvertiseNameVideos2: backend_data.SidebarAdvertiseNameVideos2 || '',
          
          // Management-specific fields
          ManagementCourseName: backend_data.ManagementCourseName,
          managementHeaderName1: backend_data.managementHeaderName1,
          managementheadernameCutoff1: backend_data.managementheadernameCutoff1
        };
        
        // Extract course categories
        const courseCategories = extractCourseCategories(mappedData);
        
        // Add course categories to mapped data
        mappedData.courseCategories = courseCategories;
        
        // Set the mapped data to state
        setCollegeData(mappedData);
        console.log("College data mapped successfully:", mappedData.CollegeName);
        console.log("Course categories extracted:", courseCategories);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching college data:", err);
        
        // Enhanced error logging
        if (err.response) {
          console.error("API Error Response:", err.response.status, err.response.data);
        } else if (err.request) {
          console.error("No API Response Received. Request:", err.request);
        }
        
        // Set college data to null on error
        setCollegeData(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchData();
    } else {
      setError("Missing college slug - please provide a valid college slug");
      setIsLoading(false);
    }
  }, [slug]);

  const value = {
    collegeData,
    isLoading,
    error,
    // You could add additional helper functions here if needed
    // For example, a function to reload the data
    refreshData: () => {
      setIsLoading(true);
      setError(null);
      // The useEffect will handle the actual data fetching
    }
  };

  return (
    <CollegeDataContext.Provider value={value}>
      {children}
    </CollegeDataContext.Provider>
  );
};

CollegeDataProvider.propTypes = {
  children: PropTypes.node.isRequired,
  slug: PropTypes.string.isRequired
};

export default CollegeDataProvider;