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
    ];
    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  };
  const [color, setColor] = useState(getRandomColor());
  useEffect(() => {
    if (chartContainerRef.current) {
      // Sort data by month order
  console.log(data, 'data')

      const sortedData = data.slice().sort((a, b) => {
        const monthsOrder = [
          "January", "February", "March", "April", 
          "May", "June", "July", "August", 
          "September", "October", "November", "December"
        ];
        return monthsOrder.indexOf(a.Month) - monthsOrder.indexOf(b.Month);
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
          categories: sortedData.map((item) => item.Month),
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
            data: sortedData.map((item) => item.Count),
            color: "#9370DB",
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
