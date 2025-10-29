import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const ComparisonChart1 = ({ combinedData, height }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current || !combinedData || combinedData.length === 0) return;

    // Determine data structure
    const isDSEData = combinedData[0]?.name && combinedData[0]?.value !== undefined;

    const options = {
      chart: {
        type: "column",
        backgroundColor: "transparent",
      },
      title: {
        text: isDSEData ? "MODEL WISE ENQUIRY" : "COMPARISON CHART",
      },
      xAxis: {
        categories: isDSEData
          ? combinedData.map((item) => item.name)
          : combinedData.map((item) => item.Category),
        title: {
          text: isDSEData ? "MODEL NAME" : "CATEGORY",
        },
      },
      yAxis: {
        title: {
          text: isDSEData ? "ENQ.COUNT" : "QUANTITY",
        },
        allowDecimals: false,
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
      series: isDSEData
        ? [
            {
              name: "Enquiries",
              data: combinedData.map((item) => item.value),
              color: "#89CFF0",
            },
          ]
        : [
            {
              name: "COUNT",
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
    };

    Highcharts.chart(chartRef.current, options);
  }, [combinedData]);

  return (
    <div
      ref={chartRef}
      className={`w-full ${height ? height : "h-52"}`}
    ></div>
  );
};

export default ComparisonChart1;
