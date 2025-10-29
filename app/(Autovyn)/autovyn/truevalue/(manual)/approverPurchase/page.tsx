"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaBalanceScale, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "../../../insurance/insurance/_FileViewer";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";


const columns1 = [
  { Header: "Sr No.", accessor: "Srno" },
  { Header: "Model Name", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "Vehicle Status", accessor: "VEH_STAT" },
  {
    Header: "Registration Date",
    accessor: "REG_DATE1",
  },
  {
    Header: "Loan Amount",
    accessor: "LOAN_AMT",
    Cell: ({ value }) => value?parseFloat(value).toFixed(2):'',
    align: "right",
  },
  {
    Header: "Challan Amount",
    accessor: "CHALLAN_AMT",
    Cell: ({ value }) => value?parseFloat(value).toFixed(2):'',
    align: "right",
  },
  {
    Header: "Purchase price",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => value?parseFloat(value).toFixed(2):'',
    align: "right",
  },
];

const option = [
  {
    value: "1",
    label: "Pending",
  },
  {
    value: "2",
    label: "Approved",
  },
  {
    value: "3",
    label: "Rejected",
  },
];
const Team1 = () => {
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-${type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [fromData, setFromData] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Status: "1",
    REMARK: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [RowData, setRowData] = useState({});

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row: any) => {
    setIsModalVisible(true);
    setRowData(row);
    console.log(row);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvApprViewPurchase`,
        {
          loc_code: user?.branch,
          user_code: user?.id,
          STATUS: fromData?.Status,
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "result");
      if (result.data.status == false) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Request",
          text: result.data.Message,
        });
      } else {
        setTabledata(result.data.data);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      console.log(RowData, "RowData");
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/ApproveTvPurchase`,
        {
          UTD: RowData.Srno,
          user_code: user?.id,
          loc_code: user?.branch,
          REMARK: fromData.REMARK,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      //   console.log(result)
      Swal.fire({
        icon: "success",
        title: "Approved Successfully",
        text: "",
      });
      setFromData((prevData) => ({
        ...prevData,
        REMARK: "",
      }));
      setIsModalVisible(false);
      Tabledata();
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const handlereject = async () => {
    if (fromData.REMARK) {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/RejectTvPurchase`,
          {
            UTD: RowData.Srno,
            user_code: user?.id,
            loc_code: user?.branch,
            REMARK: fromData.REMARK,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: "Reject Successfully",
          text: "",
        });
        setFromData((prevData) => ({
          ...prevData,
          REMARK: "",
        }));
        setIsModalVisible(false);
        Tabledata();
        setIsLoading(false);
      } catch (error) {
        console.error("Error occurred:", error);
      }
    } else {
      showSideAlert("Please Fill Remark", "warning");
    }
  };

  useEffect(() => {
    Tabledata();
  }, []);

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12">
        <div className="md:col-span-12 gap-2 ">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Purchase Enquiry Approval
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-12 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="lg:col-span-3 md:col-span-6 col-span-6">
             <label className="flex text-xs font-bold mt-1 mb-1">
                Date From
              </label>
              <DatePicker
                selected={fromData.DATE_FROM || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_FROM", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-6">
             <label className="flex text-xs font-bold mt-1 mb-1">
                Date To
              </label>
              <DatePicker
                selected={fromData.DATE_TO || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_TO", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-8">
            {" "}
            <SelectSearch
              title="Status"
              options={option}
              name="Status"
              selectedValue={fromData.Status}
              handleInputChange={handleDateChange}
            ></SelectSearch>
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-4 mt-6">
            <Button variant={"save"} onClick={Tabledata}>
              show
            </Button>
          </div>
        </div>

        <div className="md:col-span-12">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={doubleclicked}
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
        </div>
        <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
          <DialogContent className="w-full max-w-screen-md px-8 h-[400px]">
            <DialogHeader>
              TrueValue Approver
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 ">
                  <div className="col-span-6 font-bold">
                    <span>Model Name:</span> {RowData.MODEL_VARIANT}
                  </div>
                  <div className="col-span-6 font-bold">
                    <span>Model Variant:</span> {RowData.MODEL_VAR}
                  </div>
                  <div className="col-span-6 font-bold">
                    <span>Chassis Number:</span> {RowData.CHAS_NO}
                  </div>
                  <div className="col-span-6 font-bold">
                    <span>Engine Number:</span> {RowData.ENGINE_NO}
                  </div>
                  <div className="col-span-6 font-bold">
                    <span>Registration Date:</span>{" "}
                    {RowData.REG_DATE1}
                  </div>
                  <div className="col-span-6 font-bold">
                    <span>Vehicle Status:</span> {RowData.VEH_STAT}
                  </div>
                 
                </div>

                <div className="mt-4">
                  <div className="font-bold text-center text-base uppercase">
                    Purchase Summary
                  </div>
                  <hr className="ml-12 mr-12"></hr>
                  <div className="grid grid-cols-12">
                    <div className="col-span-6 font-bold">
                      Purchase Cost: Rs. {RowData?.PURCHASE_COST?.toFixed(2)}
                    </div>
                    <div className="col-span-6 font-bold">
                      Loan Amount: Rs. {RowData?.LOAN_AMT?.toFixed(2)}
                    </div>
                    <div className="col-span-6 font-bold">
                      Challan Amount: Rs. {RowData?.CHALLAN_AMT?.toFixed(2)}
                    </div>
                    <div className="col-span-6 font-bold">
                      Document Transfer Charges: Rs.{" "}
                      {RowData?.DOC_TRF_CHRGS?.toFixed(2)}
                    </div>
                    <div className="col-span-6 font-bold">
                      Final Amount: Rs. {RowData?.FIN_AMT?.toFixed(2)}
                    </div>
                    <div className="col-span-6 font-bold">
                      Challan Date:{" "}
                      {RowData?.CHALLAN_DATE1}
                    </div>
                    {RowData?.uploaded_document && (
                        <div className="lg:col-span-6 md:col-span-6 col-span-12">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${RowData?.uploaded_document}`}
                          />
                        </div>
                      )}
                  </div>
                </div>

                <div className="grid grid-cols-12 mt-6">
                  <div className="col-span-6">
                    <Ainput
                      title="Remark"
                      type="text"
                      name="REMARK"
                      handleInputChange={handleDateChange}
                      value={fromData.REMARK}
                      disabled={fromData?.Status == "1"  ? false : true}
                    />
                  </div>
                  {/* <div className="col-span-1"></div> */}
                  <div className="flex col-span-6 text-end mt-6 ml-2">
                    {" "}
                    <Button
                      size={"default"}
                      variant={"update"}
                      onClick={handleApprove}
                      disabled={fromData?.Status == "1"  ? false : true}
                    >
                      Approve
                    </Button>
                    <Button
                      className="ml-2"
                      size={"default"}
                      variant={"print"}
                      onClick={handlereject}
                      disabled={fromData?.Status == "1"  ? false : true}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>

        <HashloaderComponent isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Team1;
