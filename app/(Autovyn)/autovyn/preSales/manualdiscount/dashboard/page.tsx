"use client";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import HighchartsRuseCurrentUsereact, {
  HighchartsReact,
} from "highcharts-react-official";
import Highcharts from "highcharts";
import { Modal } from "antd";
import axios from "axios";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";

export default function Page() {
  const user = useCurrentUser();
  const [chartData, setChartData] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [show, setShow] = useState(true); //true
  const [model, setmodel] = useState([]);
  const [modelname, setModelName] = useState("");
  const [isClicked, setIsClicked] = useState(false);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [Branch, setBranch] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [data1, setData1] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [data4, setData4] = useState([]);
  const [data5, setData5] = useState([]);

  const [code, setCode] = useState(0);

  const todayOneMonthBackDate = getCurrentDate(-1);
  const [fromData, setFromData] = useState({
    DATE_FROM: currentDate,
    DATE_TO: todayOneMonthBackDate,
    Financier: "",
    branchs: user?.branch,
  });


  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
      {
        dateFrom: fromData.DATE_FROM,
        dateto: fromData.DATE_TO,
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setBranch(response.data.branch);
    setFinancer(response.data.financer);
  };

  const payoutdata = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/manualdiscount/discountdashboarddata`,
      {
        multi_loc: user?.branch,
        dateFrom: fromData.DATE_FROM,
        dateto: fromData.DATE_TO,
        username: user?.name,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(response);
    setData1(response.data.data1);
    setData2(response.data.data2);
    setData3(response.data.data3);
    setData4(response.data.data4);
    setData5(response.data.data5);
  };

  const [finser, setFinser] = useState({
    code: "",
    queryType: "",
  });


  const trainnghours = {
    chart: {
      type: "column",
    },
    title: {
      text: modelname,
    },
    xAxis: {
      categories:
        chartData.length > 0
          ? chartData.map((item) => {
            const financerName = parseInt(item.Name);
            if (
              !isNaN(financerName) &&
              financerName >= 1 &&
              financerName <= 12
            ) {
              const months = [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ];
              return months[financerName - 1];
            } else {
              return item.Name;
            }
          })
          : [],
    },
    yAxis: {
      title: {
        text: ".",
      },
    },
    series: [
      {
        name: "cases",
        data: chartData.length > 0 ? chartData.map((item) => item.Total) : [],
      },
    ],
  };

  useEffect(() => {
    (function (H) {
      H.seriesTypes.pie.prototype.animate = function (init) {
        const series = this;
        const chart = series.chart;
        const points = series.points;
        const { animation } = series.options;
        const { startAngleRad } = series;

        function fanAnimate(point, startAngleRad) {
          const graphic = point.graphic;
          const args = point.shapeArgs;

          if (graphic && args) {
            graphic
              .attr({
                start: startAngleRad,
                end: startAngleRad,
                opacity: 1,
              })
              .animate(
                {
                  start: args.start,
                  end: args.end,
                },
                {
                  duration: animation.duration / points.length,
                },
                function () {
                  if (points[point.index + 1]) {
                    fanAnimate(points[point.index + 1], args.end);
                  }
                  if (point.index === series.points.length - 1) {
                    series.dataLabelsGroup.animate(
                      {
                        opacity: 1,
                      },
                      void 0,
                      function () {
                        points.forEach((point) => {
                          point.opacity = 1;
                        });
                        series.update(
                          {
                            enableMouseTracking: true,
                          },
                          false
                        );
                        chart.update({
                          plotOptions: {
                            pie: {
                              innerSize: "40%",
                              borderRadius: 8,
                            },
                          },
                        });
                      }
                    );
                  }
                }
              );
          }
        }

        if (init) {
          points.forEach((point) => {
            point.opacity = 0;
          });
        } else {
          fanAnimate(points[0], startAngleRad);
        }
      };
    })(Highcharts);
  }, []);



  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);

    const year = today.getFullYear();
    let month = today.getMonth();
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }

    return `${year}-${month}-${day}`;
  }

  const handleInputChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };



  const handleModalOk = () => {
    setIsModalVisible(false);
  };
  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const [isListOpen, setIsListOpen] = useState(false);
  const handleDivClick = () => {
    setIsListOpen((prevState) => !prevState);
  };

  const handleDivDoubleClick = () => {
    setIsListOpen(false);
  };

  const BoxData = (array: any, Names: any) => {
    setModelName(Names);
    setmodel(array);
    if (Names != 'Number of Booking' && Names != 'Reapproval Cases') {
      setIsModalVisible(true);
    }
    setChartData(array);
  };

  const BoxData1 = (data: any, Names: any) => {
    setChartData(data);
    setModelName(Names);
  };

  const selectRow = (row: any, queryType: any) => {
    setCode(0);
    setSelectedRow(row);
    setFinser((prev) => ({
      ...prev,
      code: row.code,
      queryType: queryType,
    }));
  };

  return (
    <>
      {show && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 dark:bg-dark shadow-signUp rounded-lg p-2 ">
          <div className="md:col-span-12">
            <div className="rounded-t bg-white dark:bg-dark mb-2 px-6 py-1  shadow-signUp dark:bg-primary/10">
              <div className="  flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <SmallTitle text={"discount DASHBOARD"} />
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={fromData.DATE_FROM}
                handleInputChange={handleInputChange}
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={fromData.DATE_TO}
                handleInputChange={handleInputChange}
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="">
              <SelectSearch
                title={"Branch:"}
                options={Branch}
                name={"branchs"}
                selectedValue={fromData.branchs?.toString()}
                handleInputChange={handleInputChange}
                isSelectAll={true}

              />
            </div>
          </div>
          <div
            className="md:col-span-1"
            onClick={() => {
              setIsClicked(true);
              payoutdata();
              setTimeout(() => setIsClicked(false), 900);
            }}
          >
            <div className="bg-primary text-center font-bold text-white h-9 w-20 flex justify-center mt-5 ml-4 rounded-md relative bg-sky-500">
              <LuRefreshCcwDot
                className={`absolute right-4 h-5 w-8 mt-2 mr-2  ${isClicked ? "animate-spin" : ""
                  }`}
              />
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="col-span-5 gap-x-2">
              <div className="grid grid-cols-12 gap-1">
                <div
                  className="col-span-12 md:col-span-6 h-40  w-full overflow-y-scroll dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg  hover:bg-white/70 "
                  onDoubleClick={() => {
                    BoxData(data1, "Number of Booking");
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle
                      text={"Number of Booking"}
                      onClick={() => {
                        BoxData1(data1, "Number of Booking");
                      }}
                    />
                    <div className="flex relative">
                      {/* <IoEye
                        className="absolute right-2 h-8 w-10 -mt-4"
                        onClick={ChangPage}
                      /> */}
                    </div>
                  </div>
                  {data1.map((item, index) => (
                    <div
                      key={index}
                      className="md:col-span-12 hover:scale-95  "
                      onClick={() => selectRow(item, "1")}
                    >
                      <div className="rounded-t bg-white dark:bg-dark   dark:bg-primary/10 px-5 ">
                        <div className=" py-0.5 text-[13px]  font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p className="uppercase text-[13px]">total</p>
                          <div className="flex">
                            <p>{item.Total}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                        <div className=" py-0.5 text-[13px]  font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p className="uppercase text-[13px]">
                            Pending At Approver 1
                          </p>
                          <div className="flex">
                            <p>{item.pending_atapr1}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                        <div className=" py-0.5 text-[13px]  font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p className="uppercase text-[13px]">
                            Pending At Approver 2
                          </p>
                          <div className="flex">
                            <p>{item.pending_atapr2}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                        <div className=" py-0.5 text-[13px]  font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p className="uppercase text-[13px]">Pending At DSE</p>
                          <div className="flex">
                            <p>{item.pending_atdse}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="col-span-12 md:col-span-6 h-40 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg  hover:bg-white/70 "
                  onDoubleClick={() => {
                    BoxData(data2, "Reapproval Cases");
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle
                      text={"Reapproval Cases"}
                      onClick={() => {
                        BoxData1(data2, "Reapproval Cases");
                      }}
                    />
                    <div className="flex relative">
                      {/* <IoEye className="absolute right-2 h-8 w-10 -mt-4 "/> */}
                    </div>
                  </div>
                  {data2.map((item, index) => (
                    <div
                      key={index}
                      className="md:col-span-12 hover:scale-95 hover:bg-trans container"
                      onClick={() => selectRow(item, "2")}
                    >
                      <div className="rounded-t bg-white dark:bg-dark  px-5 py-0.5  dark:bg-primary/10">
                        <div className="text-[13px] font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p className="uppercase text-[13px]">Total</p>
                          <div className="flex">
                            <p>{item.Total}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-12 gap-1 mt-1">
                <div
                  className="col-span-12 md:col-span-6 h-36 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg hover:bg-white/70"
                  onDoubleClick={() => {
                    BoxData(data3, "Model Wise Additional Discount");
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle
                      text={"Model Wise Additional Discount"}
                      onClick={() => {
                        BoxData1(data3, "Model Wise Additional Discount");
                      }}
                    />
                    <div className="flex relative">
                      {/* <IoEye className="absolute right-2 h-8 w-10 -mt-4 " /> */}
                    </div>
                  </div>

                  {data3.map((item, index) => (
                    <div
                      key={index}
                      className="md:col-span-12 hover:scale-95 hover:bg-trans container"
                      onClick={() => selectRow(item, "3")}
                    >
                      <div className="rounded-t bg-white dark:bg-dark  px-5  dark:bg-primary/10">
                        <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p>{item.Name}</p>
                          <div className="flex">
                            <p>{item.Total}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="col-span-12 md:col-span-6 h-36 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg hover:bg-white/70"
                  onDoubleClick={() => {
                    BoxData(data4, "Varient wise Additional Discount");
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle
                      text={"Varient wise Additional Discount"}
                      onClick={() => {
                        BoxData1(data4, "Varient wise Additional Discount");
                      }}
                    />
                    <div className="flex relative">
                      {/* <IoEye className="absolute right-2 h-8 w-10 -mt-4 " /> */}
                    </div>
                  </div>

                  {data4.map((item, index) => (
                    <div
                      key={index}
                      className="md:col-span-12 hover:scale-95 hover:bg-trans container"
                      onClick={() => selectRow(item, "4")}
                    >
                      <div className="rounded-t bg-white dark:bg-dark  px-5  dark:bg-primary/10">
                        <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p>{item.Name}</p>
                          <div className="flex">
                            <p>{item.Total}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-12 gap-1 mt-1">
                <div
                  className="col-span-12 md:col-span-6 h-36 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg hover:bg-white/70"
                  onDoubleClick={() => {
                    BoxData(data5, "Model Wise Booking");
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle
                      text={"Model Wise Booking"}
                      onClick={() => {
                        BoxData1(data5, "Model Wise Booking");
                      }}
                    />
                    <div className="flex relative">
                      {/* <IoEye className="absolute right-2 h-8 w-10 -mt-4 " /> */}
                    </div>
                  </div>

                  {data5.map((item, index) => (
                    <div
                      key={index}
                      className="md:col-span-12 hover:scale-95 hover:bg-trans container"
                      onClick={() => selectRow(item, "5")}
                    >
                      <div className="rounded-t bg-white dark:bg-dark  px-5  dark:bg-primary/10">
                        <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                          <p>{item.Name}</p>
                          <div className="flex">
                            <p>{item.Total}</p>
                          </div>
                        </div>
                        <hr className="opacity-15" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="col-span-12 md:col-span-6 h-36 w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded-lg hover:bg-white/70">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-1">
                    <SmallTitle text={"Reapproval Cases"} />
                    <div className="flex relative">
                      {/* <IoEye className="absolute right-2 h-8 w-10 -mt-4 " /> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 rounded-lg bg-white p-2">
            <div className="h-full w-full">

              <HighchartsReact highcharts={Highcharts} options={trainnghours} />
              <div className="float-right mt-12  text-[13px] font-medium uppercase absolute right-6 top-44 inline-flex">
                {isListOpen && (
                  <ul className="space-y-0.5 text-gray-500  list-inside cursor-pointer dark:text-gray-400">
                    <li
                      onClick={() => setCode(1)}
                      className="bg-white dark:bg-dark dark:bg-primary/10 dark:text-black"
                    >
                      Branch
                    </li>
                    {/* <li onClick={() => setCode(2)}>month</li> */}

                    <hr className="opacity-10" />
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal
        width={900}
        title={modelname}
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        className="justify-center mt-16"
      >
        <div className=" h-[400px] w-full  overflow-scroll">
          {model?.map((item, index) => (
            <div key={index} className="md:col-span-12">
              <div className=" text-sm  font-bold rounded-t bg-white dark:bg-dark hover:bg-body-color/30 hover:cursor-pointer mb-2 px-6 py-2 dark:bg-primary/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 ">
                  <p>{item.Name}</p>
                  <div className="flex">
                    <p>{item.Total}</p>
                  </div>
                </div>
                <hr className="opacity-15" />
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
