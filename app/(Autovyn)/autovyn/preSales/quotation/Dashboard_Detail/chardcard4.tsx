"use client";
import React, { useEffect, useRef } from "react";
import Highcharts from "highcharts";
import exporting from "highcharts/modules/exporting";
import fullScreen from "highcharts/modules/full-screen";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { Button } from "@/components/ui/button";

// Initialize Highcharts modules
if (typeof Highcharts === 'object') {
  exporting(Highcharts);
  fullScreen(Highcharts);
}

const ChartCardBar2 = ({
  title,
  data,
  height,
  currentcolor,
}) => {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null)

  const exportToExcel = () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sales Person Wise Data");

    // Add title
    worksheet.addRow([
      `${title} DASHBOARD`,
    ]);

    // Add headers
    worksheet.addRow(["Sales Person Name", "No. Of Enquiry"]);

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

  useEffect(() => {
    if (!chartContainerRef.current || !data || data.length === 0) return;

    const categories = data.map((item) => item.label);
    const values = data.map((item) => item.value);

    const chartOptions = {
      chart: {
        type: "column",
        backgroundColor: "transparent",
      },
      title: {
        text: title,
        style: {
          fontSize: "14px",
          fontWeight: "normal",
          color: "#999999",
          textTransform: "capitalize",
        },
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
        headerFormat:
          '<span style="font-size:15px; color:#FFFFFF;">{point.key}</span><table>',
        pointFormat:
          '<tr><td style="color:{series.color};padding:0;font-size:15px">{series.name}: </td>' +
          '<td style="padding:0;font-size:15px; color:#FFFFFF;">{point.y}</td></tr>',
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
          name: "Enquiry Count",
          data: values,
          color: currentcolor,
        },
      ],
    };

    chartRef.current = Highcharts.chart(chartContainerRef.current, chartOptions);

    // Fullscreen background behavior
    Highcharts.addEvent(chartRef.current, "fullscreen", function () {
      document.body.style.backgroundColor = "white";
      this.container.style.backgroundColor = "white";
      if (this.plotBackground) {
        this.plotBackground.style.fill = "white";
      }
    });

    Highcharts.addEvent(chartRef.current, "fullscreen.exit", function () {
      document.body.style.backgroundColor = "";
      this.container.style.backgroundColor = "transparent";
      if (this.plotBackground) {
        this.plotBackground.style.fill = "transparent";
      }
    });
  }, [data, currentcolor]);

  const handleFullscreen = () => {
    chartRef.current?.fullscreen?.open();
  };

  return (
    <div className="">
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
    </div>
  );
};

export default ChartCardBar2;