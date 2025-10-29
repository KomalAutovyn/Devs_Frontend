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
      data: { label: "PURCHASE ENTRY" },
      position: { x: -700, y: 0 },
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
      data: { label: "PURCHASE ENTRY VIEW" },
      position: { x: -700, y: 300 },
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
    // {
    //   id: "3",
    //   data: { label: "STOCK UPDATE" },
    //   position: { x: -300, y: 100 },
    //   style: {
    //     background: "linear-gradient(90deg, #e06363ff, #ce4343ff)",
    //     color: "#fff",
    //     fontSize: "16px",
    //     fontWeight: "bold",
    //     textAlign: "center",
    //     width: "200px",
    //     height: "90px",
    //     borderRadius: "15px",
    //     boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
    //     display: "flex", // Add this line
    //     justifyContent: "center", // Add this line for horizontal centering
    //     alignItems: "center",
    //   },
    // },


    {
      id: "4",
      data: { label: "COUNTER SALE" },
      position: { x: -300, y: 0 },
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


    {
      id: "5",
      data: { label: "CASH SALE COUNTER" },
      position: { x: 250, y: 150 },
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
      data: { label: "CASH SALE COUNTER VIEW" },
        position: { x: 600, y: 150 },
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
      id: "7",
      data: { label: "CREDIT SALE COUNTER" },
      position: { x: 250, y: -150 },
      style: {
        background: "linear-gradient(90deg, #f5a158ff, rgba(197, 123, 63, 1))",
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
      data: { label: "CREDIT SALE COUNTER VIEW" },
      position: { x: 600, y: -150 },
      style: {
        background: "linear-gradient(90deg, #f5a158ff, rgba(167, 113, 69, 1))",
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


    // {
    //   id: "9",
    //   data: { label: "BRANCH TRANSFER" },
    //   position: { x: 0, y: 300 },
    //   style: {
    //     background: "linear-gradient(90deg, #dd32c9bc, #b041a3bc)",
    //     color: "#fff",
    //     fontSize: "16px",
    //     fontWeight: "bold",
    //     textAlign: "center",
    //     width: "200px",
    //     height: "90px",
    //     borderRadius: "15px",
    //     boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
    //     display: "flex", // Add this line
    //     justifyContent: "center", // Add this line for horizontal centering
    //     alignItems: "center",
    //   },
    // },

    {
      id: "10",
      data: { label: "TRANSFER OUT" },
        position: { x: -700, y: -300 },
      style: {
        background: "linear-gradient(90deg, #dd32c9bc, #b041a3bc)",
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
      id: "11",
      data: { label: "TRANSFER IN" },
      position: { x: -350, y: -300 },
      style: {
        background: "linear-gradient(90deg, #dd32c9bc, #b041a3bc)",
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
      id: "12",
      data: { label: "COUNTER SALE REPORT" },
      position: { x: -300, y: 300 },
      style: {
        background: "linear-gradient(90deg, #22a5e6ff, #144b67ff)",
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
      data: { label: "AUTO NET" },
         position: { x: -1100, y: 0 },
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
      id: "e1-10",
      source: "1",
      target: "10",
      label: "Stock Transfer",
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
      id: "e1-4",
      source: "1",
      target: "4",
      label: "Stock Update",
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
      id: "e4-12",
      source: "4",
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
      id: "e4-7",
      source: "4",
      target: "7",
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


  ];

  const onClickNode = (event, node) => {
    const pageMapping = {
      'PURCHASE ENTRY': '/autovyn/Auto_Net/Purchase_Entry',
      'PURCHASE ENTRY VIEW': '/autovyn/Auto_Net/Purchase_View',
      'CASH SALE COUNTER': '/autovyn/Auto_Net/Cash_Sale_Counter',
      'CASH SALE COUNTER VIEW': '/autovyn/Auto_Net/Cash_Sale_Counter/CashSaleCounterView',
      'CREDIT SALE COUNTER': '/autovyn/Auto_Net/Credit_Sale_Counter',
      'CREDIT SALE COUNTER VIEW': '/autovyn/Auto_Net/Credit_Sale_Counter/Credit_Sale_Counter_View',
      'TRANSFER OUT': '/autovyn/Auto_Net',
      'TRANSFER IN': '/autovyn/Auto_Net',
      'AUTO NET': '/autovyn/Auto_Net'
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


