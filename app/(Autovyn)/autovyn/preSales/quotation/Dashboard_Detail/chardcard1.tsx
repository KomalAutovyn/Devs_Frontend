"use client";
import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import Highcharts3D from "highcharts/highcharts-3d";
import { Button } from "@/components/ui/button";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import fullScreen from "highcharts/modules/full-screen";
// Initialize the 3D module
Highcharts3D(Highcharts);


const ThreeDColumnChart = ({ title, data, height = 400 }) => {
  const chartRef = useRef(null);

  const exportToExcel = () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Location Wise Data");

    // Add title
    worksheet.addRow([
      `${title} DASHBOARD`,
    ])
    // Add headers
    worksheet.addRow(["Location Name", "No. Of Enquiry"]);
console.log(data,'komalaala')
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

    const categories = data.map((item) => item.label);
    const values = data.map((item) => item.value);

    if (chartRef.current) {
      Highcharts.chart(chartRef.current, {
        chart: {
          type: "column",
          options3d: {
            enabled: true,
            alpha: 0,
            beta: 0,
            depth: 70,
            viewDistance: 5,
          },
          height,
          backgroundColor: "transparent",
        },
        colors: ['#D6F0FF', '#89CFF0', '#62B6F0', '#5DADE2', '#3498DB', '#2F80ED', '#1A5276'],
        title: {
          text: title || "Default Chart Title",
        },
        xAxis: {
         categories: categories,
          labels: {
            style: {
              fontSize: "10px",
              color: "#999999",
              fontWeight: "bold",
            },
          },
        },
        yAxis: {
          title: {
            text: "",
            margin: 20,
          },
          labels: {
            style: {
              fontSize: "7px",
              color: "#999999",
            },
          },
        },
        plotOptions: {
          column: {
            depth: 40,
          },
        },
        series: [
          {
            name: "Total Enquiry",
            data: values,
            colorByPoint: true, // Needed to apply different colors per column
          },
        ],
      });
    }
  }, [title, data, height]);

  return (
  <div className="">
  <div
    ref={chartRef}
    className={`w-full min-h-[400px]`}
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
</div>
  );
};

export default ThreeDColumnChart;
