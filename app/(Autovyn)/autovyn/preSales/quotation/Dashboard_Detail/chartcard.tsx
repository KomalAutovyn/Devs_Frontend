"use client";
import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import VariablePie from "highcharts/modules/variable-pie";
import fullScreen from "highcharts/modules/full-screen";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { Button } from "@/components/ui/button";
// Initialize the variable-pie module
if (typeof Highcharts === "object") {
  VariablePie(Highcharts);
}

const VariablePieChart = ({ title, data, height = 500 }) => {
  const chartContainerRef = useRef(null);

  const exportToExcel = () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Source Of Enquiry Wise Data");

    // Add title
    worksheet.addRow([
      `${title} DASHBOARD`,
    ])

    // Add headers
    worksheet.addRow(["Source Name", "No. Of Enquiry"]);
console.log(data,'datadatadata')
    // Add data rows
    data.forEach((item) => {
      worksheet.addRow([item.label, item.value]);
    });

    // Style
    worksheet.getRow(1).font = { bold: true, size: 14 };
    worksheet.getRow(2).font = { bold: true };

    // Auto column width
    worksheet.columns.forEach((column) => {
      const maxLength = column.values.reduce((max, cell) => {
        const value = typeof cell === "string" ? cell : String(cell || "");
        return Math.max(max, value.length);
      }, 10);
      column.width = maxLength + 2;
    });

    // Download Excel
    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(blob, `${title}.xlsx`);
    });
  };


  const handleFullscreen = () => {
    chartRef.current?.fullscreen?.open();
  };
  useEffect(() => {
    if (!chartContainerRef.current) return;
  
    const pieData = data.map(item => ({
      name: item.label,
      y: item.value,     // Controls size of slice
      z: item.value,     // Controls radius (thickness) – can be same as value or fixed
    }));
  
    Highcharts.chart(chartContainerRef.current, {
      chart: {
        type: "variablepie",
        height: height,
        backgroundColor: "transparent",
      },
      title: {
        text: title,
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          color: "#333",
        },
      },
      tooltip: {
        headerFormat: "",
        pointFormat:
          '<span style="color:{point.color}">\u25CF</span> <b>{point.name}</b><br/>' +
          "Enquiries: <b>{point.y}</b><br/>",
      },
      plotOptions: {
        variablepie: {
          dataLabels: {
            enabled: true,
            format: "<b>{point.name}</b>: {point.y}",
            style: {
              fontSize: "12px",
              textOutline: "none",
              color: "#000000",
            },
            distance: 15, // distance from slice center
          },
        },
      },
      series: [
        {
          minPointSize: 30, // Make minimum slices bigger
          innerSize: "30%", // Smaller = thicker
          size: "100%",     // Full container size
          zMin: 1,
          name: "Source of Enquiry",
          borderRadius: 5,
          data: pieData,
          colors: [
            "#4caefe",
            "#3dc3e8",
            "#2dd9db",
            "#1feeaf",
            "#0ff3a0",
            "#00e887",
            "#23e274",
          ],
        },
      ],
    });
  }, [data, title, height]);

  return ( <div className="">
  <div
    ref={chartContainerRef}
    className={`w-full bg-white dark:bg-primary dark:bg-opacity-10 ${
      height ? height : "h-52"
    }`}
  />
  <div className="mt-2 flex gap-2">
    <Button
      onClick={exportToExcel}
      size={"sm"}
      className="bg-primary text-white p-2 rounded"
    >
      Export to Excel
    </Button>
    <Button
      onClick={handleFullscreen}
      size={"sm"}
      className="bg-secondary text-white p-2 rounded"
    >
      Fullscreen
    </Button>
  </div>
</div> );
};

export default VariablePieChart;