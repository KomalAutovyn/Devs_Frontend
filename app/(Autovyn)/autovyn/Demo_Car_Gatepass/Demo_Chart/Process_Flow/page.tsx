"use client";
import React from 'react';
import ReactFlow, { Controls, Background } from 'reactflow';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import 'reactflow/dist/style.css';
const MGAApprovalFlow = () => {
  const router = useRouter();

  // Define nodes with improved layout
  const nodes = [
    {
      id: "1",
      data: { label: "DEMOCARGATEPASS MODULE" },
      position: { x: -1100, y: -120 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
        fontSize: "20px",
        fontWeight: "bold",
        textAlign: "center",
        width: "250px",
        height: "120px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },

    // 🔴 Reports section
    {
      id: "24",
      data: { label: "REPORTS" },
      position: { x: -1100, y: -400 },
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s ease",
      },
    },
    {
      id: "25",
      data: { label: "RIDE WISE REPORT" },
      position: { x: -650, y: -350 },
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s ease",
      },
    },
    {
      id: "26",
      data: { label: "UPDATE IN/OUT KM" },
      position: { x:500, y: -100 },
      style: {
        background: "linear-gradient(90deg, #f39c12, #f1c40f)",
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s ease",
      },
    },
    {
      id: "27",
      data: { label: "CRITERIA WISE REPORT" },
      position: { x: -650, y: -500 },
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s ease",
      },
    },
    {
      id: "28",
      data: { label: "DETAILED REPORT" },
      position: { x: -650, y: -600 }, // 🔧 moved down to avoid overlap
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        transition: "all 0.3s ease",
      },
    },

    // Existing flow nodes
    {
      id: "3",
      data: { label: "DEMOCAR MASTER" },
      position: { x: -650, y: -100 }, // aligned horizontally with module
      style: {
        background: "linear-gradient(90deg, #3498db, #5dade2)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "4",
      data: { label: "DASHBOARD WINDOW" },
      position: { x: -290, y: -100 }, // aligned horizontally
      style: {
        background: "linear-gradient(90deg, #16a085, #16a085)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "5",
      data: { label: "DEMOGATEPASS REQUEST" },
      position: { x: -190, y: -300 }, // ⬇ moved below dashboard window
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
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "6",
      data: { label: "DEMOGATEPASS APPROVAL" },
      position: { x: 200, y: -300 },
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
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "7",
      data: { label: "GUARD VIEW" },
      position: { x: 50, y: -100 },
      style: {
        background: "linear-gradient(90deg, #16a085, #16a085)",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
  ];

  // Edges
  const edges = [

    {
        id: "e1-24",
        source: "1",
        target: "24",
        label: "Reports",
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
        id: "e24-25",
        source: "24",
        target: "25",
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
        id: "e24-27",
        source: "24",
        target: "27",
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
        id: "e24-28",
        source: "24",
        target: "28",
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
        id: "e1-3",
        source: "1",
        target: "3",
        label: "Demo Master Creation",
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
        label: "DemoCar Updates",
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
        label: "Approval",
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
        id: "e6-7",
        source: "6",
        target: "7",
        label: "Guard Approval",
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
        id: "e7-26",
        source: "7",
        target: "26",
        label: "Guard Approval",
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

  // Node click navigation
  const onClickNode = (event, node) => {
    const pageMapping = {
      "DEMOCARGATEPASS MODULE": '/autovyn/Demo_Car_Gatepass/Demo_Chart/Process_Flow',
      "DEMOCAR MASTER": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DemoCarMaster',
      "DASHBOARD WINDOW": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DashboardWindow',
      "DEMOGATEPASS REQUEST": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DashboardWindow',
      "DEMOGATEPASS APPROVAL": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/approvergrid',
      "GUARD VIEW": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/GuardView',

      "REPORTS": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report',
      "RIDE WISE Report": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report/RideWiseReport',
      "UPDATE IN/OUT KM": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report/UpdateInOutKm',
      "CRITERIA WISE Report": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/criteria',
      "DETAILED REPORT": '/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Detailed_Report',
    };
    router.push(pageMapping[node.data.label] || "/default-page");
  };

  return (
    <div className="bg-white dark:bg-dark">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ height: "80vh", width: "95vw" }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={onClickNode}
          fitView
          fitViewOptions={{ padding: 0.2 }}
        >
          <Controls />
          <Background color="#888" gap={16} />
        </ReactFlow>
      </motion.div>
    </div>
  );
};


export default MGAApprovalFlow;