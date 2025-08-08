import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
const StarRating = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);

  const handleClick = (index) => {
    setRating(index);
  };

  return (
    <div>
      {[1, 2, 3, 4, 5].map((index) => {
        const isActive = hover ? index <= hover : index <= rating;
        return (
          <FaStar
            key={index}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(null)}
            onClick={() => handleClick(index)}
          />
        );
      })}
      <span>Rating {rating}</span>
    </div>
  );
};

export default StarRating;
