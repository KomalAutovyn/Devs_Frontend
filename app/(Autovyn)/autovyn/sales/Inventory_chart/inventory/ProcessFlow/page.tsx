"use client";
import React from "react";
import ReactFlow, { Controls, Background } from "reactflow";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import "reactflow/dist/style.css"; // Import React Flow styles

const MGAApprovalFlow = () => {
    const router = useRouter();
  // Define nodes with improved styling
  const nodes = [
    {
      id: "1",
      data: { label: "INVENTORY MANAGMENT" },
      position: { x: -700, y: 100 },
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
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
        id: "2",
        data: { label: "MASTER" },
        position: { x: -700, y: 300 },
        style: {
          background: "linear-gradient(90deg, #f39c12, #f1c40f)",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          textAlign: "center",
          width: "180px",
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
        data: { label: "EXCEL IMPORT" },
        position: { x: -300, y: 130 },
        style: {
          background: "linear-gradient(90deg, #3498db, #5dade2)",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          textAlign: "center",
          width: "180px",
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
        data: { label: "PURCHASE ENTRY" },
        position: { x: -300, y: -200 },
        style: {
          background: "linear-gradient(90deg, #16a085, #16a085)",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          textAlign: "center",
          width: "180px",
          height: "90px",
          borderRadius: "15px",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
          display: "flex", // Add this line
          justifyContent: "center", // Add this line for horizontal centering
          alignItems: "center",
        },
      },
      {
        id: "5",
        data: { label: "SALE ENTRY" },
        position: { x: -200, y: -50 },
        style: {
          background: "linear-gradient(90deg, #8e44ad, #8e44ad)",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          textAlign: "center",
          width: "180px",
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
      data: { label: "PURCHASE VIEW" },
      position: { x: 100, y: -200 },
      style: {
        background: "linear-gradient(90deg, #16a085, #16a085)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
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
      data: { label: "SALE VIEW" },
      position: { x: 100, y: -50 },
      style: {
        background: "linear-gradient(90deg, #8e44ad, #8e44ad)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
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
      data: { label: "CANCEL ENTRY" },
      position: { x: 400, y: -50 },
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "9",
      data: { label: "LEDGER MASTER" },
      position: { x: -400, y: 300 },
      style: {
        background: "linear-gradient(90deg, #f39c12, #f1c40f)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "10",
      data: { label: "ITEM MASTER" },
      position: { x: -700, y: 450},
      style: {
        background: "linear-gradient(90deg, #f39c12, #f1c40f)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "11",
      data: { label: "ITEM MASTER VIEW" },
      position: { x: -400, y: 450  },
      style: {
        background: "linear-gradient(90deg, #f39c12, #f1c40f)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "12",
      data: { label: "ITEM EXCEL IMPORT" },
      position: { x: 100, y: 100 },
      style: {
        background: "linear-gradient(90deg, #3498db, #5dade2)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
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
      data: { label: "BRANCH WISE OPENING EXCEL IMPORT" },
      position: { x: -50, y: 250 },
      style: {
        background: "linear-gradient(90deg, #3498db, #5dade2)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "14",
      data: { label: "PURCHASE IMPORT" },
      position: { x: -50, y: 400 },
      style: {
        background: "linear-gradient(90deg, #3498db, #5dade2)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "15",
      data: { label: "ITEM WISE TRANSACTION" },
      position: { x: 200, y: 300 },
      style: {
        background: "linear-gradient(90deg, #e74c3c, #e74c3c)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "16",
      data: { label: "STOCK TRANSFER (OUT)" },
      position: { x: 400, y: 100 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "17",
      data: { label: "STOCK TRANSFER (IN)" },
      position: { x: 550, y: 250 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
        borderRadius: "15px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
        display: "flex", // Add this line
        justifyContent: "center", // Add this line for horizontal centering
        alignItems: "center",
      },
    },
    {
      id: "18",
      data: { label: "ITEM LEDGER VIEW" },
      position: { x: 750, y: 400 },
      style: {
        background: "linear-gradient(90deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "14px",
        fontWeight: "bold",
        textAlign: "center",
        width: "180px",
        height: "90px",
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
      id: "e1-2",
      source: "1",
      target: "2",
      label: "Masters",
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
      id: "1-4",
      source: "1",
      target: "4",
      label: "Entry",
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
      id: "e2-9",
      source: "2",
      target: "9",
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
      id: "e2-10",
      source: "2",
      target: "10",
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
      id: "e10-11",
      source: "10",
      target: "11",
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
      id: "e4-6",
      source: "4",
      target: "6",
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
      id: "e4-5",
      source: "4",
      target: "5",
      label: "",
      animated: true,
      type: "smoothstep", // Use smoothstep for smooth curved lines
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
      id: "e5-7",
      source: "5",
      target: "7",
      label: "",
      animated: true,
      type: "smoothstep", // Use smoothstep for smooth curved lines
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
      id: "e7-8",
      source: "7",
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
    {
      id: "e6-8",
      source: "6",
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
    {
      id: "e3-12",
      source: "3",
      target: "12",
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
      id: "e3-13",
      source: "3",
      target: "13",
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
      id: "e3-14",
      source: "3",
      target: "14",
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
      id: "e13-15",
      source: "13",
      target: "15",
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
      id: "e12-15",
      source: "12",
      target: "15",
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
      id: "e12-16",
      source: "12",
      target: "16",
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
      id: "e16-17",
      source: "16",
      target: "17",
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
      id: "e17-18",
      source: "17",
      target: "18",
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
        'INVENTORY MANAGMENT': '/autovyn/sales/Inventory_chart/inventory/ProcessFlow',
        'MASTER': '/autovyn/sales/Inventory_chart/inventory/ProcessFlow',
        'EXCEL IMPORT': '/autovyn/sales/Inventory_chart/inventory/ProcessFlow',
        'PURCHASE ENTRY': '/autovyn/sales/Inventory_chart/inventory/purchase',
        'SALE ENTRY': '/autovyn/sales/Inventory_chart/inventory/sale',
        'PURCHASE VIEW': '/autovyn/sales/Inventory_chart/inventory/view',
        'SALE VIEW': '/autovyn/sales/Inventory_chart/inventory/viewSale',
        'CANCEL ENTRY': '/autovyn/sales/Inventory_chart/inventory/entryCancel',
        'LEDGER MASTER': '/autovyn/sales/Inventory_chart/inventory',
        'ITEM MASTER': '/autovyn/sales/Inventory_chart/inventory/itemMaster',
        'ITEM MASTER VIEW': '/autovyn/sales/Inventory_chart/inventory/ItemViewMaster',
        'ITEM EXCEL IMPORT': '/autovyn/sales/Inventory_chart/inventory/itemMasterExcel',
        'BRANCH WISE OPENING EXCEL IMPORT': '/autovyn/sales/Inventory_chart/inventory/Branchwise_Opening_Excel_Import',
        'PURCHASE IMPORT': '/autovyn/sales/Inventory_chart/inventory/purchaseImport',
        'ITEM WISE TRANSACTION': '/autovyn/sales/Inventory_chart/inventory/ItemWiseTransaction',
        'STOCK TRANSFER (OUT)': '/autovyn/sales/Inventory_chart/inventory/Trfout',
        'STOCK TRANSFER (IN)': '/autovyn/sales/Inventory_chart/inventory/TrfIn',
        'ITEM LEDGER VIEW': '/autovyn/sales/Inventory_chart/inventory/ItemLedgerView',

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

export default MGAApprovalFlow;
