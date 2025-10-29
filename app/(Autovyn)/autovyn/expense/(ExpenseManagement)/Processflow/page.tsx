"use client";
import React from "react";
import ReactFlow, { Controls, Background } from "reactflow";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import "reactflow/dist/style.css"; // Import React Flow styles

const ExpenseProcessflow = () => {
    const router = useRouter();

    // Define nodes
    const nodes = [
        {
            id: "0",
            data: { label: "EXPENSE MANAGEMENT" },
            position: { x: -1050, y: 100 },
            style: {
                background: "linear-gradient(90deg, #8E44AD, #9B59B6)",
                color: "#fff",
                padding: "35px",
                borderRadius: "20px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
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
        {
            id: "1",
            data: { label: "ADD TEMPLATE" },
            position: { x: -600, y: 100 },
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
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            },
        },
        {
            id: "2",
            data: { label: "DASHBOARD" },
            position: { x: -1050, y: -100 },
            style: {
                background: "linear-gradient(90deg, #f39c12, #f1c40f)",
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
            id: "3",
            data: { label: "ADD BUDGET" },
            position: { x: -300, y: 100 },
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
            data: { label: "ADD EXPENSE" },
            position: { x: 90, y: 100 },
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
            data: { label: "VIEW EXPENSE" },
            position: { x: 90, y: -100 },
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
            data: { label: "EXPENSE APPROVAL" },
            position: { x: 90, y: 400 },
            style: {
                background: "linear-gradient(90deg, #f39c12, #f1c40f)",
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
            data: { label: "LOCATION WISE REPORT" },
            position: { x: -1050, y: 400 },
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
            id: "8",
            data: { label: "TEMPLATE WISE REPORT" },
            position: { x: -600, y: 400 },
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

    // Define edges (updated connections)
    const edges = [
        {
            id: "e0-1",
            source: "0",
            target: "1",
            label: "Add Template",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e0-2",
            source: "0",
            target: "2",
            label: "Dashboard",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e0-7",
            source: "0",
            target: "7",
            label: "Report Section",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e0-8",
            source: "0",
            target: "8",
            label: "",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e1-3",
            source: "1",
            target: "3",
            label: "Add Budget",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e3-4",
            source: "3",
            target: "4",
            label: "Add Expense",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e4-5",
            source: "4",
            target: "5",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
        {
            id: "e5-6",
            source: "5",
            target: "6",
            animated: true,
            type: "smoothstep",
            style: { stroke: "#4CAF50", strokeWidth: 2 },
            markerEnd: { type: "arrowclosed", color: "#FF6347" },
        },
    ];

    const onClickNode = (event, node) => {
        const pageMapping = {
            'Expense Management': '/autovyn/expense/Processflow',
            'Dashboard': '/autovyn/expense/expensedashboard',
            'Add Template': '/autovyn/expense/addTemplate',
            'Add Budget': '/autovyn/expense/addBudget',
            'Add Expense': '/autovyn/expense/addExpense',
            'View Expense': '/autovyn/expense/viewExpense',
            'Approver Expense': '/autovyn/expense/approveExpense',
            'Location Wise Report': '/autovyn/expense/ExpenseReport',
            'Template Wise Report': '/autovyn/expense/TemplateWiseReport',
        };
        router.push(pageMapping[node.data.label] || '/default-page');
    };

    return (
        <div className="bg-white dark:bg-dark">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                style={{ height: "75vh", width: "90vw" }}
            >
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodeClick={onClickNode}
                    fitView
                    fitViewOptions={{ padding: 0.2 }}
                    style={{ width: "100%", height: "100%" }}
                >
                    <Controls />
                    <Background color="#888" gap={16} />
                </ReactFlow>
            </motion.div>
        </div>
    );
};


export default ExpenseProcessflow;





 