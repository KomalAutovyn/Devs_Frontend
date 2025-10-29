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

const ChartCardBar3 = ({ title, data, height, Type }) => {
  const chartContainerRef = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [type, setType] = useState(Type);

  const getRandomColor = () => {
    const vibrantColors = [
      "#89CFF0", "#00428C", "#005B99", "#0073A1",
      "#003B5C", "#002D4C", "#2F4F4F", "#4682B4",
      "#A9A9A9", "#5F9EA0", "#B0C4DE", "#C0C0C0", "#D3D3D3",
    ];
    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };

  const getYValue = (item) => {
    return item?.Issue_Qty ?? item?.Available ?? item?.Count ?? 0;
  };

  useEffect(() => {
    if (chartContainerRef.current && data?.length) {
      const seriesData = data.map((item) => ({
        y: getYValue(item),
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
          categories: data.map((item) => item.Category),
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
            name: "COUNT",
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

export default ChartCardBar3;
