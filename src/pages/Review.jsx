import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FaStar, FaThumbsUp, FaThumbsDown, FaFlag, FaGraduationCap, FaCalendarAlt, FaCheck } from 'react-icons/fa';

// Helper components with PropTypes
const RatingBarComponent = ({ percentage, count, stars }) => (
  <div className="flex items-center mb-1">
    <div className="w-10 text-sm text-right mr-2">{stars} ★</div>
    <div className="w-64 bg-gray-200 rounded-full h-2.5 mr-2">
      <div 
        className="bg-[#ab0c2f] h-2.5 rounded-full" 
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
    <span className="text-sm text-gray-500">{count}</span>
  </div>
);

RatingBarComponent.propTypes = {
  percentage: PropTypes.number.isRequired,
  count: PropTypes.number.isRequired,
  stars: PropTypes.number.isRequired
};

const StatBarComponent = ({ label, value }) => (
  <div className="mb-3">
    <div className="flex justify-between text-sm mb-1">
      <span>{label}</span>
      <span>{value.toFixed(1)}/5</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-1.5">
      <div 
        className="bg-[#ab0c2f] h-1.5 rounded-full" 
        style={{ width: `${(value / 5) * 100}%` }}
      ></div>
    </div>
  </div>
);

StatBarComponent.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired
};

const RatingInputComponent = ({ category, label, handleRatingChange, newReview }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => handleRatingChange(category, value)}
          className={`w-8 h-8 rounded-full ${
            newReview[category] >= value ? 'bg-[#ab0c2f] text-white' : 'bg-gray-200'
          }`}
        >
          {value}
        </button>
      ))}
    </div>
  </div>
);

RatingInputComponent.propTypes = {
  category: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  handleRatingChange: PropTypes.func.isRequired,
  newReview: PropTypes.object.isRequired
};

