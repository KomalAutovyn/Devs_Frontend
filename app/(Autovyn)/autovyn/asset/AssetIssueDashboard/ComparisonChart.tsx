import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const ComparisonChart = ({ combinedData, height}) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      Highcharts.chart(chartRef.current, {
        chart: {
          type: "column",
 backgroundColor: "transparent",
        },
        title: {
          text: "Issue Quantities Comparison",
        },
        xAxis: {
          categories: combinedData.map((item) => item.Category),
          title: {
            text: "Category",
          },
        },
        yAxis: {
          title: {
            text: "Issue Quantity",
          },
        },
        tooltip: {
          shared: true,
          pointFormat:
            '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y}</b><br/>',
        },
        plotOptions: {
          column: {
            grouping: false,
            shadow: false,
            borderWidth: 0,
          },
        },
        series: [
          {
            name: "Available",
            data: combinedData.map((item) => item.Available),
            color: "#89CFF0",
            pointPlacement: -0.2,
          },
          {
            name: "Issue",
            data: combinedData.map((item) => item.Issue),
            color: "#00428c",
            pointPlacement: 0.2,
          },
        ],
      });
    }
  }, [combinedData]);

  return (
    <div 
    ref={chartRef} 
    className={`w-full ${height ? height : "h-52"}`}>
    </div>
  );
};

export default ComparisonChart;
