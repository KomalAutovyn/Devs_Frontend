"use client";
import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import { MdOutlineStorage } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog2";
import FullScreenChart from "@/components/fullscrrenchart";

const ChartCard = ({ title, data, height }) => {
  const chartContainerRef = useRef(null);
  const chartBigRef = useRef(null);
  const [dropdown, setDropdown] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const chartTypes = ["column", "bar"];
  const [type, setType] = useState(chartTypes[Math.floor(Math.random() * chartTypes.length)]);

  const getRandomColor = () => {
    const vibrantColors = [
      "#FFD700", // Gold
      "#32CD32", // Lime Green
      "#00FFFF", // Cyan
      "#1E90FF", // Dodger Blue
      "#FF6347", // Tomato
      "#FF4500", // Orange Red
      "#FF69B4", // Hot Pink
      "#7FFF00", // Chartreuse
      "#6A5ACD", // Slate Blue
      "#FF1493", // Deep Pink
      "#7B68EE", // Medium Slate Blue
      "#FFFF00", // Yellow
      "#FFA500", // Orange
      "#00FF00", // Lime
      "#FF00FF", // Magenta
      "#00BFFF", // Deep Sky Blue
      "#FF7F50", // Coral
      "#FF8C00", // Dark Orange
      "#40E0D0", // Turquoise
      "#8A2BE2", // Blue Violet
      "#DA70D6", // Orchid
      "#E9967A", // Dark Salmon
      "#DC143C", // Crimson
      "#7CFC00", // Lawn Green
      "#ADFF2F", // Green Yellow
      "#FF69B4", // Hot Pink
      "#FF4500", // Orange Red
      "#B0E0E6", // Powder Blue
      "#00FA9A", // Medium Spring Green
      "#00FF7F", // Spring Green
      "#FFDAB9", // Peach Puff
      "#FF1493", // Deep Pink
      "#B22222", // Firebrick
      "#8B0000", // Dark Red
      "#20B2AA", // Light Sea Green
      "#48D1CC", // Medium Turquoise
      "#191970", // Midnight Blue
      "#0000FF", // Blue
      "#008B8B", // Dark Cyan
      "#228B22", // Forest Green
      "#8FBC8F", // Dark Sea Green
      "#556B2F", // Dark Olive Green
      "#F0E68C", // Khaki
      "#8B4513", // Saddle Brown
      "#B8860B", // Dark Goldenrod
      "#DEB887", // Burly Wood
      "#4682B4", // Steel Blue
      "#5F9EA0", // Cadet Blue
      "#D2691E", // Chocolate
      "#D2B48C", // Tan
      "#9932CC", // Dark Orchid
      "#4B0082", // Indigo
      "#6B8E23", // Olive Drab
      "#BC8F8F", // Rosy Brown
      "#4169E1", // Royal Blue
      "#4682B4", // Steel Blue
      "#CD5C5C", // Indian Red
      "#696969", // Dim Gray
      "#708090", // Slate Gray
      "#FFB6C1", // Light Pink
      "#87CEEB", // Sky Blue
      "#FF6347", // Tomato
      "#F08080", // Light Coral
      "#00FF00", // Lime
      "#EE82EE", // Violet
      "#DB7093", // Pale Violet Red
      "#FFA07A", // Light Salmon
      "#7B68EE", // Medium Slate Blue
      "#00CED1", // Dark Turquoise
      "#FF00FF", // Magenta
      "#8A2BE2", // Blue Violet
      "#FFD700", // Gold
      "#9370DB", // Medium Purple
      "#98FB98", // Pale Green
      "#FA8072", // Salmon
      "#20B2AA", // Light Sea Green
      "#FF4500", // Orange Red
      "#DC143C", // Crimson
      "#2E8B57", // Sea Green
      "#FF1493", // Deep Pink
      "#BDB76B", // Dark Khaki
      "#F4A460", // Sandy Brown
      "#FF69B4", // Hot Pink
      "#DAA520", // Goldenrod
      "#FF6347", // Tomato
      "#8B008B", // Dark Magenta
      "#FFDEAD", // Navajo White
      "#B0C4DE", // Light Steel Blue
      "#FAFAD2", // Light Goldenrod Yellow
      "#4682B4", // Steel Blue
      "#F5DEB3", // Wheat
      "#6495ED", // Cornflower Blue
      "#40E0D0", // Turquoise
      "#00FF7F", // Spring Green
      "#8B4513", // Saddle Brown
      "#A52A2A", // Brown
      "#000080", // Navy
    ];
    
    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };
  const [color, setColor] = useState(getRandomColor());
  useEffect(() => {
    if (chartContainerRef.current) {
      // Sort data by month order
      const sortedData = data.slice().sort((a, b) => {
        const monthsOrder = [
          "January", "February", "March", "April", 
          "May", "June", "July", "August", 
          "September", "October", "November", "December"
        ];
        return monthsOrder.indexOf(a.Month_Name) - monthsOrder.indexOf(b.Month_Name);
      });
  
      const chartOptions = {
        chart: {
          type: "column",
          backgroundColor: "transparent",
        },
        title: {
          text: title,
          style: {
            fontSize: "20px",
            fontWeight: "bold",
            color: "#999999",
            textTransform: "capitalize",
          },
        },
        xAxis: {
          categories: sortedData.map((item) => item.Month_Name),
          labels: {
            style: {
              fontSize: "14px",
              fontWeight: "normal",
              color: "#999999",
            },
          },
          title: {
            text: null,
            color: "#999999",
          },
        },
        yAxis: {
          min: 0,
          title: {
            text: '',
            align: "high",
            color: "#999999",
          },
          labels: {
            style: {
              fontSize: "12px",
              fontWeight: "normal",
              color: "#999999",
            },
          },
        },
        tooltip: {
          headerFormat: '<span style="font-size:14px; color:#999999;">{point.key}</span><table>',
          pointFormat: '<tr><td style="color:{series.color};padding:0;font-size:14px">{series.name}: </td>' +
            '<td style="padding:0;font-size:14px; color:#999999;">{point.y}</td></tr>',
          footerFormat: "</table>",
          shared: false,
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
            name: 'value',
            data: sortedData.map((item) => item.total_cost),
            color: getRandomColor(),
          },
          // Add more series as needed
        ],
      };
  
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data]);
  
  const handleChartTypeChange = (newType) => {
    setType(newType);
    setDropdown(false);
  };

  return (
    <>
      <div className="w-full">
        <Popover>
        </Popover>
      </div>
      <div ref={chartContainerRef} className={`w-full ${height ? height : "h-52"}`}></div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full h-full max-w-screen-lg xs:h-[550px]">
          <DialogHeader>
            <DialogDescription>
              <FullScreenChart
                data={data}
                type={type}
                title={title}
                color={color}
              />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChartCard;
