import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog2";
import { useScroll } from "framer-motion";

const CompairChart = ({ title, data1, data2, height }) => {
  const chartContainerRef = useRef(null);
const [color,setColor]=useState("")
  useEffect(() => {
    if (chartContainerRef.current) {
      const allMonths = [...new Set([...data1.map(item => item.Month_Name), ...data2.map(item => item.Month_Name)])];
      
     
      const seriesData1 = allMonths.map(month => {
        const dataItem = data1.find(item => item.Month_Name === month);
        return dataItem ? dataItem.total_cost : 0;
      });

      const seriesData2 = allMonths.map(month => {
        const dataItem = data2.find(item => item.Month_Name === month);
        return dataItem ? dataItem.total_cost : 0;
      });
      console.log(seriesData1,'seriesData1')
      console.log(seriesData2,'seriesData2')
      const chartOptions = {
        chart: {
          type: "bar",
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
          categories: allMonths,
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
            name: 'Imported Jobcards',
            data: seriesData1,
            color: '#1e3a8a', // Orange
          },
          {
            name: 'Vehicle Entries',
            data: seriesData2,
            color: '#16a34a', // Purple
          },
        ],
      };

      // Set dynamically determined colors for series 2
  
      // Render the chart using Highcharts
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data1, data2, title]);

  return (
    <>
      <div ref={chartContainerRef} className={`w-full ${height ? height : "h-52"}`}></div>
    </>
  );
};

export default CompairChart;
