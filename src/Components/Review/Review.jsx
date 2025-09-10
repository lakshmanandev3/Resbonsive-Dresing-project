
import React from "react";
import "./Review.css";
import staricon from "../../assets/star_icon.png"; 
// import reviews from "../../../../reviews.js"
import reviews from "../../../../review"
// import review
const Review = () => {
  return (
    <div className="review-container">
      <div className="top-content">
        <h2>Customer Reviews</h2>
        <div className="arrows">
          <button className="arrow-btn">←</button>
          <button className="arrow-btn">→</button>
        </div>
      </div>

      <div className="bottom-content">
        {reviews.map((review, index) => (
          <div key={index} className="review-box">
            <div className="stars">
                  <img src={staricon} alt="star" className="star-img" />
                  <img src={staricon} alt="star" className="star-img" />
                  <img src={staricon} alt="star" className="star-img" />
                  <img src={staricon} alt="star" className="star-img" />

               
            </div>
            <h3 className="reviewer-name">{review.name}</h3>
            <p className="review-desc">“{review.text}”</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Review;

// export default Review;
