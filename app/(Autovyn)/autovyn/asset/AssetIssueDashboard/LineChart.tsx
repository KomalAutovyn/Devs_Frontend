"use client";
import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";

const LineChart = ({ title, data, height }) => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    if (chartContainerRef.current) {
      // Prepare the series data for each period type (Weekly, Monthly, Quarterly)
      const weeklyData = data
        ?.filter((item) => item.periodType === "Weekly")
        ?.map((item) => ({
          y: item.Issue_Qty, // y is the value (Issue_Qty)
          name: item.period, // name is the period (e.g., "Week 1")
        }));

      const monthlyData = data
        ?.filter((item) => item.periodType === "Monthly")
        ?.map((item) => ({
          y: item.Issue_Qty,
          name: item.period,
        }));

      const quarterlyData = data
        ?.filter((item) => item.periodType === "Quarterly")
        ?.map((item) => ({
          y: item.Issue_Qty,
          name: item.period,
        }));

      const chartOptions = {
        chart: {
          type: "line",
          backgroundColor: "transparent",
          events: {
            load() {
              const chart = this;

              // Add custom labels for the data period types
              chart.renderer
                .label(
                  `<span style="color: #0076CE">⬤ Weekly</span><br>
                   <span style="color: #00FFFF">⬤ Monthly</span><br>
                   <span style="color: #ADD8E6">⬤ Quarterly</span>`,
                  chart.plotWidth - (-90), // X position (adjust for your layout)
                  5 // Y position (adjust for your layout)
                )
                .css({
                  color: "#666666",
                  fontSize: "12px",
                  textAlign: "right",
                })
                .attr({
                  zIndex: 5,
                })
                .add();
            },
          },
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
          labels: {
            enabled: false,
          },
          tickLength: 0, // Removes the tick marks on the x-axis
          title: {
            text: null, // No title on x-axis
          },
        },
        yAxis: {
          title: {
            text: "Number of Assets Issued",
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
          shared: false, // Only show the hovered series' data
          split: false, // Show one point's tooltip at a time
          pointFormat:
            '<span style="color:{series.color};font-size:10px;">{series.name}: <b>{point.y}</b></span>',
        },
        legend: {
          layout: "vertical",
          align: "right",
          verticalAlign: "middle",
          itemStyle: {
            color: "#666666",
            fontWeight: "normal",
          },
          symbolRadius: 0, // Square symbols
        },
        plotOptions: {
          series: {
            states: {
              hover: {
                enabled: true,
                lineWidthPlus: 2, // Slightly emphasize the hovered line
              },
            },
            marker: {
              enabled: true, // Show markers on points
              radius: 4,
            },
          },
        },
        series: [
          {
            name: "Weekly",
            data: weeklyData,
            color: "#0076CE", // Blue for weekly
            showInLegend: true,
          },
          {
            name: "Monthly",
            data: monthlyData,
            color: "#00FFFF", // Green for monthly
            showInLegend: true,
          },
          {
            name: "Quarterly",
            data: quarterlyData,
            color: "#ADD8E6", // Red for quarterly
            showInLegend: true,
          },
        ],
      };

      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data]);

  return (
    <div
      ref={chartContainerRef}
      className={`w-full ${height ? height : "h-52"}`}
    ></div>
  );
};

export default LineChart;
