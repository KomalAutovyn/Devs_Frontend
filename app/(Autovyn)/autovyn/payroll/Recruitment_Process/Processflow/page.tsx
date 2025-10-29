"use client";
import React from "react";
import ReactFlow, { Controls, Background } from "reactflow";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import "reactflow/dist/style.css"; // Import React Flow styles

// const provalFlow = () => {

export default function provalFlow() {


  const router = useRouter();
  // Define nodes with improved styling
  const nodes = [
    {
      id: "1",
      data: { label: "CREATE JOB OPENING" },
      position: { x: -600, y: 0 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
        fontSize: "20px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "100px",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },


    {
      id: "2",
      data: { label: "Candidate Registration Form" },
     position: { x: -200, y: 0 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "3",
      data: { label: "RESUME BANK" },
        position: { x: 100, y: 0 },
      style: {
        background: "linear-gradient(90deg, #e06363ff, #ce4343ff)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },


    {
      id: "4",
      data: { label: "SHORTLISTED CANDIDATES APPLICATIONS" },
       position: { x: 500, y: 0 },
      style: {
        background: "linear-gradient(90deg, #e67e22, #e67e22)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },

// Job Opening → Candidate Registration → Resume Bank → Shortlisting → Interview → Selection
    {
      id: "5",
      data: { label: "INTERVIEW SCHEDULING" },
      position: { x: 800, y: 0 },
      style: {
        background: "linear-gradient(90deg, #8e44ad, #8e44ad)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
        {
      id: "6",
      data: { label: "CREATE EMPLOYEE MASTER" },
      position: { x: 1100, y: 0 },
      style: {
        background: "linear-gradient(90deg, #3fd4ebff, #61ccdcff)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
            {
      id: "7",
      data: { label: "BULK RESUME UPLOAD" },
       position: { x: 100, y: 300 },
      style: {
        background: "linear-gradient(90deg, #8e44ad, #8e44ad)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
          {
      id: "8",
      data: { label: "SEARCH RESUME" },
       position: { x: 100, y: -300 },
      style: {
        background: "linear-gradient(90deg, #8e44ad, #8e44ad)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },

    {
      id: "13",
      data: { label: "Recruitment Process" },
          position: { x: -1300, y: 0 },
      style: {
        background: "linear-gradient(90deg, #e67e22, #e67e22)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "250px",
        height: "120px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },




  ];

  // Define edges with arrows and flow direction
  const edges = [
    {
      id: "e13-1",
      source: "13",
      target: "1",
      label: "Starts Process",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },

    {
      id: "e1-2",
      source: "1",
      target: "2",
      label: "Send Messaege",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },
    {
      id: "e2-3",
      source: "2",
      target: "3",
      label: "By Candidate/HR",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },

    {
      id: "e3-4",
      source: "3",
      target: "4",
      label: "By Clicking Short-List",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },


    {
      id: "e4-5",
      source: "4",
      target: "5",
      label: "",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },
      {
      id: "e5-6",
      source: "5",
      target: "6",
      label: "Interview Process",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },

{
      id: "e7-3",
      source: "7",
      target: "3",
      label: "",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },
    {
      id: "e3-8",
      source: "3",
      target: "8",
      label: "",
      animated: true,
      type: "smoothstep",
      style: {
        stroke: "#4CAF50",
        strokeWidth: 2, // Adjust stroke width to match the new style
      },
      labelStyle: {
        fontSize: 12, // Adjust font size
        fontWeight: "500", // Adjust font weight
        fill: "#000",
        textShadow: "1px 1px 2px #fff", // Add text shadow for better readability
      },
      markerEnd: {
        type: "arrowclosed",
        color: "#FF6347",
      },
    },

  ];

  const onClickNode = (event, node) => {
    const pageMapping = {
      'Recruitment Process': '/autovyn/payroll/Recruitment_Process',
      'SEARCH RESUME': '/autovyn/payroll/Recruitment_Process/Resume_View',
      'BULK RESUME UPLOAD': '/autovyn/payroll/Recruitment_Process/Bulk_Resume_Upload',
      'CREATE EMPLOYEE MASTER': '/autovyn/payroll/Recruitment_Process/Interview_Scheduling',
      'INTERVIEW SCHEDULING': '/autovyn/payroll/Recruitment_Process/Interview_Scheduling',
      'SHORTLISTED CANDIDATES APPLICATIONS': '/autovyn/payroll/Recruitment_Process/Shortlisted_Applications',
      'RESUME BANK': '/autovyn/payroll/Recruitment_Process/Resume_Bank',
      'Candidate Registration Form': '/autovyn/payroll/Recruitment_Process/Candidate_Registratio_Form',
      'CREATE JOB OPENING': '/autovyn/payroll/Recruitment_Process/Job_Opening',
      


    };
    router.push(pageMapping[node.data.label] || '/default-page');
  };

  return (
    <div className="bg-white dark:bg-dark">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ height: "75vh", width: "90vw" }} // Full page visibility
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={onClickNode}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          style={{ width: "100%", height: "100%" }} // Make the flowchart visible on the full page
        >
          <Controls />
          <Background color="#888" gap={16} />
        </ReactFlow>
      </motion.div>
    </div>
  );
};


