"use client";
import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import exporting from "highcharts/modules/exporting";
import fullScreen from "highcharts/modules/full-screen"; // Import fullscreen module
import ExcelJS from "exceljs"; // Import the ExcelJS library
import { saveAs } from "file-saver"; // To save the file
import { Button } from "@/components/ui/button";

// Initialize the exporting and fullscreen modules
if (typeof Highcharts === 'object') {
  exporting(Highcharts);
  fullScreen(Highcharts); // Initialize fullscreen module
}

const ChartCard = ({ title, data, height, currentcolor,DATE_FROM,DATE_TO,heading }) => {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null); // Ref to store the chart instance

  const exportToExcel = () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Chart Data');

    // Add the title
    worksheet.addRow([`${heading} ---> ${title} ---> Date From ${DATE_FROM} To ${DATE_TO}`]);


    // Add the headers
    worksheet.addRow(['Name', 'Previous Year Data', 'Current Year Data']);

    // Add the data
    data.forEach(item => {
      worksheet.addRow([
        item.loc_code,
        parseFloat(item.chart_data_prev_year).toFixed(2),
        parseFloat(item.chart_data_current_year).toFixed(2)
      ]);
    });

    // Style the title row
    worksheet.getRow(1).font = { bold: true, size: 14 };
    worksheet.getRow(2).font = { bold: true };

    // Auto width for each column
    worksheet.columns.forEach(column => {
      const maxLength = column.values.reduce((max, cell) => {
        const value = typeof cell === 'string' ? cell : String(cell || '');
        return Math.max(max, value.length);
      }, 10);
      column.width = maxLength + 2;
    });

    // Create the Excel file and trigger download
    workbook.xlsx.writeBuffer().then(buffer => {
      const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      saveAs(blob, `${title}.xlsx`);
    });
  };

  useEffect(() => {
    if (chartContainerRef.current) {
      const uniqueLocCodes = Array.from(new Set(data.map(item => item.loc_code)));

      const prevYearData = uniqueLocCodes.map(loc => {
        const found = data.find(item => item.loc_code === loc);
        return found ? found.chart_data_prev_year : 0;
      });

      const currentYearData = uniqueLocCodes.map(loc => {
        const found = data.find(item => item.loc_code === loc);
        return found ? found.chart_data_current_year : 0;
      });

      const chartOptions = {
        chart: {
          type: "column",
          backgroundColor: "transparent", // Keep the background transparent for normal mode
          plotBackgroundColor: "transparent", // Optional: set a light background for plots
        },
        title: {
          text: `${title}`,
          style: {
            fontSize: "14px",
            fontWeight: "normal",
            color: "#999999",
            textTransform: "capitalize",
          },
        },
        xAxis: {
          categories: uniqueLocCodes,
          labels: {
            style: {
              fontSize: "10px",
              color: "#999999",
              fontWeight: "bold",
            },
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
              fontSize: "7px",
              color: "#999999",
            },
          },
        },
        tooltip: {
          headerFormat: '<span style="font-size:15px; color:#FFFFFF;">{point.key}</span><table>',
          pointFormat:
            '<tr><td style="color:{series.color};padding:0;font-size:15px">{series.name}: </td>' +
            '<td style="padding:0;font-size:15px; color:#FFFFFF;">{point.y:.2f}</td></tr>', // Use .2f for two decimal places
          footerFormat: "</table>",
          shared: true,
          useHTML: true,
          backgroundColor: "#333",
          style: {
            color: "#FFFFFF",
          },
        },
        plotOptions: {
          column: {
            shadow: true,
          },
          series: {
            animation: {
              duration: 2000,
              easing: "easeOutBounce",
            },
          },
        },
        series: [
          {
            name: "Previous",
            data: prevYearData,
            color: "#7cb5ec",
          },
          {
            name: "Current",
            data: currentYearData,
            color: currentcolor,
          },
        ],
      };

      // Create the chart instance and store it in the ref
      chartRef.current = Highcharts.chart(chartContainerRef.current, chartOptions);

      // Change background color when entering fullscreen
      Highcharts.addEvent(chartRef.current, 'fullscreen', function () {
        // Set the body background color to white
        document.body.style.backgroundColor = "white";
        this.container.style.backgroundColor = "white"; // Set the background color to white on fullscreen
        if (this.plotBackground) {
          this.plotBackground.style.fill = "white"; // Set the plot background to white on fullscreen
        }
      });

      // Change background color when exiting fullscreen
      Highcharts.addEvent(chartRef.current, 'fullscreen.exit', function () {
        // Reset body background color
        document.body.style.backgroundColor = ""; // Reset to default body background
        this.container.style.backgroundColor = "transparent"; // Reset background when exiting fullscreen
        if (this.plotBackground) {
          this.plotBackground.style.fill = "transparent"; // Reset plot background when exiting fullscreen
        }
      });
    }
  }, [data, currentcolor]);

  const handleFullscreen = () => {
    chartRef.current.fullscreen.open(); // Open fullscreen
  };

  return (
    <div className="">
      <div ref={chartContainerRef} className={`w-full bg-white dark:bg-primary dark:bg-opacity-10 ${height ? height : "h-52"}`} />
      <div className="mt-2">
        <Button onClick={exportToExcel} size={"sm"} className="bg-primary text-white p-2 rounded ml-2">
          Export to Excel
        </Button>
      </div>
    </div>
  );
};

export default ChartCard;
