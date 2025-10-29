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

const ChartCardBar = ({ title, data, height }) => {
  const chartContainerRef = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [type, setType] = useState("column");
  const getRandomColor = () => {
    const vibrantColors = [
      "#FFD700", // Gold
      "#32CD32", // Lime Green
      "#00FFFF", // Cyan
      "#1E90FF", // Dodger Blue
      "#FF4500", // Orange Red
      "#FF1493", // Deep Pink
      "#7FFF00", // Chartreuse
      "#8A2BE2", // Blue Violet
      "#FF69B4", // Hot Pink
      "#00FF7F", // Spring Green
      "#FF6347", // Tomato
      "#40E0D0", // Turquoise
      "#FF8C00", // Dark Orange
      "#ADFF2F", // Green Yellow
      "#FF00FF", // Magenta
    ];

    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };
  // const [color, setColor] = useState(getRandomColor());
  useEffect(() => {
    if (chartContainerRef.current) {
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
          categories: data?.map((item) => item?.Purchase_Date),
          labels: {
            style: {
              fontSize: "10px",
              fontWeight: "normal",
              color: "#666666",
            },
          },
          title: {
            text: null,
            color: "#666666",
          },
        },
        yAxis: {
          min: 0,
          title: {
            text: '',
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
          headerFormat: '<span style="font-size:10px;color:#666666;"><b>{point.key}</b></span><br/>',
          pointFormat: '<span style="color:{series.color};font-size:10px;"><b>{point.options.Asset_Name}</b></span><br/>' +
            '<span style="color:#666666;font-size:10px;">Purchase Amount: <b>{point.options.Purchase_value}</b></span>',
          shared: true,
          useHTML: true,
        },
        plotOptions: {
          column: {
            pointPadding: 0.2,
            borderWidth: 0,
          },
        },
        series: [
          {
            name: 'Assets',
            data: data?.map(item => ({
              y: item?.Purchase_value,
              Asset_Name: item?.Asset_Name,
              Purchase_value: item?.Purchase_value,
              color: getRandomColor()
            })),
          }
        ],
      };
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, type]);

  return (
    <>
      <div ref={chartContainerRef} className={`w-full ${height ? height : "h-52"}`}></div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full h-full max-w-screen-lg xs:h-[550px]">
          <DialogHeader>
            <DialogDescription>
              <FullScreenChart
                data={data}
                type={type}
                title={title}
              />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChartCardBar;