const Review = (props) => {
  // Support both direct props and collegeData prop
  const collegeData = props.collegeData || props;
  
  // Extract properties with camelCase/PascalCase support
  const collegeId = collegeData.collegeId || collegeData.CollegeId;
  const CollegeName = collegeData.name || collegeData.CollegeName; 
  const slug = collegeData.slug;
  const ReviewLike1 = collegeData.reviewLike1 || collegeData.ReviewLike1;
  const ReviewLike2 = collegeData.reviewLike2 || collegeData.ReviewLike2;
  const ReviewLike3 = collegeData.reviewLike3 || collegeData.ReviewLike3;
  const ReviewLike4 = collegeData.reviewLike4 || collegeData.ReviewLike4;
  const ReviewDilike1 = collegeData.reviewDislike1 || collegeData.ReviewDilike1;
  const ReviewDilike2 = collegeData.reviewDislike2 || collegeData.ReviewDilike2;
  const ReviewDilike3 = collegeData.reviewDislike3 || collegeData.ReviewDilike3;
  const ReviewDilike4 = collegeData.reviewDislike4 || collegeData.ReviewDilike4;
  const applynowlink = collegeData.applyNowLink || collegeData.applynowlink;
  const brochurelink = collegeData.brochureLink || collegeData.brochurelink;
  const SidebarAdvertiseNameVideos1 = collegeData.sidebarAdvertiseNameVideos1 || collegeData.SidebarAdvertiseNameVideos1;
  const SidebarAdvertiseVideosSction1 = collegeData.sidebarAdvertiseVideosSction1 || collegeData.SidebarAdvertiseVideosSction1;
  const SidebarAdvertiseVideosSction2 = collegeData.sidebarAdvertiseVideosSction2 || collegeData.SidebarAdvertiseVideosSction2;
  const SidebarAdvertiseNameVideos2 = collegeData.sidebarAdvertiseNameVideos2 || collegeData.SidebarAdvertiseNameVideos2;
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [ratingCounts, setRatingCounts] = useState({1: 0, 2: 0, 3: 0, 4: 0, 5: 0});
  const [overallStats, setOverallStats] = useState({
    placement: 0,
    infrastructure: 0,
    faculty: 0,
    courseContent: 0,
    value: 0,
    socialLife: 0
  });
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    content: '',
    placement: 0,
    infrastructure: 0,
    faculty: 0,
    courseContent: 0,
    value: 0,
    socialLife: 0,
    course: '',
    batch: '',
  });

  // Mock data - in a real app, you would fetch from an API
  useEffect(() => {
    const mockReviews = [
      {
        id: 1,
        userName: "Rahul Sharma",
        userImage: "https://randomuser.me/api/portraits/men/32.jpg",
        isVerified: true,
        rating: 4.5,
        title: "Great learning experience!",
        content: "I completed my MBA from this college in 2024. The faculty is excellent and the campus infrastructure is world-class. The placement cell did a commendable job in getting me placed at a top firm with a good package. I particularly enjoyed the practical approach to learning and the case study method used in most courses.",
        course: "MBA",
        batch: "2022-2024",
        date: "August 10, 2025",
        placement: 5,
        infrastructure: 4,
        faculty: 5,
        courseContent: 4,
        value: 4,
        socialLife: 4,
        helpful: 24,
        notHelpful: 3,
        replies: [
          {
            id: 101,
            from: "College Representative",
            content: "Thank you for your positive feedback! We're glad to hear about your experience. We continually strive to improve our academic standards and campus facilities.",
            date: "August 15, 2025",
            isOfficial: true
          }
        ]
      },
      {
        id: 2,
        userName: "Priya Patel",
        userImage: "https://randomuser.me/api/portraits/women/44.jpg",
        isVerified: true,
        rating: 3,
        title: "Decent education but needs improvement in certain areas",
        content: "The academic curriculum is good, but I felt the practical exposure was somewhat limited. The faculty is knowledgeable, but teaching methods need to be updated. Campus facilities are decent but could be better maintained. Placement opportunities were average for my batch. The college has potential but needs to work on industry connections and modernizing their approach.",
        course: "BBA",
        batch: "2021-2024",
        date: "July 25, 2025",
        placement: 3,
        infrastructure: 3,
        faculty: 4,
        courseContent: 4,
        value: 3,
        socialLife: 3,
        helpful: 18,
        notHelpful: 2,
        replies: []
      },
      {
        id: 3,
        userName: "Aditya Kumar",
        userImage: "https://randomuser.me/api/portraits/men/67.jpg",
        isVerified: true,
        rating: 5,
        title: "Transformed my career prospects!",
        content: "Joining this college for my postgraduate studies was one of the best decisions I've made. The rigorous curriculum, combined with excellent faculty guidance, prepared me well for the industry. The college has strong industry connections, which helped in getting internships and eventually a great job. Campus life is vibrant with numerous clubs and activities. The alumni network is also very supportive. I highly recommend this institution to anyone serious about their career.",
        course: "MBA (Finance)",
        batch: "2023-2025",
        date: "September 2, 2025",
        placement: 5,
        infrastructure: 5,
        faculty: 5,
        courseContent: 5,
        value: 5,
        socialLife: 5,
        helpful: 32,
        notHelpful: 1,
        replies: []
      },
      {
        id: 4,
        userName: "Meera Singh",
        userImage: "https://randomuser.me/api/portraits/women/22.jpg",
        isVerified: false,
        rating: 2,
        title: "Disappointing experience overall",
        content: "I expected much more from such a reputed college. The infrastructure is outdated, and many facilities mentioned during admission were not available. Some faculty members were excellent, but others seemed disinterested. The placement process was chaotic, and many students didn't get opportunities matching their qualifications. The fees are quite high compared to the value provided. I would advise prospective students to research thoroughly before joining.",
        course: "BBA",
        batch: "2022-2025",
        date: "August 28, 2025",
        placement: 2,
        infrastructure: 2,
        faculty: 3,
        courseContent: 3,
        value: 1,
        socialLife: 2,
        helpful: 15,
        notHelpful: 8,
        replies: [
          {
            id: 102,
            from: "College Representative",
            content: "We're sorry to hear about your experience. We would like to address your concerns and improve our services. Please contact the student affairs office so we can discuss this further.",
            date: "September 1, 2025",
            isOfficial: true
          }
        ]
      },
      {
        id: 5,
        userName: "Karan Malhotra",
        userImage: "https://randomuser.me/api/portraits/men/45.jpg",
        isVerified: true,
        rating: 4,
        title: "Good education with room for improvement",
        content: "I had a positive experience overall. The academics are strong, and most faculty members are knowledgeable and supportive. Campus facilities are good, though some areas need renovation. The placement cell was helpful, and most students got decent job offers. Extracurricular activities are well-organized. However, the administration can be bureaucratic at times. I believe with some improvements in administrative processes and infrastructure upgrades, this college can be even better.",
        course: "MBA (Marketing)",
        batch: "2022-2024",
        date: "July 15, 2025",
        placement: 4,
        infrastructure: 3,
        faculty: 4,
        courseContent: 5,
        value: 4,
        socialLife: 4,
        helpful: 22,
        notHelpful: 2,
        replies: []
      }
    ];

    setReviews(mockReviews);

    // Calculate average rating
    const totalRating = mockReviews.reduce((sum, review) => sum + review.rating, 0);
    const avg = mockReviews.length > 0 ? totalRating / mockReviews.length : 0;
    setAverageRating(avg);

    // Calculate rating counts
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    mockReviews.forEach(review => {
      const roundedRating = Math.round(review.rating);
      if (counts[roundedRating] !== undefined) {
        counts[roundedRating]++;
      }
    });
    setRatingCounts(counts);

    // Calculate overall stats
    const stats = {
      placement: 0,
      infrastructure: 0,
      faculty: 0,
      courseContent: 0,
      value: 0,
      socialLife: 0
    };

    mockReviews.forEach(review => {
      stats.placement += review.placement;
      stats.infrastructure += review.infrastructure;
      stats.faculty += review.faculty;
      stats.courseContent += review.courseContent;
      stats.value += review.value;
      stats.socialLife += review.socialLife;
    });

    if (mockReviews.length > 0) {
      Object.keys(stats).forEach(key => {
        stats[key] = stats[key] / mockReviews.length;
      });
    }

    setOverallStats(stats);
  }, [collegeId]);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    
    let sortedReviews = [...reviews];
    if (e.target.value === 'recent') {
      sortedReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (e.target.value === 'highToLow') {
      sortedReviews.sort((a, b) => b.rating - a.rating);
    } else if (e.target.value === 'lowToHigh') {
      sortedReviews.sort((a, b) => a.rating - b.rating);
    } else if (e.target.value === 'helpful') {
      sortedReviews.sort((a, b) => b.helpful - a.helpful);
    }
    
    setReviews(sortedReviews);
  };

  const handleFilterChange = (e) => {
    setFilterBy(e.target.value);
    
    // This would typically be handled by fetching filtered data from the backend
    // For this mock, we'll just simulate it
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    
    // In a real app, you would send this to your backend API
    const newReviewObject = {
      id: reviews.length + 1,
      userName: "Current User", // In a real app, get from auth
      userImage: "https://randomuser.me/api/portraits/men/1.jpg",
      isVerified: true,
      rating: newReview.rating,
      title: newReview.title,
      content: newReview.content,
      course: newReview.course,
      batch: newReview.batch,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      placement: newReview.placement,
      infrastructure: newReview.infrastructure,
      faculty: newReview.faculty,
      courseContent: newReview.courseContent,
      value: newReview.value,
      socialLife: newReview.socialLife,
      helpful: 0,
      notHelpful: 0,
      replies: []
    };
    
    setReviews([newReviewObject, ...reviews]);
    setIsWritingReview(false);
    
    // Reset form
    setNewReview({
      rating: 0,
      title: '',
      content: '',
      placement: 0,
      infrastructure: 0,
      faculty: 0,
      courseContent: 0,
      value: 0,
      socialLife: 0,
      course: '',
      batch: '',
    });
  };

  const handleNewReviewChange = (e) => {
    const { name, value } = e.target;
    setNewReview({
      ...newReview,
      [name]: value
    });
  };

  const handleRatingChange = (category, value) => {
    setNewReview({
      ...newReview,
      [category]: value
    });
  };

  const handleHelpful = (reviewId, isHelpful) => {
    // In a real app, you would call your API to update this
    setReviews(reviews.map(review => {
      if (review.id === reviewId) {
        if (isHelpful) {
          return { ...review, helpful: review.helpful + 1 };
        } else {
          return { ...review, notHelpful: review.notHelpful + 1 };
        }
      }
      return review;
    }));
  };

  const getFilteredReviews = () => {
    if (filterBy === 'all') return reviews;
    
    const ratingFilter = parseInt(filterBy);
    return reviews.filter(review => {
      const roundedRating = Math.round(review.rating);
      return roundedRating === ratingFilter;
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<div key={i} className="relative">
          <FaStar className="text-gray-300" />
          <div className="absolute top-0 left-0 overflow-hidden w-1/2">
            <FaStar className="text-yellow-400" />
          </div>
        </div>);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" />);
      }
    }
    
    return <div className="flex">{stars}</div>;
  };

  // Use the pre-defined components with PropTypes
  const RatingBar = RatingBarComponent;

  const StatBar = StatBarComponent;

  const RatingInput = ({ category, label }) => (
    <RatingInputComponent 
      category={category}
      label={label}
      handleRatingChange={handleRatingChange}
      newReview={newReview}
    />
  );

  RatingInput.propTypes = {
    category: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired
  };

  const filteredReviews = getFilteredReviews();
  const totalReviews = reviews.length;

  return (
    <div className="bg-white py-6 px-4 sm:p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        {CollegeName || 'College'} Reviews & Ratings
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: Rating summary */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="text-center mb-6">
            <div className="text-5xl font-bold text-gray-900">{averageRating.toFixed(1)}</div>
            <div className="flex justify-center my-2">
              {renderStars(averageRating)}
            </div>
            <p className="text-gray-600">Based on {totalReviews} reviews</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Rating Distribution</h3>
            {[5, 4, 3, 2, 1].map(star => (
              <RatingBar 
                key={star} 
                stars={star} 
                count={ratingCounts[star]} 
                percentage={(ratingCounts[star] / totalReviews) * 100 || 0}
              />
            ))}
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Parameter Ratings</h3>
            <StatBar label="Placement" value={overallStats.placement} />
            <StatBar label="Infrastructure" value={overallStats.infrastructure} />
            <StatBar label="Faculty" value={overallStats.faculty} />
            <StatBar label="Course Content" value={overallStats.courseContent} />
            <StatBar label="Value for Money" value={overallStats.value} />
            <StatBar label="Campus Life" value={overallStats.socialLife} />
          </div>
          
          <button 
            className="w-full py-2 px-4 bg-[#ab0c2f] hover:bg-[#8a0a24] text-white rounded-md shadow transition-colors"
            onClick={() => setIsWritingReview(true)}
          >
            Write a Review
          </button>
        </div>

        {/* Right column: Reviews list */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div className="mb-4 sm:mb-0">
              <label htmlFor="sortBy" className="text-sm font-medium text-gray-700 mr-2">
                Sort by:
              </label>
              <select 
                id="sortBy" 
                className="rounded-md border border-gray-300 py-1.5 px-3"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="recent">Most Recent</option>
                <option value="highToLow">Rating: High to Low</option>
                <option value="lowToHigh">Rating: Low to High</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="filterBy" className="text-sm font-medium text-gray-700 mr-2">
                Filter:
              </label>
              <select 
                id="filterBy" 
                className="rounded-md border border-gray-300 py-1.5 px-3"
                value={filterBy}
                onChange={handleFilterChange}
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Star</option>
                <option value="4">4 Star</option>
                <option value="3">3 Star</option>
                <option value="2">2 Star</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>

          {/* Write a review form */}
          {isWritingReview && (
            <div className="bg-gray-50 p-6 mb-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold mb-4">Write Your Review</h3>
              <form onSubmit={handleReviewSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Overall Rating
                  </label>
                  <div className="flex space-x-1 mb-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => handleRatingChange('rating', value)}
                        className="text-2xl"
                      >
                        <FaStar 
                          className={newReview.rating >= value ? 'text-yellow-400' : 'text-gray-300'} 
                        />
                      </button>
                    ))}
                  </div>
                  {newReview.rating > 0 && (
                    <p className="text-sm text-gray-600">
                      You&apos;ve rated: {newReview.rating} star{newReview.rating !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Review Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={newReview.title}
                    onChange={handleNewReviewChange}
                    className="w-full rounded-md border border-gray-300 py-2 px-3"
                    placeholder="Summarize your experience"
                    required
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Review
                  </label>
                  <textarea
                    name="content"
                    value={newReview.content}
                    onChange={handleNewReviewChange}
                    className="w-full rounded-md border border-gray-300 py-2 px-3"
                    rows={4}
                    placeholder="Tell others about your experience"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course
                    </label>
                    <input
                      type="text"
                      name="course"
                      value={newReview.course}
                      onChange={handleNewReviewChange}
                      className="w-full rounded-md border border-gray-300 py-2 px-3"
                      placeholder="E.g., MBA, B.Tech"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Batch
                    </label>
                    <input
                      type="text"
                      name="batch"
                      value={newReview.batch}
                      onChange={handleNewReviewChange}
                      className="w-full rounded-md border border-gray-300 py-2 px-3"
                      placeholder="E.g., 2020-2024"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-md font-medium text-gray-800 mb-3">Rate Individual Parameters</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                    <RatingInput category="placement" label="Placement" />
                    <RatingInput category="infrastructure" label="Infrastructure" />
                    <RatingInput category="faculty" label="Faculty" />
                    <RatingInput category="courseContent" label="Course Content" />
                    <RatingInput category="value" label="Value for Money" />
                    <RatingInput category="socialLife" label="Campus Life" />
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    className="py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    onClick={() => setIsWritingReview(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="py-2 px-4 bg-[#ab0c2f] hover:bg-[#8a0a24] text-white rounded-md shadow"
                    disabled={!newReview.rating || !newReview.title || !newReview.content}
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Reviews list */}
          {filteredReviews.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">No reviews match your criteria.</p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review.id} className="mb-8 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <img 
                      src={review.userImage} 
                      alt={review.userName}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="flex items-center">
                        <h3 className="font-medium text-gray-900">{review.userName}</h3>
                        {review.isVerified && (
                          <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full flex items-center">
                            <FaCheck className="w-3 h-3 mr-1" /> Verified
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <span className="flex items-center mr-3">
                          <FaGraduationCap className="mr-1" /> {review.course}
                        </span>
                        <span className="flex items-center mr-3">
                          <FaCalendarAlt className="mr-1" /> {review.batch}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center mb-1">
                      <span className="font-bold text-lg text-gray-900 mr-2">{review.rating}</span>
                      {renderStars(review.rating)}
                    </div>
                    <div className="text-xs text-gray-500">{review.date}</div>
                  </div>
                </div>
                
                <h4 className="text-lg font-medium text-gray-900 mb-2">{review.title}</h4>
                <p className="text-gray-700 mb-4">{review.content}</p>
                
                <div className="mb-4">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Parameter Ratings:</h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4">
                    <div className="flex justify-between text-sm">
                      <span>Placement:</span>
                      <span className="font-medium">{review.placement}/5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Infrastructure:</span>
                      <span className="font-medium">{review.infrastructure}/5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Faculty:</span>
                      <span className="font-medium">{review.faculty}/5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Course:</span>
                      <span className="font-medium">{review.courseContent}/5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Value:</span>
                      <span className="font-medium">{review.value}/5</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Campus Life:</span>
                      <span className="font-medium">{review.socialLife}/5</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <div className="flex space-x-4">
                    <button 
                      className="flex items-center text-sm text-gray-600 hover:text-[#ab0c2f]"
                      onClick={() => handleHelpful(review.id, true)}
                    >
                      <FaThumbsUp className="mr-1" /> 
                      Helpful ({review.helpful})
                    </button>
                    <button 
                      className="flex items-center text-sm text-gray-600 hover:text-[#ab0c2f]"
                      onClick={() => handleHelpful(review.id, false)}
                    >
                      <FaThumbsDown className="mr-1" /> 
                      Not Helpful ({review.notHelpful})
                    </button>
                    <button className="flex items-center text-sm text-gray-600 hover:text-[#ab0c2f]">
                      <FaFlag className="mr-1" /> 
                      Report
                    </button>
                  </div>
                  <button className="text-sm text-[#ab0c2f] hover:underline">
                    Reply
                  </button>
                </div>
                
                {review.replies.length > 0 && (
                  <div className="mt-4 pl-6 border-l-2 border-gray-200">
                    {review.replies.map(reply => (
                      <div key={reply.id} className="mb-3 bg-gray-50 p-3 rounded-lg">
                        <div className="flex justify-between mb-1">
                          <div className="flex items-center">
                            <h5 className="font-medium text-gray-900">{reply.from}</h5>
                            {reply.isOfficial && (
                              <span className="ml-2 bg-[#ab0c2f] bg-opacity-10 text-[#ab0c2f] text-xs px-2 py-0.5 rounded-full">
                                Official
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">{reply.date}</div>
                        </div>
                        <p className="text-sm text-gray-700">{reply.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

Review.propTypes = {
  // Support for collegeData object
  collegeData: PropTypes.object,
  
  // Direct props (PascalCase)
  collegeId: PropTypes.string,
  CollegeId: PropTypes.string,
  CollegeName: PropTypes.string,
  name: PropTypes.string,
  slug: PropTypes.string,
  ReviewLike1: PropTypes.string,
  ReviewLike2: PropTypes.string,
  ReviewLike3: PropTypes.string,
  ReviewLike4: PropTypes.string,
  ReviewDilike1: PropTypes.string,
  ReviewDilike2: PropTypes.string,
  ReviewDilike3: PropTypes.string,
  ReviewDilike4: PropTypes.string,
  applynowlink: PropTypes.string,
  brochurelink: PropTypes.string,
  SidebarAdvertiseNameVideos1: PropTypes.string,
  SidebarAdvertiseVideosSction1: PropTypes.string,
  SidebarAdvertiseVideosSction2: PropTypes.string,
  SidebarAdvertiseNameVideos2: PropTypes.string,
  
  // Direct props (camelCase)
  reviewLike1: PropTypes.string,
  reviewLike2: PropTypes.string,
  reviewLike3: PropTypes.string,
  reviewLike4: PropTypes.string,
  reviewDislike1: PropTypes.string,
  reviewDislike2: PropTypes.string,
  reviewDislike3: PropTypes.string,
  reviewDislike4: PropTypes.string,
  applyNowLink: PropTypes.string,
  brochureLink: PropTypes.string,
  sidebarAdvertiseNameVideos1: PropTypes.string,
  sidebarAdvertiseVideosSction1: PropTypes.string,
  sidebarAdvertiseVideosSction2: PropTypes.string,
  sidebarAdvertiseNameVideos2: PropTypes.string
};

Review.defaultProps = {
  collegeId: '',
  CollegeId: '',
  CollegeName: 'College',
  name: 'College',
  slug: '',
  ReviewLike1: '',
  ReviewLike2: '',
  ReviewLike3: '',
  ReviewLike4: '',
  ReviewDilike1: '',
  ReviewDilike2: '',
  ReviewDilike3: '',
  ReviewDilike4: '',
  applynowlink: '',
  brochurelink: '',
  SidebarAdvertiseNameVideos1: '',
  SidebarAdvertiseVideosSction1: '',
  SidebarAdvertiseVideosSction2: '',
  SidebarAdvertiseNameVideos2: '',
  reviewLike1: '',
  reviewLike2: '',
  reviewLike3: '',
  reviewLike4: '',
  reviewDislike1: '',
  reviewDislike2: '',
  reviewDislike3: '',
  reviewDislike4: '',
  applyNowLink: '',
  brochureLink: '',
  sidebarAdvertiseNameVideos1: '',
  sidebarAdvertiseVideosSction1: '',
  sidebarAdvertiseVideosSction2: '',
  sidebarAdvertiseNameVideos2: ''
};

export default Review;
