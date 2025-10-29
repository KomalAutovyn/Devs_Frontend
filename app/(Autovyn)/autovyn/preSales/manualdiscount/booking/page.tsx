"use client";
import React, { useState } from "react";
import Discount1 from "../_bookingform";
import HashloaderComponent from "@/components/Templates/hashloader";
const Bookingdetails = () => {
  const [isClicked, setIsClicked] = useState(false)
  return (
    <>
      <Discount1 />
      <HashloaderComponent isLoading={isClicked} />
    </>

  );
};

export default Bookingdetails;
