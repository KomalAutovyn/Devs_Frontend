"use client";
import React, { useState } from "react";
import MyChart from "../charts/chart";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const Cardlist2 = ({ title, onItemClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    onItemClick(title);
    setIsExpanded(!isExpanded); // Toggle the expanded state
  };
  const cardStyle = isExpanded
    ? "w-full h-full" // Tailwind class for 80% width
    : "w-60 h-[336px]";
  return (
    <CardContainer
      className={`cursor-pointer  h-80 w-96 p-2 relative group/card  rounded-2xl dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] flex-shrink-0 flex-grow dark:border-white/[0.2] border-black/[0.1] shadow-sticky bg-white bg-opacity-80 hover:bg-white hover:bg-opacity-50 hover:shadow-md dark:shadow-lg dark:bg-primary dark:bg-opacity-10 text-start `}
      onClick={handleClick}
    >
      <CardBody>
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white "
        >
          <p className=" rounded-md py-3 px-6 text-xs outline-none focus:border-primary focus-visible:shadow-none">
            {title}
          </p>
        </CardItem>
      </CardBody>
    </CardContainer>
  );
};

export default Cardlist2;
