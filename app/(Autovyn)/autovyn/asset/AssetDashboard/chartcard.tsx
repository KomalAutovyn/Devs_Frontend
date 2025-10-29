"use client";
import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import Highcharts3D from "highcharts/highcharts-3d"; // Import the 3D module
// Initialize the 3D module
Highcharts3D(Highcharts);

const ChartCard = ({ title, data, height }) => {
  const chartContainerRef = useRef(null);
  const chartTypes = ["pie"];
  const [type, setType] = useState("pie");

  const getRandomColor = () => {
    const vibrantColors = [
      "#FFD700", // Gold
      "#32CD32", // Lime Green
      "#00FFFF", // Cyan
      "#1E90FF", // Dodger Blue
    ];
    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };
  useEffect(() => {
    if (chartContainerRef.current) {
      const chartOptions = {
        chart: {
          type: type,
          backgroundColor: "transparent",
          animation: true, // Enable animation
          options3d: {
            enabled: true,
            alpha: 45, // 3D angle
            beta: 0,
            depth: 50,
            viewDistance: 100,
          },
        },
        title: {
          text: title,
          style: {
            fontSize: "10px",
            fontWeight: "bold",
            color: "#666666",
            textTransform: "capitalize",
          },
        },
        tooltip: {
          pointFormat: '<b>{point.y}</b> In Stock', // Show name and available assets (qty)
          shared: false,
          useHTML: true,
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            depth: 35, // Add depth for the 3D effect
            dataLabels: {
              enabled: false, // Disable labels directly on the chart
            },
            showInLegend: true,
          },
        },
        series: [
          {
            name: 'Assets',
            colorByPoint: true,
            data: data.map((item) => ({
              name: item.Category_Name,
              y: item.Available_Assets,
            })),
          },
        ],
      };
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, type]);

  return (
    <div ref={chartContainerRef} className={`w-full min-h-96`}></div>
  );
};

export default ChartCard;
