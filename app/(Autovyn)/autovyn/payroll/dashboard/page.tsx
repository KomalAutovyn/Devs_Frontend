"use client";
import React from "react";
import Dashboard from "@/components/Templates/dashboard";
const menuItems1 = [
  {
    title: "Entry Mode",
    description: `open this section to View More of this content for Views Description for Views Description for Views
       `,
  },
  { title: "Views", description: "Description for Views" },
  { title: "Master", description: "Description for Master" },
  { title: "Reports", description: "Description for Reports" },
  // Add descriptions for the remaining items
  { title: "hr", description: "Description for hr" },
  { title: "hr3", description: "Description for hr3" },
  { title: "hr4", description: "Description for hr4" },
  { title: "h5", description: "Description for h5" },
];
const menuItems2 = ["Entry Mode", "Views"];
const menuItems3 = ["Entry Mode11"];

const Autovyn = () => {
  return (
    <Dashboard
      pageTitle="Admin Dashboard"
      menuItems3={menuItems3}
      menuItems1={menuItems1}
      menuItems2={menuItems2}
    />
  );
};

export default Autovyn;
