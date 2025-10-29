"use client";
import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import { MdOutlineStorage } from "react-icons/md";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog2";

const ChartCard = ({ title, data, height, branches }) => {
  const chartContainerRef = useRef(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const chartTypes = ["column", "bar"];

  const [type, setType] = useState(() => {
    const randomIndex = Math.floor(Math.random() * chartTypes.length);
    return chartTypes[randomIndex];
  });

  useEffect(() => {
    if (chartContainerRef.current) {
     
      const chartOptions = {
        chart: {
          type: type,
          backgroundColor: "transparent",
          options3d: {
            enabled: true,
            alpha: 15,
          },
        },
        title: {
          text: `${title} `,
          skew3d: true,
          style: {
            fontSize: "14px",
            fontWeight: "normal",
            color: "#999999",
            textTransform: "capitalize",
          },
        },
        xAxis: {
          categories: data.map(item => {
            const branch = branches?.find(loc => loc.value == item.loc_code);
            console.log(branch,"branch")
            return branch ? branch.label : 'Unknown Branch';
          }),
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
          min: Math.min(0, Math.min(...data.map(item => item.total_cash_short))),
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
          plotLines: [{
            value: 0,
            color: 'red',
            width: 2,
          }],
        },
        tooltip: {
          headerFormat:
            '<span style="font-size:18px; color:#FFFFFF;">{point.key}</span><table>',
          pointFormat:
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Short Balance: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.short:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Opening Bal: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_opening_bal:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Cash Receipt: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_cash_receipt:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Cash Payment: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_cash_payment:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Bank Deposit: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_bank_deposite:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Closing Bal: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_closing_bal:.1f}</td></tr>' +
            '<tr><td style="color:#FFFFFF;padding:0;font-size:18px">Total Physical Bal: </td>' +
            '<td style="padding:0;font-size:18px; color:#FFFFFF;">{point.total_physical_bal:.1f}</td></tr>',
          footerFormat: '</table>',
          shared: true,
          useHTML: true,
          backgroundColor: '#333',
          style: {
            color: '#FFFFFF',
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
          },
        },
        series: [
          {
            data: data.map((item) => {
              let color;
              if (item.total_cash_short < 0) {
                color = 'red'; // Negative value
              } else if (item.total_cash_short > 0) {
                color = 'blue'; // Positive value
              } else {
                color = 'green'; // Zero value
              }

              return {
                y: item.total_cash_short,
                color: color,
                short: item.total_cash_short,
                total_opening_bal: item.total_opening_bal,
                total_physical_bal: item.total_physical_bal,
                total_closing_bal: item.total_closing_bal,
                total_cash_receipt: item.total_cash_receipt,
                total_cash_payment: item.total_cash_payment,
                total_bank_deposite: item.total_bank_deposite,
              };
            }),
          },
        ],
      };
      Highcharts.chart(chartContainerRef.current, chartOptions);
    }
  }, [data, type]);

  const handleChartTypeChange = (newType) => {
    setType(newType);
  };

  return (
    <>
      <div className="w-full">
        <Popover>
          <PopoverTrigger asChild>
            <button className="cursor-pointer">
              <MdOutlineStorage />
            </button>
          </PopoverTrigger>
          <PopoverContent className="shadow">
            <button
              className="col-span-12 capitalize hover:bg-primary hover:bg-opacity-15 w-full px-2 text-left"
              onClick={() => setIsDialogOpen(true)}
            >
              Full Screen
            </button>
            <div className="grid grid-cols-12">
              {chartTypes.map(
                (chartType) =>
                  chartType !== type && (
                    <button
                      key={chartType}
                      onClick={() => handleChartTypeChange(chartType)}
                      className="col-span-12 capitalize hover:bg-primary hover:bg-opacity-15 w-full px-2 text-left"
                    >
                      {chartType}
                    </button>
                  )
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div
        ref={chartContainerRef}
        className={`w-full ${height ? height : "h-52"}`}
      ></div>
   
    </>
  );
};

export default ChartCard;
