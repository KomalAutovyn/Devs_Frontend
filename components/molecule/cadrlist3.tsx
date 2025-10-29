"use client";
import React, { useState } from "react";

const Cardlist3 = ({ title, onItemClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    onItemClick(title);
    setIsExpanded(!isExpanded); // Toggle the expanded state
  };
  const cardStyle = isExpanded
    ? "w-full h-full" // Tailwind class for 80% width
    : "h-64";
  return (
    <div
      className={`w-full shadow-sticky cursor-pointer h-64 rounded-2xl flex-shrink-0 flex-grow bg-white  bg-opacity-80 hover:bg-white  hover:bg-opacity-50 hover:shadow-md  dark:bg-primary dark:bg-opacity-10 text-start ${cardStyle}`}
      onClick={handleClick}
    >
      <p className="w-full rounded-md  py-3 px-6 text-sm  outline-none focus:border-primary focus-visible:shadow-none  ">
        {title}
      </p>
    </div>
  );
};

export default Cardlist3;
