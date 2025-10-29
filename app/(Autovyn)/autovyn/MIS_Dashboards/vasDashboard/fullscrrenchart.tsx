import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";

const FullScreenChart = ({ data, type, title, color, TotalCarSale, showPenetration, showSum }) => {
  const chartContainerRef = useRef(null);
  function getRandomColor() {
    const vibrantColors = [
      // "#FF6347", // Tomato
      // "#FFA500", // Orange
      "#FFD700", // Gold
      "#32CD32", // Lime Green
      "#00FFFF", // Cyan
      "#1E90FF", // Dodger Blue
    ];
    return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
  }
  useEffect(() => {
    if (chartContainerRef.current) {
      const sum = data?.reduce((acc, item) => acc + item.chart_data, 0);
      const allMonths = [
        ...new Set([...(data?.map((item) => item.loc_code) || [])]),
      ];
      // Function to calculate penetration percentage and get total car sale
      const calculatePenetration = (itemData, totalCarSale) => {
        return itemData.map((item) => {
          const totalSale = totalCarSale?.find(
            (sale) =>
              sale.loc_code.toUpperCase() === item.loc_code.toUpperCase()
          );

          const penetration =
            totalSale && totalSale.chart_data > 0
              ? (item.chart_data / totalSale.chart_data) * 100
              : 0;

          return {
            ...item,
            total_car_sale: totalSale ? totalSale.chart_data : "No data",
            penetration: penetration.toFixed(2) + "%",
          };
        });
      };
      const carSaleData = allMonths.map((month) => {
        const carSaleItem = TotalCarSale?.find(
          (item) => item.loc_code.toUpperCase() === month.toUpperCase()
        );
        return carSaleItem ? carSaleItem.chart_data : 0;
      });
      const penetrationData = calculatePenetration(data, TotalCarSale);

      const chartOptions = {
        chart: {
          type: "bar",
          backgroundColor: "transparent",
          options3d: {
            enabled: true,
            alpha: 15,
          },
          height: "60%",
        },
        title: {
          text: showSum ? `${title} - (${sum.toFixed(2)})` : `${title}`,
          skew3d: true,
          style: {
            fontSize: "16px",
            fontWeight: "normal",
            color: "#999999",
            textTransform: "capitalize",
          },
        },
        xAxis: {
          categories: penetrationData.map((item) => item.loc_code),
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
            text: null,
            align: "high",
            color: "#999999",
          },
          labels: {
            style: {
              fontSize: "14px",
              fontWeight: "normal",
              color: "#999999",
            },
          },
        },
        tooltip: {
          headerFormat:
            '<span style="font-size:16px; color:#FFFFFF;">{point.key}</span><table>', // Adjust color here
          pointFormat: showPenetration
            ? '<tr><td style="color:{series.color};padding:0;font-size:12px">{series.name}: </td>' +
              '<td style="padding:0;font-size:12px; color:#FFFFFF;">{point.y:.1f}</td></tr>' + // Total car sale
              '<tr><td style="color:#FFFFFF;padding:0;font-size:12px">Penetration: </td>' +
              '<td style="padding:0;font-size:12px; color:#FFFFFF;">{point.penetration}</td></tr>' // Include penetration percentage
            : '<tr><td style="color:{series.color};padding:0;font-size:12px">{series.name}: </td>' +
              '<td style="padding:0;font-size:12px; color:#FFFFFF;">{point.y:.1f}</td></tr>',
          footerFormat: "</table>",
          shared: true,
          useHTML: true,
          backgroundColor: "#333",
          style: {
            color: "#FFFFFF",
          },
        },
        plotOptions: {
          series: {
            animation: {
              duration: 2000,
              easing: "easeOutBounce",
            },
          },
          column: {
            stacking: "normal",
            depth: 40,
            pointPadding: 0.2,
            borderWidth: 0,
            groupZPadding: "numeric value",
          },
          pie: {
            depth: "numeric value",
          },
        },
        series: [
          {
            name: title,
            data: penetrationData.map((item) => ({
              y: item.chart_data,
              total_car_sale: item.total_car_sale,
              penetration: item.penetration,
              color: getRandomColor(),
            })),
            color: "#f3f4f6",
          },
          showPenetration
            ? {
                name: "New Car Sales",
                data: carSaleData,
                color: "#f59e0b",
                tooltip: {
                  enabled: false,
                },
              }
            : null,
        ].filter(Boolean),
      };

      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, type, TotalCarSale]);

  return <div ref={chartContainerRef} className="w-full h-full"></div>;
};

export default FullScreenChart;
