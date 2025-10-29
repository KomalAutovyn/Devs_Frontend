"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import AButton from "@/components/atoms/Buttton";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import { Checkbox, Modal } from "antd";
import Swal from "sweetalert2";
import ATextArea from "@/components/atoms/textArea";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import AinputDate from "@/components/atoms/dateInput";
import { Button } from "@/components/ui/button";
import MediumTitle from "@/components/atoms/MediumTitle";

const columns1 = [
  { Header: "Sr No.", accessor: "tran_id" },
  { Header: "EMPNAME", accessor: "Emp_Name" },
  // {
  //     Header: "DATE",
  //     accessor: "Inv_Date.date",
  //     Cell: ({ value }) => {
  //         // Assuming the date is in ISO format
  //         const date = new Date(value);
  //         return date.toLocaleDateString(); // Formats the date to "MM/DD/YYYY" by default
  //     }
  // },
  { Header: "total expenses", accessor: "exp_count" },
  { Header: "total approved", accessor: "total_approved" },
  { Header: "total amount", accessor: "exp_sum", align: "right" },
  {
    Header: "pending_At",
    accessor: "stat",
    Cell: ({ row }) => {
      switch (row.original.stat) {
        case 1:
          return row.original.Reporting_1;
        case 2:
          return row.original.Reporting_2;
        case 3:
          return row.original.Reporting_3;
        case 4:
          return "completed";
        default:
          return "Unknown";
      }
    },
  },
];

