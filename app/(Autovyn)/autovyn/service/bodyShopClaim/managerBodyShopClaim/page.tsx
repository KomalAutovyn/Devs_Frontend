"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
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
import Eselect from "@/components/atoms/Eselect";
import FileViewer from "@/components/atoms/Fileviewer";

const columns1 = [
  { Header: "Sr No.", accessor: "UTD" },
  { Header: "Customer Name", accessor: "CUST_NAME" },
  { Header: "Service Advisor", accessor: "SERV_ADV" },
  { Header: "Mechanic Assigned", accessor: "MECHANIC" },
  {
    Header: "Parts Estimate",
    accessor: "PART_EST",
    align: "right",
    Cell: ({ value }) => parseFloat(value ? value :0)?.toFixed(2),
  },
  {
    Header: "Labour Estimate",
    accessor: "LAB_EST",
    align: "right",
    Cell: ({ value }) => parseFloat(value ? value :0)?.toFixed(2),
  },
  {
    Header: "Total Estimate",
    accessor: "TOT_EST",
    align: "right",
    Cell: ({ value }) => parseFloat(value)?.toFixed(2),
  },
  { Header: "Entry Created By", accessor: "Created_by" },
];

const option = [
  {
    value: "5",
    label: "Pending",
  },
  {
    value: "1",
    label: "Verified",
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
    Status: "5",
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
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopViewManager`,
        {
          multi_loc: user?.branch,
          STATUS: fromData?.Status,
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
        setTabledata(result.data.BscData);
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
        `${process.env.NEXT_PUBLIC_URL}/Service/VerifyEstimateMan`,
        {
          UTD: RowData.UTD,
          user_code: user?.id,
          loc_code: user?.branch,
          MAN_APPR_REM: fromData.REMARK,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Approved Successfully",
        text: "",
      });
      setFromData((prevData) => ({
        ...prevData,
        REMARK: "",
      }));
      Tabledata();
      setIsLoading(false);
      setIsModalVisible(false);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const handlereject = async () => {
    if (fromData.REMARK) {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Service/RejectEstimateMan`,
          {
            UTD: RowData.UTD,
            user_code: user?.id,
            loc_code: user?.branch,
            MAN_APPR_REM: fromData.REMARK,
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
    <div>
      <div>
        <div className="md:col-span-12 gap-2 ">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">BodyShop Claim Manager View</div>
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
          <div className="md:col-span-6 sm:col-span-12 lg:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 sm:col-span-12 lg:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={fromData.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 sm:col-span-12 lg:col-span-2">
            {" "}
            <Eselect
              title="Status"
              option={option}
              name="Status"
              initialValue={fromData.Status}
              handleInputChange={handleDateChange}
              h={9}
            />
          </div>
          <div className="md:col-span-6 sm:col-span-12 lg:col-span-2 mt-6">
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
          <DialogContent className="w-full max-w-screen-md  p-4">
            <DialogHeader>
              Vehicle No. - {RowData.VEHREGNO} Details
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12">
                  <div className="col-span-12 md:col-span-12 lg:col-span-6 font-bold">
                    <span className=""> Customer Name: </span>{" "}
                    {RowData.CUST_NAME}
                  </div>
                  <div className="col-span-12 md:col-span-12 lg:col-span-6 font-bold">
                    <span className=""> Service Advisor: </span>{" "}
                    {RowData.SERV_ADV}
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6 font-bold">
                    <span className=""> Mechanic Assigned: </span>{" "}
                    {RowData.MECHANIC}
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6 font-bold">
                    <span className=""> Created By: </span> {RowData.Created_by}
                  </div>
                  <div className="col-span-12 md:col-span-12 lg:col-span-12">
                    <div className="font-bold text-center text-base uppercase">
                      Summary
                    </div>
                    <hr className="ml-12 mr-12"></hr>
                    <div className="grid grid-cols-12">
                      <div className="col-span-4  pl-4 font-bold">
                        Parts Estimate : Rs. {RowData.PART_EST?.toFixed(2)}
                      </div>
                      <div className="col-span-4  pl-4 font-bold">
                        Claim No. : {RowData.CLAIM_NO}
                      </div>
                      <div className="col-span-4  pl-4 font-bold">
                        Claim Amount : Rs. {RowData.CLAIM_SAN_AMT?.toFixed(2)}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        Labour Estimate : Rs. {RowData.LAB_EST?.toFixed(2)}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        Total Estimate : Rs. {RowData.TOT_EST?.toFixed(2)}
                      </div>
                      <div className="col-span-3  pl-4 font-bold">
                        Estimate Document
                        <FileViewer
                          fileLink={RowData.EstimateDocPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-3  pl-4 font-bold">
                        Assessment Report
                        <FileViewer
                          fileLink={RowData.AssessmentReportPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-3  pl-4 font-bold">
                        Car Papers
                        <FileViewer
                          fileLink={RowData.CarPapersPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-3  pl-4 font-bold">
                      Survey Report
                        <FileViewer
                          fileLink={RowData.SurveyReportPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-3  pl-4 font-bold">
                      Customer Invoice
                        <FileViewer
                          fileLink={RowData.CustInvoiceDocumentPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-2  pl-4 font-bold">
                      Insurance DO
                        <FileViewer
                          fileLink={RowData.InsuranceDocumentPath}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-2  pl-4 font-bold">
                        DL
                        <FileViewer
                          fileLink={RowData.Image1}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-2  pl-4 font-bold">
                      Customer ID
                        <FileViewer
                          fileLink={RowData.Image2}
                          celldata={" "}
                        />
                      </div>
                      <div className="col-span-2  pl-4 font-bold">
                      Insurance Policy
                        <FileViewer
                          fileLink={RowData.Image3}
                          celldata={" "}
                        />
                      </div>
                      
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-12 ">
                  <div className="col-span-6">
                    <Ainput
                      title="Remark"
                      type="text"
                      name="REMARK"
                      handleInputChange={handleDateChange}
                      value={fromData.REMARK}
                      disabled={fromData?.Status == "5" ? false : true}
                    />
                  </div>
                  {/* <div className="col-span-1"></div> */}
                  <div className="col-span-6 text-end mt-5">
                    {" "}
                    <Button
                      size={"default"}
                      variant={"update"}
                      onClick={handleApprove}
                      disabled={fromData?.Status == "5" ? false : true}
                    >
                      Approve
                    </Button>
                    {/* <Button
                      className="ml-2"
                      size={"default"}
                      variant={"print"}
                      onClick={handlereject}
                      disabled={fromData?.Status == "1" ? false : true}
                    >
                      Reject
                    </Button> */}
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
