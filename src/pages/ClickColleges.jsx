import React, { useState, useEffect } from "react";
import Review from "./Review";
import CourseandFee from "./CourseAndFee";
import Placement from "./Placement";
import Department from "./Department";
import Ranking from "./Ranking";
import { Helmet } from "react-helmet";
import Scholarship from "./Scholarship";
import { useParams, useNavigate } from "react-router-dom";
import Facilities from "./Facilities";
import Cutoff from "./Cutoff";
import FAQ from "./FAQ";
import SeatIntakeTable from "./SeatIntake";
import MetaHeader from "./MetaHeader";
    // Import management colleges data for testing
import managementCollegesData from '../data/managementColleges.json';

const ClickCollege = () => {
  const [activeTab, setActiveTab] = useState("info");
  const [isExpanded, setIsExpanded] = useState(false);
  const [props, setProps] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { category, collegeName, subroute } = useParams();
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  // Use collegeName as the slug for API calls
  const slug = collegeName;

  console.log("Category:", category);
  console.log("College Name:", collegeName);
  
  // Debug function to check what props are available
  const logAvailableProps = (props) => {
    if (!props) {
      console.log("Props is null");
      return;
    }
    
    console.log("Available Props Keys:", Object.keys(props));
    console.log("Scholarship fields:", {
      ScholarshipName1: props.ScholarshipName1,
      ScholarshipDescription: props.ScholarshipDescription
    });
    console.log("Ranking fields:", {
      RankingYear: props.RankingYear,
      rankingInfo: props.rankingInfo
    });
    console.log("FAQ fields:", {
      FAQquestion1: props.FAQquestion1,
      FAQAns1: props.FAQAns1
    });
  };

  // Helper functions for route-tab mapping
  const getTabFromSubroute = (subroute) => {
    const routeMap = {
      "fees": "coursesFees",
      "seat-intake":"SeatIntakeTable",
      "reviews":"reviews",
      "department":"department",
      "placement":"placement",
      "cut-off":"cutoff",
      "ranking":"Ranking",
      "scholarship":"scholarship",
      "facilities":"Facilities",
      "faqs":"FAQ",
    };
    return routeMap[subroute] || "info";
  };
  // const getSubrouteFromTab = (tab) => {
  //   const tabMap = {
  //     "coursesFees": "courses-and-fees",
  //   };
  //   return tabMap[tab];
  // };



  useEffect(() => {
    if (subroute) {
      setActiveTab(getTabFromSubroute(subroute));
    }
  }, [subroute]);

   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // For testing: Use local JSON for management category, use API for others
        let data, backend_data;
        
        if (category && category.toLowerCase() === 'management') {
          // Use the imported JSON data
          console.log("Searching for college with slug:", slug);
          console.log("Available colleges:", managementCollegesData.colleges.map(c => c.slug));
          
          const college = managementCollegesData.colleges.find(college => college.slug === slug);
          
          if (!college) {
            throw new Error("College not found in management data");
          }
          
          backend_data = college;
          // Process the data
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
            Placementyear: backend_data.Placementyear,
            PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1: backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1,
            PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2: backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2,
            Placementhighestpackagelist: backend_data.Placementhighestpackagelist,
            PlacementAveragepackage: backend_data.PlacementAveragepackage,
            PlacementTopRecruiters: backend_data.PlacementTopRecruiters,
            // Add placement company details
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
            ReviewLike1: backend_data.reviewLike1,
            ReviewLike2: backend_data.reviewLike2,
            ReviewLike3: backend_data.reviewLike3,
            ReviewLike4: backend_data.reviewLike4,
            ReviewDilike1: backend_data.reviewDislike1,
            ReviewDilike2: backend_data.reviewDislike2,
            ReviewDilike3: backend_data.reviewDislike3,
            ReviewDilike4: backend_data.reviewDislike4,
            applynowlink: backend_data.brochurelink, // Using brochure link for apply now as it might be missing
            brochurelink: backend_data.brochurelink,
            
            // Add fields for Facilities tab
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
            
            // Add fields for FAQ tab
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
            
            // Add fields for Ranking tab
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
            
            // Add fields for Cutoff tab
            CutoffTopic: backend_data.CutoffTopic,
            CutoffAboutInfo: backend_data.CutoffAboutInfo,
            
            // Add fields for Scholarship tab
            ScholarshipName1: backend_data.scholarshipName1,
            ScholarshipEligibilCriteria1: backend_data.scholarshipEligibilCriteria1,
            ScholarshipAward1: backend_data.scholarshipAward1,
            ScholarshipDescription: backend_data.scholarshipDescription,
            
            // Add fields for Department tab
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
            
            // Add fields for other sections to ensure they're displayed
            SidebarAdvertiseNameVideos1: '',
            SidebarAdvertiseVideosSction1: '',
            SidebarAdvertiseVideosSction2: '',
            SidebarAdvertiseNameVideos2: '',
          };
          
          setProps(mappedData);
          console.log("Mapped data for management college:", mappedData);
          return; // Exit early
        } else {
          // Use the API for other categories
          const response = await fetch(
            `https://connect2college.com/api/college/get/${category}/${slug}`
          );
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          data = await response.json();
          backend_data = data.college;
        }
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
          Course9ApplicationDeadline: backend_data.course8ApplicationDeadline,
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

          Placementyear: backend_data.Placementyear,
          PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1:
            backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1,
          PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2:
            backend_data.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2,
          Placementhighestpackagelist: backend_data.Placementhighestpackagelist,
          PlacementAveragepackage: backend_data.PlacementAveragepackage,
          PlacementTopRecruiters: backend_data.PlacementTopRecruiters,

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

          ReviewLike1: backend_data.reviewLike1,
          ReviewLike2: backend_data.reviewLike2,
          ReviewLike3: backend_data.reviewLike3,
          ReviewLike4: backend_data.reviewLike4,
          ReviewDilike1: backend_data.reviewDislike1,
          ReviewDilike2: backend_data.reviewDislike2,
          ReviewDilike3: backend_data.reviewDislike3,
          ReviewDilike4: backend_data.reviewDislike4,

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
          CutoffExamyear1: backend_data.CutoffExamyear1,
          CutoffExamyear2: backend_data.CutoffExamyear2,

          CutoffCourses1: backend_data.CutoffCourses1,
          CutoffCourcesRank1: backend_data.CutoffCourcesRank1,
          CutoffCourses2: backend_data.CutoffCourses2,
          CutoffCourcesRank2: backend_data.CutoffCourcesRank2,
          CutoffCourses3: backend_data.CutoffCourses3,
          CutoffCourcesRank3: backend_data.CutoffCourcesRank3,
          CutoffCourses4: backend_data.CutoffCourses4,
          CutoffCourcesRank4: backend_data.CutoffCourcesRank4,
          CutoffCourses5: backend_data.CutoffCourses5,
          CutoffCourcesRank5: backend_data.CutoffCourcesRank5,
          CutoffCoursesName1: backend_data.cutoffCoursesName1,
          CutoffCourses1Round1: backend_data.cutoffCourses1Round1,
          CutoffCourses1Round2: backend_data.cutoffCourses1Round2,
          CutoffCourses1Round3: backend_data.cutoffCourses1Round3,
          CutoffCourses1Round4: backend_data.cutoffCourses1Round4,
          CutoffCourses1Round5: backend_data.cutoffCourses1Round5,
          CutoffCourses1Round6: backend_data.cutoffCourses1Round6,
          CutoffCoursesName2: backend_data.cutoffCoursesName2,
          CutoffCourses2Round1: backend_data.cutoffCourses2Round1,
          CutoffCourses2Round2: backend_data.cutoffCourses2Round2,
          CutoffCourses2Round3: backend_data.cutoffCourses2Round3,
          CutoffCourses2Round4: backend_data.cutoffCourses2Round4,
          CutoffCourses2Round5: backend_data.cutoffCourses2Round5,
          CutoffCourses2Round6: backend_data.cutoffCourses2Round6,
          CutoffCoursesName3: backend_data.cutoffCoursesName3,
          CutoffCourses3Round1: backend_data.cutoffCourses3Round1,
          CutoffCourses3Round2: backend_data.cutoffCourses3Round2,
          CutoffCourses3Round3: backend_data.cutoffCourses3Round3,
          CutoffCourses3Round4: backend_data.cutoffCourses3Round4,
          CutoffCourses3Round5: backend_data.cutoffCourses3Round5,
          CutoffCourses3Round6: backend_data.cutoffCourses3Round6,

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

          DepartmentName1: backend_data.DepartmentName1,
          DepartmentName1Location: backend_data.DepartmentName1Location,
          DepartmentName1Description: backend_data.DepartmentName1Description,
          DepartmentName1StaffName1: backend_data.DepartmentName1StaffName1,
          DepartmentName1StaffDesignation1:
            backend_data.DepartmentName1StaffDesignation1,
          DepartmentName1StaffDescription1:
            backend_data.DepartmentName1StaffDescription1,
          DepartmentName1StaffName2: backend_data.DepartmentName1StaffName2,
          DepartmentName1StaffDesignation2:
            backend_data.DepartmentName1StaffDesignation2,
          DepartmentName1StaffDescription2:
            backend_data.DepartmentName1StaffDescription2,
          DepartmentName2: backend_data.DepartmentName2,
          DepartmentName2Location: backend_data.DepartmentName2Location,
          DepartmentName2Description: backend_data.DepartmentName2Description,
          DepartmentName2StaffName1: backend_data.DepartmentName2StaffName1,
          DepartmentName2StaffDesignation1:
            backend_data.DepartmentName2StaffDesignation1,
          DepartmentName2StaffDescription1:
            backend_data.DepartmentName2StaffDescription1,
          DepartmentName2StaffName2: backend_data.DepartmentName2StaffName2,
          DepartmentName2StaffDesignation2:
            backend_data.DepartmentName2StaffDesignation2,
          DepartmentName2StaffDescription2:
            backend_data.DepartmentName2StaffDescription2,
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
          ScholarshipDescription: backend_data.scholarshipDescription,

          ScholarshipName1: backend_data.scholarshipName1,
          ScholarshipEligibilCriteria1:
            backend_data.scholarshipEligibilCriteria1,
          ScholarshipAward1: backend_data.scholarshipAward1,

          ScholarshipName2: backend_data.scholarshipName2,
          ScholarshipEligibilCriteria2:
            backend_data.scholarshipEligibilCriteria2,
          ScholarshipAward2: backend_data.scholarshipAward2,

          ScholarshipName3: backend_data.scholarshipName3,
          ScholarshipEligibilCriteria3:
            backend_data.scholarshipEligibilCriteria3,
          ScholarshipAward3: backend_data.scholarshipAward3,

          ScholarshipName4: backend_data.scholarshipName4,
          ScholarshipEligibilCriteria4:
            backend_data.scholarshipEligibilCriteria4,
          ScholarshipAward4: backend_data.scholarshipAward4,

          ScholarshipName5: backend_data.scholarshipName5,
          ScholarshipEligibilCriteria5:
            backend_data.scholarshipEligibilCriteria5,
          ScholarshipAward5: backend_data.scholarshipAward5,

          ScholarshipName6: backend_data.scholarshipName6,
          ScholarshipEligibilCriteria6:
            backend_data.scholarshipEligibilCriteria6,
          ScholarshipAward6: backend_data.scholarshipAward6,

          ScholarshipName7: backend_data.scholarshipName7,
          ScholarshipEligibilCriteria7:
            backend_data.scholarshipEligibilCriteria7,
          ScholarshipAward7: backend_data.scholarshipAward7,

          ScholarshipName8: backend_data.scholarshipName8,
          ScholarshipEligibilCriteria8:
            backend_data.scholarshipEligibilCriteria8,
          ScholarshipAward8: backend_data.scholarshipAward8,

          ScholarshipName9: backend_data.scholarshipName9,
          ScholarshipEligibilCriteria9:
            backend_data.scholarshipEligibilCriteria9,
          ScholarshipAward9: backend_data.scholarshipAward9,

          ScholarshipName10: backend_data.scholarshipName10,
          ScholarshipEligibilCriteria10:
            backend_data.scholarshipEligibilCriteria10,
          ScholarshipAward10: backend_data.scholarshipAward10,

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
          applynowlink: backend_data.applynowlink,
          brochurelink: backend_data.brochurelink,
          SidebarAdvertiseNameVideos1: backend_data.SidebarAdvertiseNameVideos1,
          SidebarAdvertiseVideosSction1:
            backend_data.SidebarAdvertiseVideosSction1,
          SidebarAdvertiseVideosSction2:
            backend_data.SidebarAdvertiseVideosSction2,
          SidebarAdvertiseNameVideos2: backend_data.SidebarAdvertiseNameVideos2,
          ManagementCourseName: backend_data.ManagementCourseName,
          managementHeaderName1: backend_data.managementHeaderName1,
          managementheadernameCutoff1: backend_data.managementheadernameCutoff1,
          MBADepartmenetName1: backend_data.MBADepartmenetName1,
          MBAPersentage1: backend_data.MBAPersentage1,
          MBADepartmenetName2: backend_data.MBADepartmenetName2,
          MBAPersentage2: backend_data.MBAPersentage2,
          MBADepartmenetName3: backend_data.MBADepartmenetName3,
          MBAPersentage3: backend_data.MBAPersentage3,
          MBADepartmenetName4: backend_data.MBADepartmenetName4,
          MBAPersentage4: backend_data.MBAPersentage4,
          MBADepartmenetName5: backend_data.MBADepartmenetName5,
          MBAPersentage5: backend_data.MBAPersentage5,
          MBADepartmenetName6: backend_data.MBADepartmenetName6,
          MBAPersentage6: backend_data.MBAPersentage6,
          MBADepartmenetName7: backend_data.MBADepartmenetName7,
          MBAPersentage7: backend_data.MBAPersentage7,
          type: backend_data.type,
          Dummy1: backend_data.Dummy1,
          Dummy2: backend_data.Dummy2,
          Dummy3: backend_data.Dummy3,
          Dummy4: backend_data.Dummy4,
          Dummy5: backend_data.Dummy5,
          Dummy6: backend_data.Dummy6,
          Dummy7: backend_data.Dummy7,
          Dummy8: backend_data.Dummy8,
          Dummy9: backend_data.Dummy9,
          Dummy10: backend_data.Dummy10,
          department1: backend_data.department1,
          department2: backend_data.department2,
          department3: backend_data.department3,
          department4: backend_data.department4,
          department5: backend_data.department5,
          department6: backend_data.department6,
          department7: backend_data.department7,
          department8: backend_data.department8,
          department9: backend_data.department9,
          department10: backend_data.department10,
          department11: backend_data.department11,
          department12: backend_data.department12,
          department13: backend_data.department13,
          department14: backend_data.department14,
          department15: backend_data.department15,
          department16: backend_data.department16,
          department17: backend_data.department17,
          department18: backend_data.department18,
          department19: backend_data.department19,
          department20: backend_data.department20,
          seat1: backend_data.seat1,
          seat2: backend_data.seat2,
          seat3: backend_data.seat3,
          seat4: backend_data.seat4,
          seat5: backend_data.seat5,
          seat6: backend_data.seat6,
          seat7: backend_data.seat7,
          seat8: backend_data.seat8,
          seat9: backend_data.seat9,
          seat10: backend_data.seat10,
          seat11: backend_data.seat11,
          seat12: backend_data.seat12,
          seat13: backend_data.seat13,
          seat14: backend_data.seat14,
          seat15: backend_data.seat15,
          seat16: backend_data.seat16,
          seat17: backend_data.seat17,
          seat18: backend_data.seat18,
          seat19: backend_data.seat19,
          seat20: backend_data.seat20,
        };

        setProps(mappedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [category, slug]);

  console.log("Props:", props);
  if (!props) {
    return <div>Loading...</div>;
  }
  
  // Log the keys available in props to help with debugging
  console.log("Props keys:", props ? Object.keys(props) : "No props");

  const handleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  const handleShowInfo = (e) => {
    e?.preventDefault();
    setActiveTab("info");
    navigate(`/colleges/${category}/${slug}`);
  };

  const handleShowCoursesFees = (e) => {
    e?.preventDefault();
    setActiveTab("coursesFees");
    navigate(`/colleges/${category}/${slug}/fees`);
  };
  const handleShowReviews = (e) => {
    e?.preventDefault();
    setActiveTab("reviews");
    navigate(`/colleges/${category}/${slug}/reviews`)
  };
  const handleShowDepartment = (e) => {
    e?.preventDefault();
    setActiveTab("department");
    navigate(`/colleges/${category}/${slug}/department`)
  };
  const handleShowPlacement = (e) => {
    e?.preventDefault();
    setActiveTab("placement");
    navigate(`/colleges/${category}/${slug}/placement`)
  };
  const handleShowCutoff = (e) => {
    e?.preventDefault();
    setActiveTab("cutoff");
    navigate(`/colleges/${category}/${slug}/cut-off`)
  };
  const handleShowRanking = (e) => {
    e?.preventDefault();
    setActiveTab("Ranking");
    navigate(`/colleges/${category}/${slug}/ranking`)
  };
  const handleShowScholarship = (e) =>{
    e?.preventDefault();
    setActiveTab("scholarship");
    navigate(`/colleges/${category}/${slug}/scholarship`)
  };
  const handleShowFacilities = (e) =>{
    e?.preventDefault();
    setActiveTab("Facilities");
    navigate(`/colleges/${category}/${slug}/facilities`)
  };
  const handleShowFAQ = (e) =>{
    e?.preventDefault();
    setActiveTab("FAQ");
    navigate(`/colleges/${category}/${slug}/faqs`)
  };

  const handleShowSeatIntakeTable = (e) => {
    e?.preventDefault();
    setActiveTab("SeatIntakeTable");
    navigate(`/colleges/${category}/${slug}/seat-intake`);
  };

  

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <Helmet>
  <title>{`${props.CollegeName} - ${props.CollegeLocation} | Cadera Edu`}</title>
  <meta 
    name="description" 
    content={`${props.CollegeName} located in ${props.CollegeLocation}. Rank: ${props.collegeRank}. View complete details.`} 
  />
  
  {/* Open Graph / Facebook */}
  <meta property="og:title" content={`${props.CollegeName} | Cadera Edu`} />
  <meta 
    property="og:description" 
    content={`${props.CollegeName} - Located in ${props.CollegeLocation}. Rank: ${props.collegeRank}`} 
  />
  <meta 
    property="og:image" 
    content={props.LogoLink || "https://del1.vultrobjects.com/connect2college/connect2collegeLogo.jpeg"} 
  />
  <meta 
    property="og:url" 
    content={`https://connect2college.com/college/${category}/${slug}`} 
  />
  <meta property="og:type" content="website" />
  
  {/* Twitter Card */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={`${props.CollegeName} | Cadera Edu`} />
  <meta 
    name="twitter:description" 
    content={`${props.CollegeName} - Located in ${props.CollegeLocation}. Rank: ${props.collegeRank}`} 
  />
  <meta 
    name="twitter:image" 
    content={props.LogoLink || "https://del1.vultrobjects.com/connect2college/connect2collegeLogo.jpeg"} 
  />
</Helmet>

{/* <MetaHeader
  title={
    props.CollegeName && props.CollegeLocation && props.collegeRank
      ? `${props.CollegeName} - ${props.CollegeLocation} - Rank ${props.collegeRank}`
      : "College Information"
  }
  metaTags={[
    { name: "description", content: props.abt_clg ?? "About the college" },
    { property: "og:title", content: props.CollegeName ?? "College Name" },
    { property: "og:description", content: props.abt_clg ?? "About the college" },
    { property: "og:image", content: props.LogoLink ?? "https://del1.vultrobjects.com/connect2college/connect2collegeLogo.jpeg" },
    { property: "og:url", content: `https://connect2college.com/college/${props.slug}` },
    { property: "og:type", content: "website" }
  ]}
/> */}





      {/* Enhanced College Header */}
      <div className="mt-4 bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-xl shadow-md border border-gray-200">
        <div className="flex flex-col md:flex-row items-start md:items-center">
          <div className="relative mb-4 md:mb-0">
            <img
              src={props.LogoLink}
              alt={props.CollegeName}
              className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-contain bg-white border border-gray-200 p-2 shadow-sm"
            />
            <div className="absolute -bottom-2 -right-2 bg-teal-600 text-white py-1 px-3 rounded-full text-sm font-bold shadow-md flex items-center">
              <span className="mr-1">#</span>{props.collegeRank}
            </div>
          </div>
          
          <div className="md:ml-6 flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 mb-1 bg-clip-text text-transparent bg-gradient-to-r from-gray-700 to-gray-900">
                  {props.CollegeName}
                </h1>
                <p className="text-gray-600 flex items-center mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-medium">{props.CollegeLocation}</span>
                </p>
              </div>
              
              <div className="flex space-x-3 mt-4 md:mt-0">
                {props.applynowlink && (
                  <a 
                    href={props.applynowlink} 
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
                {props.brochurelink && (
                  <a 
                    href={props.brochurelink} 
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
                <span className="text-teal-700">{props.rankBasis}</span>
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

      <div className="mt-6 bg-white rounded-xl shadow-md border border-gray-200">
        <div className="overflow-x-auto">
          <nav className="flex min-w-max px-4 py-3">
            <a
              href={`/colleges/${category}/${slug}`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "info"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowInfo}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Info
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/fees`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "coursesFees"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowCoursesFees}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Courses & Fees
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/seat-intake`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "SeatIntakeTable"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowSeatIntakeTable}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Seat Intake
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/reviews`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "reviews"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowReviews}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Reviews
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/department`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "department"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowDepartment}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Department
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/placement`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "placement"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowPlacement}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Placement
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/cut-off`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "cutoff"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowCutoff}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                CutOff
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/ranking`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "Ranking"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowRanking}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Ranking
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/scholarship`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "scholarship"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowScholarship}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                Scholarship
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/facilities`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "Facilities"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowFacilities}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Facilities
              </span>
            </a>
            <a
              href={`/colleges/${category}/${slug}/faqs`}
              className={`py-3 px-4 mx-1 font-medium text-sm transition-all duration-200 rounded-lg ${
                activeTab === "FAQ"
                  ? `bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-md transform scale-105`
                  : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
              }`}
              onClick={handleShowFAQ}
            >
              <span className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                FAQ
              </span>
            </a>
          </nav>
        </div>
      </div>

      {/* Main Section */}
      <div className="mt-6 bg-white shadow-md p-6 rounded-lg border border-gray-100">
        {/* Conditionally Render Sections */}
        {activeTab === "info" && (
          <section>
            <div className="mb-6">
              <div className="flex flex-wrap items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800 border-l-4 border-teal-600 pl-3">{props.CollegeName}</h2>
                
                <div className="flex space-x-3 mt-3 sm:mt-0">
                  {props.applynowlink && (
                    <a 
                      href={props.applynowlink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-teal-600 hover:bg-teal-700 text-white py-3 px-4 rounded-md font-medium text-sm transition-all shadow-md flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Apply Now
                    </a>
                  )}
                  {props.brochurelink && (
                    <a 
                      href={props.brochurelink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-md font-medium text-sm transition-all shadow-md flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Brochure
                    </a>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">About {props.CollegeName}</h3>
                  <p className="text-gray-700 leading-relaxed">{props.AboutCollege}</p>
                </div>
                
                <div className="bg-gray-50 p-5 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    What's new in {props.CollegeName}
                  </h3>
                  <p className="text-gray-700">{props.CollegeInfoNewThings}</p>
                </div>
                
                <div className="p-4 bg-white border-t border-gray-200">
                  <button
                    onClick={handleReadMore}
                    className="text-teal-600 font-medium hover:underline flex items-center"
                  >
                    {isExpanded ? "Show Less" : "Read More About College"}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {isExpanded ? 
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /> :
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      }
                    </svg>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 bg-white p-5 border border-gray-200 rounded-lg shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">More About {props.CollegeName}</h3>
                  <p className="text-gray-700 leading-relaxed">{props.AboutCollegeMore}</p>
                </div>
              )}
            </div>

            <CourseandFee
              CollegeName={props.CollegeName}
              courses={props.courses}
            />
            {/* <Admissions /> */}
            <Review 
            slug={slug}
              CollegeName={props.CollegeName}
              ReviewLike1={props.ReviewLike1}
              ReviewLike2={props.ReviewLike2}
              ReviewLike3={props.ReviewLike3}
              ReviewLike4={props.ReviewLike4}
              ReviewDilike1={props.ReviewDilike1}
              ReviewDilike2={props.ReviewDilike2}
              ReviewDilike3={props.ReviewDilike3}
              ReviewDilike4={props.ReviewDilike4}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />

            <Placement
              CollegeName={props.CollegeName}
              Placementyear={props.Placementyear}
              PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1={
                props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1
              }
              PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2={
                props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2
              }
              Placementhighestpackagelist={props.Placementhighestpackagelist}
              PlacementAveragepackage={props.PlacementAveragepackage}
              PlacementTopRecruiters={props.PlacementTopRecruiters}
              PlacementCompanyName1={props.PlacementCompanyName1}
              PlacementHighestPackage1={props.PlacementHighestPackage1}
              PlacementSector1={props.PlacementSector1}
              PlacementDesignation1={props.PlacementDesignation1}
              PlacementCompanyName2={props.PlacementCompanyName2}
              PlacementHighestPackage2={props.PlacementHighestPackage2}
              PlacementSector2={props.PlacementSector2}
              PlacementDesignation2={props.PlacementDesignation2}
              PlacementCompanyName3={props.PlacementCompanyName3}
              PlacementHighestPackage3={props.PlacementHighestPackage3}
              PlacementSector3={props.PlacementSector3}
              PlacementDesignation3={props.PlacementDesignation3}
              PlacementCompanyName4={props.PlacementCompanyName4}
              PlacementHighestPackage4={props.PlacementHighestPackage4}
              PlacementSector4={props.PlacementSector4}
              PlacementDesignation4={props.PlacementDesignation4}
              PlacementCompanyName5={props.PlacementCompanyName5}
              PlacementHighestPackage5={props.PlacementHighestPackage5}
              PlacementSector5={props.PlacementSector5}
              PlacementDesignation5={props.PlacementDesignation5}
              PlacementCompanyName6={props.PlacementCompanyName6}
              PlacementHighestPackage6={props.PlacementHighestPackage6}
              PlacementSector6={props.PlacementSector6}
              PlacementDesignation6={props.PlacementDesignation6}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
            
            <Department
              CollegeName={props.CollegeName}
              DepartmentName1={props.DepartmentName1}
              DepartmentName1Location={props.DepartmentName1Location}
              CoursesinDepartment1={props.CoursesinDepartment1}
              DepartmentFees1={props.DepartmentFees1}
              Question1={props.Question1}
              Answer1={props.Answer1}
              Question2={props.Question2}
              Answer2={props.Answer2}
              Question3={props.Question3}
              Answer3={props.Answer3}
              Question4={props.Question4}
              Answer4={props.Answer4}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
            <SeatIntakeTable
              CollegeName={props.CollegeName}
              courses={props.courses}
            />
            <Scholarship
              CollegeName={props.CollegeName}
              ScholarshipDescription={props.ScholarshipDescription}
              ScholarshipName1={props.ScholarshipName1}
              ScholarshipEligibilCriteria1={props.ScholarshipEligibilCriteria1}
              ScholarshipAward1={props.ScholarshipAward1}
              ScholarshipName2={props.ScholarshipName2}
              ScholarshipEligibilCriteria2={props.ScholarshipEligibilCriteria2}
              ScholarshipAward2={props.ScholarshipAward2}
              ScholarshipName3={props.ScholarshipName3}
              ScholarshipEligibilCriteria3={props.ScholarshipEligibilCriteria3}
              ScholarshipAward3={props.ScholarshipAward3}
              ScholarshipName4={props.ScholarshipName4}
              ScholarshipEligibilCriteria4={props.ScholarshipEligibilCriteria4}
              ScholarshipAward4={props.ScholarshipAward4}
              ScholarshipName5={props.ScholarshipName5}
              ScholarshipEligibilCriteria5={props.ScholarshipEligibilCriteria5}
              ScholarshipAward5={props.ScholarshipAward5}
              ScholarshipName6={props.ScholarshipName6}
              ScholarshipEligibilCriteria6={props.ScholarshipEligibilCriteria6}
              ScholarshipAward6={props.ScholarshipAward6}
              ScholarshipName7={props.ScholarshipName7}
              ScholarshipEligibilCriteria7={props.ScholarshipEligibilCriteria7}
              ScholarshipAward7={props.ScholarshipAward7}
              ScholarshipName8={props.ScholarshipName8}
              ScholarshipEligibilCriteria8={props.ScholarshipEligibilCriteria8}
              ScholarshipAward8={props.ScholarshipAward8}
              ScholarshipName9={props.ScholarshipName9}
              ScholarshipEligibilCriteria9={props.ScholarshipEligibilCriteria9}
              ScholarshipAward9={props.ScholarshipAward9}
              ScholarshipName10={props.ScholarshipName10}
              ScholarshipEligibilCriteria10={
                props.ScholarshipEligibilCriteria10
              }
              ScholarshipAward10={props.ScholarshipAward10}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
            <Facilities
              CollegeName={props.CollegeName}
              CollegeFacilitiesInfo={props.CollegeFacilitiesInfo}
              collegeHighlights={props.collegeHighlights}
              CampusFacility1={props.CampusFacility1}
              CampusFacility1PhotoURL={props.CampusFacility1PhotoURL}
              CampusFacility1Paragraph={props.CampusFacility1Paragraph}
              CampusFacility2={props.CampusFacility2}
              CampusFacility2PhotoURL={props.CampusFacility2PhotoURL}
              CampusFacility2Paragraph={props.CampusFacility2Paragraph}
              CampusFacility3={props.CampusFacility3}
              CampusFacility3PhotoURL={props.CampusFacility3PhotoURL}
              CampusFacility3Paragraph={props.CampusFacility3Paragraph}
              CampusFacility4={props.CampusFacility4}
              CampusFacility4PhotoURL={props.CampusFacility4PhotoURL}
              CampusFacility4Paragraph={props.CampusFacility4Paragraph}
              CampusFacility5={props.CampusFacility5}
              CampusFacility5PhotoURL={props.CampusFacility5PhotoURL}
              CampusFacility5Paragraph={props.CampusFacility5Paragraph}
              CampusFacility6={props.CampusFacility6}
              CampusFacility6PhotoURL={props.CampusFacility6PhotoURL}
              CampusFacility6Paragraph={props.CampusFacility6Paragraph}
              CampusFacility7={props.CampusFacility7}
              CampusFacility7PhotoURL={props.CampusFacility7PhotoURL}
              CampusFacility7Paragraph={props.CampusFacility7Paragraph}
              HostelParagraph={props.HostelParagraph}
              CollegeHostelFacility1={props.CollegeHostelFacility1}
              CollegeHostelFacility2={props.CollegeHostelFacility2}
              CollegeHostelFacility3={props.CollegeHostelFacility3}
              CollegeHostelFacility4={props.CollegeHostelFacility4}
              CollegeCautionFees={props.CollegeCautionFees}
              totalhostelfee={props.totalhostelfee}
              hosteldislikereview1={props.hosteldislikereview1}
              hosteldislikereview2={props.hosteldislikereview2}
              hosteldislikereview3={props.hosteldislikereview3}
              hosteldislikereview4={props.hosteldislikereview4}
              hostellikereview1={props.hostellikereview1}
              hostellikereview2={props.hostellikereview2}
              hostellikereview3={props.hostellikereview3}
              hostellikereview4={props.hostellikereview4}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
            <FAQ
              FAQquestion1={props.FAQquestion1}
              FAQAns1={props.FAQAns1}
              FAQquestion2={props.FAQquestion2}
              FAQAns2={props.FAQAns2}
              FAQquestion3={props.FAQquestion3}
              FAQAns3={props.FAQAns3}
              FAQquestion4={props.FAQquestion4}
              FAQAns4={props.FAQAns4}
              FAQquestion5={props.FAQquestion5}
              FAQAns5={props.FAQAns5}
              FAQquestion6={props.FAQquestion6}
              FAQAns6={props.FAQAns6}
              FAQquestion7={props.FAQquestion7}
              FAQAns7={props.FAQAns7}
              FAQquestion8={props.FAQquestion8}
              FAQAns8={props.FAQAns8}
              FAQquestion9={props.FAQquestion9}
              FAQAns9={props.FAQAns9}
              FAQquestion10={props.FAQquestion10}
              FAQAns10={props.FAQAns10}
              FAQquestion11={props.FAQquestion11}
              FAQAns11={props.FAQAns11}
              FAQquestion12={props.FAQquestion12}
              FAQAns12={props.FAQAns12}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "coursesFees" && (
          <section>
            <CourseandFee
              CollegeName={props.CollegeName}
              courses={props.courses}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}
        {activeTab === "SeatIntakeTable" && (
          <section>
            <SeatIntakeTable
              CollegeName={props.CollegeName}
              courses={props.courses}
            />
          </section>
        )}

        {activeTab === "distanceEducation" && (
          <section>
            <DistanceEducation
              CollegeName={props.CollegeName}
              DistanceCourseName1={props.DistanceCourseName1}
              DistanceCourseFee1={props.DistanceCourseFee1}
              DistanceEligiblity1={props.DistanceEligiblity1}
              DistanceApllicationdate1={props.DistanceApllicationdate1}
              DistanceCourseName2={props.DistanceCourseName2}
              DistanceCourseFee2={props.DistanceCourseFee2}
              DistanceEligiblity2={props.DistanceEligiblity2}
              DistanceApllicationdate2={props.DistanceApllicationdate2}
              DistanceCourseName3={props.DistanceCourseName3}
              DistanceCourseFee3={props.DistanceCourseFee3}
              DistanceEligiblity3={props.DistanceEligiblity3}
              DistanceApllicationdate3={props.DistanceApllicationdate3}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "reviews" && (
          <section>
            <Review
              collegeId={slug}
              collegeName={props.CollegeName}
            />
            
          </section>
        )}

        {activeTab === "department" && (
          <section>
            <Department
              CollegeName={props.CollegeName}
              DepartmentName1={props.DepartmentName1}
              DepartmentName1Location={props.DepartmentName1Location}
              CoursesinDepartment1={props.CoursesinDepartment1}
              DepartmentFees1={props.DepartmentFees1}
              Question1={props.Question1}
              Answer1={props.Answer1}
              Question2={props.Question2}
              Answer2={props.Answer2}
              Question3={props.Question3}
              Answer3={props.Answer3}
              Question4={props.Question4}
              Answer4={props.Answer4}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "placement" && (
          <section>
            <Placement
              CollegeName={props.CollegeName}
              Placementyear={props.Placementyear}
              PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1={
                props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1
              }
              PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2={
                props.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2
              }
              Placementhighestpackagelist={props.Placementhighestpackagelist}
              PlacementAveragepackage={props.PlacementAveragepackage}
              PlacementTopRecruiters={props.PlacementTopRecruiters}
              PlacementCompanyName1={props.PlacementCompanyName1}
              PlacementHighestPackage1={props.PlacementHighestPackage1}
              PlacementSector1={props.PlacementSector1}
              PlacementDesignation1={props.PlacementDesignation1}
              PlacementCompanyName2={props.PlacementCompanyName2}
              PlacementHighestPackage2={props.PlacementHighestPackage2}
              PlacementSector2={props.PlacementSector2}
              PlacementDesignation2={props.PlacementDesignation2}
              PlacementCompanyName3={props.PlacementCompanyName3}
              PlacementHighestPackage3={props.PlacementHighestPackage3}
              PlacementSector3={props.PlacementSector3}
              PlacementDesignation3={props.PlacementDesignation3}
              PlacementCompanyName4={props.PlacementCompanyName4}
              PlacementHighestPackage4={props.PlacementHighestPackage4}
              PlacementSector4={props.PlacementSector4}
              PlacementDesignation4={props.PlacementDesignation4}
              PlacementCompanyName5={props.PlacementCompanyName5}
              PlacementHighestPackage5={props.PlacementHighestPackage5}
              PlacementSector5={props.PlacementSector5}
              PlacementDesignation5={props.PlacementDesignation5}
              PlacementCompanyName6={props.PlacementCompanyName6}
              PlacementHighestPackage6={props.PlacementHighestPackage6}
              PlacementSector6={props.PlacementSector6}
              PlacementDesignation6={props.PlacementDesignation6}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "cutoff" && (
          <section>
            <Cutoff
              ManagementCourseName={props.ManagementCourseName}
              managementHeaderName1={props.managementHeaderName1}
              managementheadernameCutoff1={props.managementheadernameCutoff1}
              courses={props.courses}
              CollegeName={props.CollegeName}
              CutoffTopic={props.CutoffTopic}
              CutoffAboutInfo={props.CutoffAboutInfo}
              CutoffAboutExam={props.CutoffAboutExam}
              CutoffAcademicProgramName1={props.CutoffAcademicProgramName1}
              CutoffAcademicOpeningranke1={props.CutoffAcademicOpeningranke1}
              cutoffAcademicClossingrank1={props.cutoffAcademicClossingrank1}
              CutoffAcademicProgramName2={props.CutoffAcademicProgramName2}
              CutoffAcademicOpeningranke2={props.CutoffAcademicOpeningranke2}
              cutoffAcademicClossingrank2={props.cutoffAcademicClossingrank2}
              CutoffAcademicProgramName3={props.CutoffAcademicProgramName3}
              CutoffAcademicOpeningranke3={props.CutoffAcademicOpeningranke3}
              cutoffAcademicClossingrank3={props.cutoffAcademicClossingrank3}
              CutoffAcademicProgramName4={props.CutoffAcademicProgramName4}
              CutoffAcademicOpeningranke4={props.CutoffAcademicOpeningranke4}
              cutoffAcademicClossingrank4={props.cutoffAcademicClossingrank4}
              CutoffExamyear1={props.CutoffExamyear1}
              CutoffExamyear2={props.CutoffExamyear2}
              CutoffCourses1={props.CutoffCourses1}
              CutoffCourcesRank1={props.CutoffCourcesRank1}
              CutoffCourses2={props.CutoffCourses2}
              CutoffCourcesRank2={props.CutoffCourcesRank2}
              CutoffCourses3={props.CutoffCourses3}
              CutoffCourcesRank3={props.CutoffCourcesRank3}
              CutoffCourses4={props.CutoffCourses4}
              CutoffCourcesRank4={props.CutoffCourcesRank4}
              CutoffCourses5={props.CutoffCourses5}
              CutoffCourcesRank5={props.CutoffCourcesRank5}
              CutoffCoursesName1={props.CutoffCoursesName1}
              CutoffCourses1Round1={props.CutoffCourses1Round1}
              CutoffCourses1Round2={props.CutoffCourses1Round2}
              CutoffCourses1Round3={props.CutoffCourses1Round3}
              CutoffCourses1Round4={props.CutoffCourses1Round4}
              CutoffCourses1Round5={props.CutoffCourses1Round5}
              CutoffCourses1Round6={props.CutoffCourses1Round6}
              CutoffCoursesName2={props.CutoffCoursesName2}
              CutoffCourses2Round1={props.CutoffCourses2Round1}
              CutoffCourses2Round2={props.CutoffCourses2Round2}
              CutoffCourses2Round3={props.CutoffCourses2Round3}
              CutoffCourses2Round4={props.CutoffCourses2Round4}
              CutoffCourses2Round5={props.CutoffCourses2Round5}
              CutoffCourses2Round6={props.CutoffCourses2Round6}
              CutoffCoursesName3={props.CutoffCoursesName3}
              CutoffCourses3Round1={props.CutoffCourses3Round1}
              CutoffCourses3Round2={props.CutoffCourses3Round2}
              CutoffCourses3Round3={props.CutoffCourses3Round3}
              CutoffCourses3Round4={props.CutoffCourses3Round4}
              CutoffCourses3Round5={props.CutoffCourses3Round5}
              CutoffCourses3Round6={props.CutoffCourses3Round6}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "Ranking" && (
          <section>
            <Ranking
              CollegeName={props.CollegeName}
              RankingYear={props.RankingYear}
              RankingInfo={props.RankingInfo}
              RankingWeekRankingName={props.RankingWeekRankingName}
              RankingDescriptionHeader={props.RankingDescriptionHeader}
              RankingWeekDescription1={props.RankingWeekDescription1}
              RankingDescription2={props.RankingDescription2}
              RankingWeekStream1={props.RankingWeekStream1}
              Ranking1Week2024={props.Ranking1Week2024}
              Ranking1Week2023={props.Ranking1Week2023}
              Ranking1Week2022={props.Ranking1Week2022}
              RankingWeekStream2={props.RankingWeekStream2}
              Ranking2Week2024={props.Ranking2Week2024}
              Ranking2Week2023={props.Ranking2Week2023}
              Ranking2Week2022={props.Ranking2Week2022}
              RankingNIRFRankingName={props.RankingNIRFRankingName}
              RankingNIRFStream1={props.RankingNIRFStream1}
              Ranking1NIRF2024={props.Ranking1NIRF2024}
              Ranking1NIRF2023={props.Ranking1NIRF2023}
              Ranking1NIRF2022={props.Ranking1NIRF2022}
              RankingNIRFStream2={props.RankingNIRFStream2}
              Ranking2NIRF2024={props.Ranking2NIRF2024}
              Ranking2NIRF2023={props.Ranking2NIRF2023}
              Ranking2NIRF2022={props.Ranking2NIRF2022}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "scholarship" && (
          <section>
            <Scholarship
              CollegeName={props.CollegeName}
              ScholarshipDescription={props.ScholarshipDescription}
              ScholarshipName1={props.ScholarshipName1}
              ScholarshipEligibilCriteria1={props.ScholarshipEligibilCriteria1}
              ScholarshipAward1={props.ScholarshipAward1}
              ScholarshipName2={props.ScholarshipName2}
              ScholarshipEligibilCriteria2={props.ScholarshipEligibilCriteria2}
              ScholarshipAward2={props.ScholarshipAward2}
              ScholarshipName3={props.ScholarshipName3}
              ScholarshipEligibilCriteria3={props.ScholarshipEligibilCriteria3}
              ScholarshipAward3={props.ScholarshipAward3}
              ScholarshipName4={props.ScholarshipName4}
              ScholarshipEligibilCriteria4={props.ScholarshipEligibilCriteria4}
              ScholarshipAward4={props.ScholarshipAward4}
              ScholarshipName5={props.ScholarshipName5}
              ScholarshipEligibilCriteria5={props.ScholarshipEligibilCriteria5}
              ScholarshipAward5={props.ScholarshipAward5}
              ScholarshipName6={props.ScholarshipName6}
              ScholarshipEligibilCriteria6={props.ScholarshipEligibilCriteria6}
              ScholarshipAward6={props.ScholarshipAward6}
              ScholarshipName7={props.ScholarshipName7}
              ScholarshipEligibilCriteria7={props.ScholarshipEligibilCriteria7}
              ScholarshipAward7={props.ScholarshipAward7}
              ScholarshipName8={props.ScholarshipName8}
              ScholarshipEligibilCriteria8={props.ScholarshipEligibilCriteria8}
              ScholarshipAward8={props.ScholarshipAward8}
              ScholarshipName9={props.ScholarshipName9}
              ScholarshipEligibilCriteria9={props.ScholarshipEligibilCriteria9}
              ScholarshipAward9={props.ScholarshipAward9}
              ScholarshipName10={props.ScholarshipName10}
              ScholarshipEligibilCriteria10={
                props.ScholarshipEligibilCriteria10
              }
              ScholarshipAward10={props.ScholarshipAward10}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}

        {activeTab === "Facilities" && (
          <section>
            <Facilities
              CollegeName={props.CollegeName}
              CollegeFacilitiesInfo={props.CollegeFacilitiesInfo}
              collegeHighlights={props.collegeHighlights}
              CampusFacility1={props.CampusFacility1}
              CampusFacility1PhotoURL={props.CampusFacility1PhotoURL}
              CampusFacility1Paragraph={props.CampusFacility1Paragraph}
              CampusFacility2={props.CampusFacility2}
              CampusFacility2PhotoURL={props.CampusFacility2PhotoURL}
              CampusFacility2Paragraph={props.CampusFacility2Paragraph}
              CampusFacility3={props.CampusFacility3}
              CampusFacility3PhotoURL={props.CampusFacility3PhotoURL}
              CampusFacility3Paragraph={props.CampusFacility3Paragraph}
              CampusFacility4={props.CampusFacility4}
              CampusFacility4PhotoURL={props.CampusFacility4PhotoURL}
              CampusFacility4Paragraph={props.CampusFacility4Paragraph}
              CampusFacility5={props.CampusFacility5}
              CampusFacility5PhotoURL={props.CampusFacility5PhotoURL}
              CampusFacility5Paragraph={props.CampusFacility5Paragraph}
              CampusFacility6={props.CampusFacility6}
              CampusFacility6PhotoURL={props.CampusFacility6PhotoURL}
              CampusFacility6Paragraph={props.CampusFacility6Paragraph}
              CampusFacility7={props.CampusFacility7}
              CampusFacility7PhotoURL={props.CampusFacility7PhotoURL}
              CampusFacility7Paragraph={props.CampusFacility7Paragraph}
              HostelParagraph={props.HostelParagraph}
              CollegeHostelFacility1={props.CollegeHostelFacility1}
              CollegeHostelFacility2={props.CollegeHostelFacility2}
              CollegeHostelFacility3={props.CollegeHostelFacility3}
              CollegeHostelFacility4={props.CollegeHostelFacility4}
              CollegeCautionFees={props.CollegeCautionFees}
              totalhostelfee={props.totalhostelfee}
              hosteldislikereview1={props.hosteldislikereview1}
              hosteldislikereview2={props.hosteldislikereview2}
              hosteldislikereview3={props.hosteldislikereview3}
              hosteldislikereview4={props.hosteldislikereview4}
              hostellikereview1={props.hostellikereview1}
              hostellikereview2={props.hostellikereview2}
              hostellikereview3={props.hostellikereview3}
              hostellikereview4={props.hostellikereview4}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}
        {activeTab === "FAQ" && (
          <section>
            <FAQ
              FAQquestion1={props.FAQquestion1}
              FAQAns1={props.FAQAns1}
              FAQquestion2={props.FAQquestion2}
              FAQAns2={props.FAQAns2}
              FAQquestion3={props.FAQquestion3}
              FAQAns3={props.FAQAns3}
              FAQquestion4={props.FAQquestion4}
              FAQAns4={props.FAQAns4}
              FAQquestion5={props.FAQquestion5}
              FAQAns5={props.FAQAns5}
              FAQquestion6={props.FAQquestion6}
              FAQAns6={props.FAQAns6}
              FAQquestion7={props.FAQquestion7}
              FAQAns7={props.FAQAns7}
              FAQquestion8={props.FAQquestion8}
              FAQAns8={props.FAQAns8}
              FAQquestion9={props.FAQquestion9}
              FAQAns9={props.FAQAns9}
              FAQquestion10={props.FAQquestion10}
              FAQAns10={props.FAQAns10}
              FAQquestion11={props.FAQquestion11}
              FAQAns11={props.FAQAns11}
              FAQquestion12={props.FAQquestion12}
              FAQAns12={props.FAQAns12}
              applynowlink={props.applynowlink}
              brochurelink={props.brochurelink}
              SidebarAdvertiseNameVideos1={props.SidebarAdvertiseNameVideos1}
              SidebarAdvertiseVideosSction1={
                props.SidebarAdvertiseVideosSction1
              }
              SidebarAdvertiseVideosSction2={props.SidebarAdvertiseNameVideos2}
              SidebarAdvertiseNameVideos2={props.SidebarAdvertiseVideosSction2}
            />
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-sm text-gray-500">
        Do you think the data is wrong?{" "}
        <button className="text-blue-500 underline">Report Here</button>
      </footer>
    </div>
  );
};

export default ClickCollege;