const Team = () => {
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
    empCode: "",
    Message: "",
    SrNo: [],
    Tran_Id: "",
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [aprovereject, setaprovereject] = useState(Boolean);
  const [tabledata, setTabledata] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [model, setModel] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row: any) => {
    setSelectedRows([]);
    // setModel([]);
    setModel(row.TRAVEL_DTL);
    setIsModalVisible(true);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };
  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const [cancel, setCancel] = useState(true);
  const cancelbutton = () => {
    setFromData((prevData) => ({
      ...prevData,
      Message: "",
    }));
    setCancel(false);
  };

  const user = useCurrentUser();
  const showdata = async () => {
    setIsLoading(true);
    try {
      if (!fromData.empCode) {
        showSideAlert(
          "Please select an employee code to view data...",
          "warning"
        );
        return;
      }

      const Result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/viewTravelExpence`,
        {
          params: {
            EMPCODE: user?.EMPCODE,
            Appr_Code: fromData.empCode,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const processedData = Result.data.Result.map((item) => {
        let total_approved = 0;
        if (item.TRAVEL_DTL && item.TRAVEL_DTL.length > 0) {
          item.TRAVEL_DTL.map((detail) => {
            if (detail.act_status === 1) {
              total_approved += parseFloat(detail.Expenses);
            }
          });
        }
        return {
          ...item,
          total_approved,
        };
      });
      console.log(Result, "show");
      setTabledata(processedData);
    } catch (error) {
      console.error("Error fetching travel expenses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const [empCode, setEmpCode] = useState([]);
  const api = async () => {
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/GetEmployeeList`,
        {
          params: {
            compcode: user?.Comp_Code,
            name: user?.name,
            GEL_EMPCODE: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result);
      const options = result.data.Result.map((item) => ({
        value: item.EmpCode,
        label: item.Emp_Name,
      }));
      setEmpCode(options);
      console.log(options, "options");
    } catch (error) {
      console.error("Error fetching employee list:", error);
    }
  };
  useEffect(() => {
    api();
  }, []);

  const handleApproveAndRejectApi = async () => {
    try {
      if (fromData.Message == null || fromData.Message.trim() === "") {
        showSideAlert("Please enter Remark", "warning");
        return;
      }
      const apiUrl = aprovereject
        ? `${process.env.NEXT_PUBLIC_URL}/Mobile/approveExpense`
        : `${process.env.NEXT_PUBLIC_URL}/Mobile/rejectExpense`;

      const response = await axios.get(apiUrl, {
        params: {
          Comp_Code: user?.Comp_Code,
          Appr_Code: user?.EMPCODE,
          EMPCODE: fromData.empCode,
          Tran_Id: fromData.Tran_Id,
          SrNo: fromData.SrNo.join(","),
          Remark: fromData.Message,
        },
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      });

      console.log(response.data);
      showSideAlert(
        `Expense ${aprovereject ? "approved" : "rejected"} successfully`,
        "success"
      );

      setFromData((prevData) => ({
        ...prevData,
        Message: "",
      }));

      showdata();
      setIsApproveChecked(false);
      setATextAreaShow(false);
      setIsModalVisible(false);
    } catch (error) {
      console.error("Error in approval/rejection:", error);
      // showSideAlert(`Failed to ${aprovereject ? 'approve' : 'reject'} expense`, "error");
    }
  };

  const [ATextAreaShow, setATextAreaShow] = useState(true);
  const [checkboxShow, setCheckboxShow] = useState(true);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isApproveChecked, setIsApproveChecked] = useState(false);

  const handleCheckboxChange = (e: any, row: any) => {
    const isChecked = e.target.checked;
    setSelectedRows((prevSelectedRows) => {
      if (isChecked) {
        return [...prevSelectedRows, row.SrNo];
      } else {
        return prevSelectedRows.filter(
          (selectedSrNo) => selectedSrNo !== row.SrNo
        );
      }
    });
    console.log(selectedRows, "after");
  };

  const handleApprove = () => {
    const selectedSrNos = model.map((row) => row.SrNo);
    const selectedTranIds = model[0]?.Tran_Id;
    console.log(selectedSrNos, "ok");

    if (selectedRows.length === 0) {
      showSideAlert("Please select at least one item to Approve..", "warning");
    } else {
      console.log("Proceeding with approval process...");
      setFromData((prevData) => ({
        ...prevData,
        SrNo: selectedRows,
        Tran_Id: selectedTranIds,
      }));
      setIsApproveChecked(true);
      setCancel(true);
      setaprovereject(true);
    }
  };

  const handleReject = () => {
    const selectedSrNos = model.map((row) => row.SrNo);
    const selectedTranIds = model[0]?.Tran_Id;
    console.log(selectedSrNos, "ok");
    if (selectedRows.length === 0) {
      console.log("No items selected for rejection. Performing some action...");
      showSideAlert("Please select at least one item to reject...", "warning");
    } else {
      console.log("Proceeding with rejection process...");
      setFromData((prevData) => ({
        ...prevData,
        SrNo: selectedRows,
        Tran_Id: selectedTranIds,
      }));
      setIsApproveChecked(true);
      setaprovereject(false);
      setCancel(true);
    }
  };
  const handlecliek = () => {
    console.log(selectedRows, "jssh");
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2 ">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <div className="flex items-center justify-between uppercase">
                  <FaUsers size={34} title="Payroll" />
                  <MediumTitle text={"TRAVEL EXPENSE Team"} />
                </div>
              </div>
              <Button
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={fromData.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="Select employee code"
              options={empCode}
              name="empCode"
              handleInputChange={handleDateChange}
              selectedValue={fromData.empCode}
            />
          </div>

          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={showdata}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="350px"
              onRowDoubleClick={doubleclicked}
              showRejectButton={true}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
          <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
            <DialogContent className="w-full max-w-screen-md xs:h-[550px] mt-3">
              <DialogHeader>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div style={{ maxHeight: "490px", overflowY: "scroll" }}>
                    {model.map((item, index) => {
                      return (
                        <div
                          key={index}
                          className="grid grid-cols-12  h-[300px] "
                        >
                          <div className="col-span-8 ">
                            <div className="grid grid-cols-12 gap-y-1">
                              <div className="col-span-6 flex">
                                {checkboxShow &&
                                  item.status === null &&
                                  item.act_status === null && (
                                    <Checkbox
                                      id={`Tran_Id_${index}`}
                                      onChange={(e) =>
                                        handleCheckboxChange(e, item)
                                      }
                                    />
                                  )}
                                <div className="text-sm  font-bold uppercase ml-2">
                                  Tran_Id:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.Tran_Id}
                                </div>
                                {/* <SmallTitle text={`Tran_Id:- ${item.Tran_Id || ""}`} /> */}
                              </div>
                              <div className="col-span-6 flex">
                                <div className=" text-sm  font-bold uppercase ml-2">
                                  SrNo:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.SrNo}
                                </div>
                              </div>

                              {/* <div className="col-span-6 flex">

                                                               <div className="text-sm  font-bold uppercase ml-2">Exp_Date:</div>
                                                               <div className=" uppercase ml-9 flex" >{item.Exp_Date}</div>
                                                            </div> */}

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  Expense_Limit:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.Exp_Limit}
                                </div>
                              </div>

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  Expense_Type:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.Exp_Type}
                                </div>
                              </div>

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  Expenses:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.Expenses}
                                </div>
                              </div>

                              {/* <div className="col-span-6 flex">
                                                              <div className="text-sm  font-bold uppercase ml-2">Head_remark_by</div>
                                                              <div className=" uppercase ml-9 flex" >{item.Head_remark_by}</div>
                                                            </div> */}
                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  Remark:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.Remark}
                                </div>
                              </div>

                              {/* <div className="col-span-6 flex">
                                                               <div className="text-sm  font-bold uppercase ml-2">Act_status:</div>
                                                               <div className=" uppercase ml-9 flex" >{item.act_status}</div>
                                                             </div> */}

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  head_remark:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.head_remark}
                                </div>
                              </div>

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  loc_name:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.loc_name}
                                </div>
                              </div>

                              <div className="col-span-6 flex">
                                <div className="text-sm  font-bold uppercase ml-2">
                                  status:
                                </div>
                                <div className=" uppercase ml-9 flex">
                                  {item.act_status === null
                                    ? "pending"
                                    : item.act_status === 1
                                    ? "approved"
                                    : "rejected"}
                                </div>
                              </div>
                              {/* <div className="col-span-12 flex">
                                                           
                                                            </div> */}
                            </div>
                          </div>

                          <div className="col-span-4 ">
                            <div className="text-sm  font-bold uppercase ">
                              image:
                            </div>
                            <img
                              src={`http://cloud.autovyn.com:3000/fetch?filePath=${item.image}`}
                              alt={`Image ${index}`}
                              // style={{ maxWidth: '80%', maxHeight: '60%', objectFit: 'contain' }}
                              className=" h-[200px] w-[300px] mt-3  rounded-lg shadow-sm border-grey"
                            />
                          </div>
                        </div>
                      );
                    })}

                    {cancel && (
                      <div className="grid grid-cols-12 -mt-40 ">
                        <div className="col-span-1"></div>

                        {isApproveChecked && (
                          <div className="col-span-6  shadow-lg h-auto p-2  rounded-md  relative">
                            <ATextArea
                              title="Remark"
                              className="w-full h-16 bg-off dark:bg-primary dark:bg-opacity-10"
                              name="Message"
                              value={fromData.Message}
                              handleInputChange={handleDateChange}
                            />
                            <div className="flex justify-between mt-4 ">
                              <AButton
                                text="send"
                                color="save"
                                type="submit"
                                onClick={handleApproveAndRejectApi}
                              />
                              <AButton
                                text="cancel"
                                color="exit"
                                type="submit"
                                onClick={cancelbutton}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="mt-36 flex  justify-end ">
                      <AButton
                        key="approve"
                        text="Approve"
                        color="save"
                        onClick={handleApprove}
                      />
                      <AButton
                        key="reject"
                        text="Reject"
                        color="exit"
                        onClick={handleReject}
                      />
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <HashloaderComponent isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Team;
