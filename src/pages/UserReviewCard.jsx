import React from "react";
const UserReviewCard = ({ name, rating, review }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h5 className="font-bold text-gray-800">{name}</h5>
      <div className="text-yellow-400 flex">
        {[...Array(5)].map((_, i) => (
          <i
            key={i}
            className={`fas fa-star ${
              i < rating ? "text-yellow-400" : "text-gray-300"
            }`}
          ></i>
        ))}
      </div>
      <p className="text-gray-700 mt-2">{review}</p>
    </div>
  );
};
export default UserReviewCard;
