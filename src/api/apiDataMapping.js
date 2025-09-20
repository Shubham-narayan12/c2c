/**
 * API Data Mapping Utility
 * 
 * This file contains utility functions to help map API response data 
 * to the component prop structures expected by various components.
 */

/**
 * Maps API response data to component props for all components
 * @param {Object} apiData - Raw API response data
 * @returns {Object} - Mapped data for components
 */
export const mapApiDataToComponentProps = (apiData) => {
  if (!apiData) return null;
  
  return {
    // Common fields used by multiple components
    CollegeName: apiData.name,
    CollegeLocation: apiData.location,
    slug: apiData.slug,
    LogoLink: apiData.logo_link,
    collegeRank: apiData.college_rank,
    rankBasis: apiData.rank_basis,
    applynowlink: apiData.applynowlink || apiData.brochurelink,
    brochurelink: apiData.brochurelink,
    
    // Course data
    courses: apiData.courses || [],
    
    // About tab
    CollegeInfoNewThings: apiData.clg_info,
    AboutCollege: apiData.abt_clg,
    AboutCollegeMore: apiData.abt_clg_more,
    
    // Placement data
    Placementyear: apiData.Placementyear,
    PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1: 
      apiData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters1,
    PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2: 
      apiData.PlacementDescriptionaboutHighestPackageAveragePackageTopRecruiters2,
    Placementhighestpackagelist: apiData.Placementhighestpackagelist,
    PlacementAveragepackage: apiData.PlacementAveragepackage,
    PlacementTopRecruiters: apiData.PlacementTopRecruiters,
    
    // Placement companies
    PlacementCompanyName1: apiData.PlacementCompanyName1,
    PlacementHighestPackage1: apiData.PlacementHighestPackage1,
    PlacementSector1: apiData.PlacementSector1,
    PlacementDesignation1: apiData.PlacementDesignation1,
    PlacementCompanyName2: apiData.PlacementCompanyName2,
    PlacementHighestPackage2: apiData.PlacementHighestPackage2,
    PlacementSector2: apiData.PlacementSector2,
    PlacementDesignation2: apiData.PlacementDesignation2,
    PlacementCompanyName3: apiData.PlacementCompanyName3,
    PlacementHighestPackage3: apiData.PlacementHighestPackage3,
    PlacementSector3: apiData.PlacementSector3,
    PlacementDesignation3: apiData.PlacementDesignation3,
    PlacementCompanyName4: apiData.PlacementCompanyName4,
    PlacementHighestPackage4: apiData.PlacementHighestPackage4,
    PlacementSector4: apiData.PlacementSector4,
    PlacementDesignation4: apiData.PlacementDesignation4,
    PlacementCompanyName5: apiData.PlacementCompanyName5,
    PlacementHighestPackage5: apiData.PlacementHighestPackage5,
    PlacementSector5: apiData.PlacementSector5,
    PlacementDesignation5: apiData.PlacementDesignation5,
    PlacementCompanyName6: apiData.PlacementCompanyName6,
    PlacementHighestPackage6: apiData.PlacementHighestPackage6,
    PlacementSector6: apiData.PlacementSector6,
    PlacementDesignation6: apiData.PlacementDesignation6,
    
    // Cutoff data
    CutoffTopic: apiData.CutoffTopic,
    CutoffAboutInfo: apiData.CutoffAboutInfo,
    CutoffAboutExam: apiData.CutoffAboutExam,
    
    // Ranking data
    RankingYear: apiData.rankingYear,
    RankingInfo: apiData.rankingInfo,
    RankingDescriptionHeader: apiData.rankingDescriptionHeader,
    RankingWeekRankingName: apiData.rankingWeekRankingName,
    RankingWeekDescription1: apiData.rankingWeekDescription1,
    RankingDescription2: apiData.rankingDescription2,
    RankingWeekStream1: apiData.rankingWeekStream1,
    Ranking1Week2024: apiData.ranking1Week2024,
    Ranking1Week2023: apiData.ranking1Week2023,
    Ranking1Week2022: apiData.ranking1Week2022,
    RankingWeekStream2: apiData.rankingWeekStream2,
    Ranking2Week2024: apiData.ranking2Week2024,
    Ranking2Week2023: apiData.ranking2Week2023,
    Ranking2Week2022: apiData.ranking2Week2022,
    RankingNIRFRankingName: apiData.rankingNIRFRankingName,
    RankingNIRFStream1: apiData.rankingNIRFStream1,
    Ranking1NIRF2024: apiData.ranking1NIRF2024,
    Ranking1NIRF2023: apiData.ranking1NIRF2023,
    Ranking1NIRF2022: apiData.ranking1NIRF2022,
    RankingNIRFStream2: apiData.rankingNIRFStream2,
    Ranking2NIRF2024: apiData.ranking2NIRF2024,
    Ranking2NIRF2023: apiData.ranking2NIRF2023,
    Ranking2NIRF2022: apiData.ranking2NIRF2022,
    
    // Facilities data
    CollegeFacilitiesInfo: apiData.CollegeFacilitiesInfo,
    collegeHighlights: apiData.collegeHighlights,
    CampusFacility1: apiData.CampusFacility1,
    CampusFacility1PhotoURL: apiData.CampusFacility1PhotoURL,
    CampusFacility1Paragraph: apiData.CampusFacility1Paragraph,
    CampusFacility2: apiData.CampusFacility2,
    CampusFacility2PhotoURL: apiData.CampusFacility2PhotoURL,
    CampusFacility2Paragraph: apiData.CampusFacility2Paragraph,
    CampusFacility3: apiData.CampusFacility3,
    CampusFacility3PhotoURL: apiData.CampusFacility3PhotoURL,
    CampusFacility3Paragraph: apiData.CampusFacility3Paragraph,
    CampusFacility4: apiData.CampusFacility4,
    CampusFacility4PhotoURL: apiData.CampusFacility4PhotoURL,
    CampusFacility4Paragraph: apiData.CampusFacility4Paragraph,
    CampusFacility5: apiData.CampusFacility5,
    CampusFacility5PhotoURL: apiData.CampusFacility5PhotoURL,
    CampusFacility5Paragraph: apiData.CampusFacility5Paragraph,
    CampusFacility6: apiData.CampusFacility6,
    CampusFacility6PhotoURL: apiData.CampusFacility6PhotoURL,
    CampusFacility6Paragraph: apiData.CampusFacility6Paragraph,
    CampusFacility7: apiData.CampusFacility7,
    CampusFacility7PhotoURL: apiData.CampusFacility7PhotoURL,
    CampusFacility7Paragraph: apiData.CampusFacility7Paragraph,
    
    // Hostel data
    HostelParagraph: apiData.HostelParagraph,
    CollegeHostelFacility1: apiData.CollegeHostelFacility1,
    CollegeHostelFacility2: apiData.CollegeHostelFacility2,
    CollegeHostelFacility3: apiData.CollegeHostelFacility3,
    CollegeHostelFacility4: apiData.CollegeHostelFacility4,
    CollegeCautionFees: apiData.CollegeCautionFees,
    totalhostelfee: apiData.totalhostelfee,
    hosteldislikereview1: apiData.hosteldislikereview1,
    hosteldislikereview2: apiData.hosteldislikereview2,
    hosteldislikereview3: apiData.hosteldislikereview3,
    hosteldislikereview4: apiData.hosteldislikereview4,
    hostellikereview1: apiData.hostellikereview1,
    hostellikereview2: apiData.hostellikereview2,
    hostellikereview3: apiData.hostellikereview3,
    hostellikereview4: apiData.hostellikereview4,
    
    // Reviews data
    ReviewLike1: apiData.reviewLike1,
    ReviewLike2: apiData.reviewLike2,
    ReviewLike3: apiData.reviewLike3,
    ReviewLike4: apiData.reviewLike4,
    ReviewDilike1: apiData.reviewDislike1,
    ReviewDilike2: apiData.reviewDislike2,
    ReviewDilike3: apiData.reviewDislike3,
    ReviewDilike4: apiData.reviewDislike4,
    
    // FAQ data
    FAQquestion1: apiData.FAQquestion1,
    FAQAns1: apiData.FAQAns1,
    FAQquestion2: apiData.FAQquestion2,
    FAQAns2: apiData.FAQAns2,
    FAQquestion3: apiData.FAQquestion3,
    FAQAns3: apiData.FAQAns3,
    FAQquestion4: apiData.FAQquestion4,
    FAQAns4: apiData.FAQAns4,
    FAQquestion5: apiData.FAQquestion5,
    FAQAns5: apiData.FAQAns5,
    FAQquestion6: apiData.FAQquestion6,
    FAQAns6: apiData.FAQAns6,
    FAQquestion7: apiData.FAQquestion7,
    FAQAns7: apiData.FAQAns7,
    FAQquestion8: apiData.FAQquestion8,
    FAQAns8: apiData.FAQAns8,
    FAQquestion9: apiData.FAQquestion9,
    FAQAns9: apiData.FAQAns9,
    FAQquestion10: apiData.FAQquestion10,
    FAQAns10: apiData.FAQAns10,
    FAQquestion11: apiData.FAQquestion11,
    FAQAns11: apiData.FAQAns11,
    FAQquestion12: apiData.FAQquestion12,
    FAQAns12: apiData.FAQAns12,
    
    // Department data
    DepartmentName1: apiData.DepartmentName1,
    DepartmentName1Location: apiData.DepartmentName1Location,
    CoursesinDepartment1: apiData.CoursesinDepartment1,
    DepartmentFees1: apiData.DepartmentFees1,
    Question1: apiData.Question1,
    Answer1: apiData.Answer1,
    Question2: apiData.Question2,
    Answer2: apiData.Answer2,
    Question3: apiData.Question3,
    Answer3: apiData.Answer3,
    Question4: apiData.Question4,
    Answer4: apiData.Answer4,
    
    // Scholarship data
    ScholarshipName1: apiData.scholarshipName1,
    ScholarshipEligibilCriteria1: apiData.scholarshipEligibilCriteria1,
    ScholarshipAward1: apiData.scholarshipAward1,
    ScholarshipName2: apiData.scholarshipName2,
    ScholarshipEligibilCriteria2: apiData.scholarshipEligibilCriteria2,
    ScholarshipAward2: apiData.scholarshipAward2,
    ScholarshipName3: apiData.scholarshipName3,
    ScholarshipEligibilCriteria3: apiData.scholarshipEligibilCriteria3,
    ScholarshipAward3: apiData.scholarshipAward3,
    ScholarshipName4: apiData.scholarshipName4,
    ScholarshipEligibilCriteria4: apiData.scholarshipEligibilCriteria4,
    ScholarshipAward4: apiData.scholarshipAward4,
    ScholarshipDescription: apiData.scholarshipDescription,
    
    // Management specific fields
    ManagementCourseName: apiData.managementHeaderName1,
    managementHeaderName1: apiData.managementHeaderName1,
    managementheadernameCutoff1: apiData.managementheadernameCutoff1,
    
    // Additional sidebar data
    SidebarAdvertiseNameVideos1: apiData.SidebarAdvertiseNameVideos1 || '',
    SidebarAdvertiseVideosSction1: apiData.SidebarAdvertiseVideosSction1 || '',
    SidebarAdvertiseVideosSction2: apiData.SidebarAdvertiseVideosSction2 || '',
    SidebarAdvertiseNameVideos2: apiData.SidebarAdvertiseNameVideos2 || '',
  };
};

/**
 * Updates the CollegeDataProvider component to use the mapping function
 * This ensures all child components receive properly mapped data
 */
export const updateCollegeDataProvider = () => {
  // This is just documentation - the actual implementation is in CollegeDataProvider.jsx
  console.info('CollegeDataProvider should import and use mapApiDataToComponentProps function');
};