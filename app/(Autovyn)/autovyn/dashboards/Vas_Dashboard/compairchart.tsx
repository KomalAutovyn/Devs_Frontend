import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";

const CompairChart = ({ title, data, height, TotalCarSale }) => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    if (chartContainerRef.current) {
      const allMonths = [
        ...new Set([
          ...(data.FilmFrontNexa?.map((item) => item.Location) || []),
          ...(data.FilmFullNexa?.map((item) => item.Location) || []),
          ...(data.FilmRSNexa?.map((item) => item.Location) || []),
        ]),
      ];

      // Calculate penetration
      const calculatePenetration = (itemData, totalCarSale) => {
        return itemData?.map((item) => {
          const totalSale = totalCarSale?.find(
            (sale) => sale.loc_code.toUpperCase() === item.Location.toUpperCase()
          );

          const penetration =
            totalSale && totalSale.chart_data > 0
              ? (item.TotalCount / totalSale.chart_data) * 100
              : 0;

          return {
            ...item,
            total_car_sale: totalSale ? totalSale.chart_data : "No data",
            penetration: penetration.toFixed(2), // Add penetration percentage
          };
        });
      };

      // Apply penetration calculation for each dataset
      const penetrationData1 = calculatePenetration(data.FilmFrontNexa, TotalCarSale);
      const penetrationData2 = calculatePenetration(data.FilmFullNexa, TotalCarSale);
      const penetrationData3 = calculatePenetration(data.FilmRSNexa, TotalCarSale);

      const seriesData1 = allMonths.map((month) => {
        const dataItem = penetrationData1.find((item) => item.Location === month);
        return dataItem ? { y: dataItem.TotalCount, penetration: dataItem.penetration } : { y: 0, penetration: 0 };
      });

      const seriesData2 = allMonths.map((month) => {
        const dataItem = penetrationData2.find((item) => item.Location === month);
        return dataItem ? { y: dataItem.TotalCount, penetration: dataItem.penetration } : { y: 0, penetration: 0 };
      });

      const seriesData3 = allMonths.map((month) => {
        const dataItem = penetrationData3.find((item) => item.Location === month);
        return dataItem ? { y: dataItem.TotalCount, penetration: dataItem.penetration } : { y: 0, penetration: 0 };
      });

      // Extract car sale data for each location
      const carSaleData = allMonths.map((month) => {
        const carSaleItem = TotalCarSale?.find(
          (item) => item.loc_code.toUpperCase() === month.toUpperCase()
        );
        return carSaleItem ? carSaleItem.chart_data : 0; // Total car sales
      });

      const totalFrontNexaCount = data.FilmFrontNexa?.reduce((sum, item) => sum + item.TotalCount, 0) || 0;
      const totalFullNexaCount = data.FilmFullNexa?.reduce((sum, item) => sum + item.TotalCount, 0) || 0;
      const totalRSNexaCount = data.FilmRSNexa?.reduce((sum, item) => sum + item.TotalCount, 0) || 0;

      const total = (totalFrontNexaCount + totalFullNexaCount + totalRSNexaCount).toFixed(2);

      const chartOptions = {
        chart: {
          type: "bar",
          backgroundColor: "transparent",
        },
        title: {
          text: `${title} - (${total})`,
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
            text: "",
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
          headerFormat:
            '<span style="font-size:14px; color:#999999;">{point.key}</span><table>',
          pointFormat:
            '<tr><td style="color:{series.color};padding:0;font-size:14px">{series.name}: </td>' +
            '<td style="padding:0;font-size:14px; color:#999999;">{point.y}</td></tr>' +
            '<tr><td style="color:#999999;padding:0;font-size:14px">Penetration: </td>' +
            '<td style="padding:0;font-size:14px; color:#999999;">{point.penetration}%</td></tr>', // Added penetration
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
            name: "Film - Front",
            data: seriesData1,
            color: "#1e3a8a",
          },
          {
            name: "Film - Full",
            data: seriesData2,
            color: "#16a34a",
          },
          {
            name: "Film - Rear & Side",
            data: seriesData3,
            color: "#7f1d1d",
          },
          {
            name: "New Car Sales", // New series for car sales
            data: carSaleData,
            color: "#f59e0b", // Color for car sales series
          },
        ],
      };

      // Render the chart using Highcharts
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, title, TotalCarSale]);

  return (
    <>
      <div
        ref={chartContainerRef}
        className={`w-full ${height ? height : "h-52"}`}
      ></div>
    </>
  );
};

export default CompairChart;
