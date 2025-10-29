"use client";
import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog2";
import FullScreenChart from "@/components/fullscrrenchart";

const ChartCardBar = ({ title, data, height , Type}) => {
  const chartContainerRef = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [type, setType] = useState(Type);
  const getRandomColor = () => {
    const vibrantColors = [
      "#89CFF0", // Soft Sky Blue
  "#00428C", // Dark Blue
  "#005B99", // Medium Blue
  "#0073A1", // Strong Blue
  "#003B5C", // Darker Blue
  "#002D4C", // Deep Blue
  "#2F4F4F", // Dark Slate Gray
  "#4682B4", // Steel Blue
  "#A9A9A9", // Dark Gray
  "#5F9EA0", // Cadet Blue
  "#B0C4DE", // Light Steel Blue
  "#C0C0C0", // Silver
  "#D3D3D3", // Light Gray
    ];
    

    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };
  // const [color, setColor] = useState(getRandomColor());
  useEffect(() => {
    if (chartContainerRef.current) {
      const seriesData = data?.map((item) => ({
        y: item?.Issue_Qty,
        Issue_Qty: item?.Issue_Qty,
        color: getRandomColor(),
      }));

      const chartOptions = {
        chart: {
          type: type,
          backgroundColor: "transparent",
        },
        title: {
          text: title,
          style: {
            fontSize: "15px",
            fontWeight: "bold",
            color: "#666666",
            textTransform: "capitalize",
          },
        },
        xAxis: {
          categories: data?.map((item) => item.Category),
          labels: {
            style: {
              fontSize: "10px",
              fontWeight: "normal",
              color: "#666666",
            },
          },
        },
        yAxis: {
          min: 0,
          title: {
            text: "",
            align: "high",
            color: "#666666",
          },
          labels: {
            style: {
              fontSize: "10px",
              fontWeight: "normal",
              color: "#666666",
            },
          },
        },
        series: [
          {
            name: "Issued Asset",
            data: seriesData, // Use the mapped series data
            dataLabels: {
              enabled: true,
              style: {
                fontSize: "9px", // Set smaller font size here
                color: "#666666", // Optional: set label color
              },
            },
          },
        ],
      };

      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, type]);

  return (
    <>
      <div
        ref={chartContainerRef}
        className={`w-full ${height ? height : "h-52"}`}
      ></div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full h-full max-w-screen-lg xs:h-[550px]">
          <DialogHeader>
            <DialogDescription>
              <FullScreenChart data={data} type={type} title={title} />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChartCardBar;
