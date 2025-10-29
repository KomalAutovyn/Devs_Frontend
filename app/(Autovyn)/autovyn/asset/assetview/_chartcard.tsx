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
import FullScreenChart from "@/components/fullscrrenchart";

const ChartCard = ({ title, data, height }) => {
    console.log(data, "shshshs")
    const chartContainerRef = useRef(null);
    const chartBigRef = useRef(null);
    const [dropdown, setDropdown] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const chartTypes = ["column", "bar"];
    const [type, setType] = useState("column");

    const getRandomColor = () => {
        const vibrantColors = [
            "#FFD700", // Gold
            "#32CD32", // Lime Green
            "#00FFFF", // Cyan
            "#1E90FF", // Dodger Blue
        ];
        return vibrantColors[Math.floor(Math.random() * vibrantColors.length)];
    };
    // const [color, setColor] = useState(getRandomColor());

    useEffect(() => {
        if (chartContainerRef.current) {
            const chartOptions = {
                chart: {
                    type: type,
                    backgroundColor: "transparent",
                },
                title: {
                    text: title,
                    style: {
                        fontSize: "20px",
                        fontWeight: "bold",
                        color: "#666666",
                        textTransform: "capitalize",
                    },
                },
                xAxis: {
                    categories: data?.map((item) => item?.year),
                    labels: {
                        style: {
                            fontSize: "10px",
                            fontWeight: "normal",
                            color: "#666666",
                        },
                    },
                    title: {
                        text: null,
                        color: "#666666",
                    },
                },
                yAxis: {
                    min: 0,
                    title: {
                        text: '',
                        align: "high",
                        color: "#666666",
                    },
                    labels: {
                        style: {
                            fontSize: "7px",
                            fontWeight: "normal",
                            color: "#666666",
                        },
                    },
                },
                tooltip: {
                    headerFormat: '<span style="font-size:10px; color:#666666;"><b>{point.key}</b></span><table>',
                    pointFormat: '<tr><td style="color:{series.color};padding:0;font-size:8px"><b>{series.name}</b>: </td>' +
                        '<td style="padding:0;font-size:8px; color:#666666;"><b>{point.y}</b></td></tr>',
                    footerFormat: "</table>",
                    shared: false,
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
                        name: 'Annual Depreciation',
                        data: data.map((item) => parseInt(item?.annualDepreciation)),
                        color: "#FFD700", // Gold
                    },
                    {
                        name: 'Accumulated Depreciation',
                        data: data.map((item) => parseInt(item?.accumulatedDepreciation)),
                        color: "#1E90FF", // Dodger Blue
                    },
                    {
                        name: 'Book Value',
                        data: data.map((item) => parseInt(item?.bookValue)),
                        color: "#32CD32", // Lime Green
                    },
                    {
                        name: 'Gross Value',
                        data: data.map((item) => parseInt(item?.GrossValue)),
                        color: "#FF4500", // Orange Red
                    },
                ],

            };
            Highcharts.chart(chartContainerRef.current, chartOptions);
        }
    }, [data, type]);
    console.log(data, 'lfflflffl')

    return (
        <>
            <div className="w-full">
                <Popover>
                </Popover>
            </div>
            <div ref={chartContainerRef} className={`w-full ${height ? height : "h-52"}`}></div>
            {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-full h-full max-w-screen-lg xs:h-[550px]">
                    <DialogHeader>
                        <DialogDescription>
                            <FullScreenChart
                                data={data}
                                type={type}
                                title={title}
                            />
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog> */}
        </>
    );
};

export default ChartCard;
