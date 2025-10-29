"use client";
import React from 'react';
import ReactFlow, { Controls, Background } from 'reactflow';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import 'reactflow/dist/style.css';
const MGAApprovalFlow = () => {
  const router = useRouter();

  // Define nodes with improved layout & vibrant colors
  const nodes = [
    {
      id: "1",
      data: { label: "BOOKING REFUND" },
      position: { x: -1100, y: -120 },
      style: {
        background: "linear-gradient(135deg, #4CAF50, #81C784)", // Vibrant pink-orange
        color: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.4)",
        fontSize: "20px",
        fontWeight: "bold",
        textAlign: "center",
        width: "260px",
        height: "120px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "2",
      data: { label: "BOOKING REQUEST" },
      position: { x: -650, y: -120 },
      style: {
        background: "linear-gradient(135deg, #16a085, #16a085)", // Aqua-blue gradient
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "220px",
        height: "100px",
        borderRadius: "18px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.35)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },
    {
      id: "3",
      data: { label: "APPROVER GRID" },
      position: { x: -200, y: -120 },
      style: {
        background: "linear-gradient(135deg, #f39c12, #f39c12)", // Green gradient
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "220px",
        height: "100px",
        borderRadius: "18px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.35)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      },
    },

    // Reports Section
    {
      id: "24",
      data: { label: "REPORTS" },
      position: { x: -1100, y: -400 },
      style: {
        background: "linear-gradient(135deg, #e74c3c, #e74c3c)", // Red gradient
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.3)",
      },
    },
    {
      id: "25",
      data: { label: "BRANCHWISE REPORT" },
      position: { x: -650, y: -300 },
      style: {
        background: "linear-gradient(135deg, #e74c3c, #e74c3c)", // Orange-yellow gradient
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.3)",
      },
    },
    {
      id: "26",
      data: { label: "REFUND REPORT" },
      position: { x: -650, y: -400 },
      style: {
        background: "linear-gradient(135deg, #e74c3c, #e74c3c)", // Purple gradient
        color: "#fff",
        fontSize: "18px",
        fontWeight: "bold",
        textAlign: "center",
        width: "200px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 6px 14px rgba(0, 0, 0, 0.3)",
      },
    },
  ];

  // Edges
  const edges = [
    { id: "e1-2", source: "1", target: "2",label: "Starts Process", animated: true, type: "smoothstep", style: { stroke: "#4CAF50", strokeWidth: 2 } },
    { id: "e2-3", source: "2", target: "3",label: "Approval Process" ,animated: true, type: "smoothstep", style: { stroke: "#4CAF50", strokeWidth: 2 } },

    { id: "e1-24", source: "1", target: "24", label: "Reports", animated: true, type: "smoothstep", style: { stroke: "#4CAF50", strokeWidth: 2 } },
    { id: "e24-25", source: "24", target: "25", animated: true, type: "smoothstep", style: { stroke: "#4CAF50", strokeWidth: 2 } },
    { id: "e24-26", source: "24", target: "26", animated: true, type: "smoothstep", style: { stroke: "#4CAF50", strokeWidth: 2 } },
  ];

  // Node click navigation
  const onClickNode = (event, node) => {
    const pageMapping = {
      'BOOKING REFUND': '/autovyn/preSales/bookingrefund',
      'BOOKING REQUEST': '/autovyn/preSales/bookingrefund/bookingpage',
      'APPROVER GRID': '/autovyn/preSales/bookingrefund/approverGrid',
      'REPORTS': '/autovyn/preSales/bookingrefund/processflow',
      'BRANCHWISE REPORT': '/autovyn/preSales/bookingrefund/branchReport',
      'REFUND REPORT': '/autovyn/preSales/bookingrefund/refundreport',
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
