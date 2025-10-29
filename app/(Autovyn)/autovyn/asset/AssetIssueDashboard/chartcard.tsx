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

const ChartCard = ({ title, data, height }) => {
  const chartContainerRef = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [type, setType] = useState("column");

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

  useEffect(() => {
    if (chartContainerRef.current) {
      const seriesData = data?.map((item) => ({
        y: item.Total_Issued,
        Issue_Qty: item.Total_Issued,
        color: getRandomColor(),
        totalIssued: item.Total_Issued,
        totalRevoke: item.Total_Revoke,
        pendingIssue: item.Pending_Issue,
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
          categories: data?.map((item) => item.EMPNAME),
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
        tooltip: {
          shared: true,
          useHTML: true,
          formatter: function () {
            const empName = this.x;
            const totalIssued = this.points[0].point.totalIssued;
            const totalRevoke = this.points[0].point.totalRevoke;
            const pendingIssue = this.points[0].point.pendingIssue;

            return `
              <strong>${empName}</strong><br/>
              Issued: ${totalIssued}<br/>
              Revoke: ${totalRevoke}<br/>
              Issue Pending: ${pendingIssue}
            `;
          },
        },
        series: [
          {
            name: "Issued Asset",
            data: seriesData,
            dataLabels: {
              enabled: true,
              style: {
                fontSize: "9px",
                color: "#666666",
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

export default ChartCard;
