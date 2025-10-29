"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";

import MediumTitle from "@/components/atoms/MediumTitle";

const Status = [
  {
    value: 1,
    label: "Approved by 1st Approver",
  },
  {
    value: 2,
    label: "Rejected by 1st Approver",
  },
  {
    value: 3,
    label: "Approved by 2nd Approver",
  },
  {
    value: 4,
    label: "Rejected by 2nd Approver",
  },
];

const Approver2 = () => {
  const columns1 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Emp. Name", accessor: "EMP_NAME" },
    {
      Header: "GatePass Type",
      accessor: "GP_TYPE",

      Cell: ({ value }) => {
        let gpTypeText = "";
        if (value === 0) {
          gpTypeText = "Personal";
        } else if (value === 1) {
          gpTypeText = "Official";
        }
        return <span>{gpTypeText}</span>;
      },
    },

    {
      Header: "Return Status",
      accessor: "RETURN_STAT",
      Cell: ({ value }) => {
        let statusText = "";
        if (value === null) {
          statusText = "Pending";
        } else if (value === 0) {
          statusText = "No";
        } else if (value === 1) {
          statusText = "YES";
        }
        return <span>{statusText}</span>;
      },
    },
    {
      Header: "Out Time",
      accessor: "OUT_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date
          .toLocaleString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
          .replace(",", "");
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Return Time",
      accessor: "IN_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date
          .toLocaleString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
          .replace(",", "");
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Reason", accessor: "REASON" },
    { Header: "Approved By", accessor: "APPR_1_CODE_A" },
    {
      Header: "Action",
      accessor: "act_out_time",
      Cell: ({ row }) => {
        const { ACT_OUT_TIME, RETURN_STAT,UTD } = row.original;

        if (ACT_OUT_TIME === null) {
          // If act_out_time is null, show the "Out" button
          return <Button variant={"outline"} onClick={() => handleOutButtonClick(UTD)}>OUT</Button >;
        } else if (ACT_OUT_TIME !== null && RETURN_STAT === 1) {
          // If act_out_time is not null and return_status is "YES", show the "In" button
          return <Button variant={"outline"} onClick={() => handleInButtonClick(UTD)}>IN</Button >;
        } else {
          return null;
        }
      },
    },
  ];
  const handleInButtonClick = async(utd) => {
    console.log(utd)
    try{
      const result = await axios.get("http://localhost:8000/backend/Mobile/gatePassInOut",
      {
        params: {
          Comp_Code: "omll",
          GEL_EMPCODE: "3080",
          TYPE: "IN",
          UTD: utd,
        },
      }
      );
      console.log(result);
      showdata();
      setsellectedrowdata([]);
      setCheck(false);
    }catch(error){
      console.error("Error occurred while making the get request:", error);
    }
  };
  const handleOutButtonClick = async(utd) => {
    console.log(utd)
    try{
      const result = await axios.get("http://localhost:8000/backend/Mobile/gatePassInOut",
      {
        params: {
          Comp_Code: "omll",
          GEL_EMPCODE: "3080",
          TYPE: "OUT",
          UTD: utd,
        },
      }
      );
      console.log(result);
      showdata();
      setsellectedrowdata([]);
      setCheck(false);
    }catch(error){
      console.error("Error occurred while making the get request:", error);
    }


  };

  function MgaCellRenderer({ value }) {
    const color = getColorForMga(value);
    return <div style={{ backgroundColor: color }}>{value}</div>;
  }

  function ExchangeCellRenderer({ value }) {
    const color = getColorForCar(value);
    return <div style={{ backgroundColor: color }}>{value}</div>;
  }

  function getColorForMga(value) {
    let color;
    criteria?.forEach((item) => {
      if (value <= item.Range_1 && item.optn_id === "MGA_Amt") color = "red";
      else if (
        value <= item.Range_2 &&
        value >= item.Range_1 &&
        item.optn_id === "MGA_Amt"
      )
        color = "orange";
      else color = "green";
    });
    return color;
  }

  function getColorForCar(value) {
    let color;
    criteria?.forEach((item) => {
      if (value >= item.Range_1 && item.optn_id === "Car_Exch") color = "red";
      else if (
        value <= item.Range_2 &&
        value >= item.Range_1 &&
        item.optn_id === "Car_Exch"
      )
        color = "orange";
      else color = "green";
    });
    return color;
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
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
    status: "",
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [popupdata, setPopupdata] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {
    try {
      const utd = selectedrowdata.map((item) => item.id);
      const result = await axios.get(
        "http://localhost:8000/backend/Mobile/getGatePassEmployeeGuard",
        {
          params: {
            Comp_Code: "omll",
            empCode: "OM1972",
            UTD: utd,
          },
        }
      );
      console.log(result);
      showdata();
      setsellectedrowdata([]);
      setCheck(false);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleupdateChange = (name: any, value: any) => {
    setPopupdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {
    //for open model and show data in detail
    setPopupdata(row);
    setIsModalVisible(true);
  };

  const handleModalOk = async () => {
    // for update the amount
    if (popupdata.Approved_amt <= popupdata.Dise_Amt) {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountamountonly`,
        {
          Comp_Code: "ompl",
          tran_id: popupdata.tran_id,
          amt: popupdata.Approved_amt,
        }
      );
      console.log(result);
      setIsModalVisible(false);
      showdata();
    } else {
      Swal.fire({
        icon: "info",
        title: " Approved Amount Must Be Less Then Requested Amount",
        text: "",
      });
      setIsModalVisible(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const user = useCurrentUser();
  const api = async () => {
    //show branch
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
      {
        Comp_Code: "ompl",
        dateFrom: dates.DATE_FROM,
        dateto: dates.DATE_TO,
        multi_loc: user?.branch,
      }
    );
    setBranch(result.data.branch);
  };
  useEffect(() => {
    showdata();
  }, []);

  const showdata = async () => {
    try {
      const result = await axios.get(
        "http://localhost:8000/backend/Mobile/getGatePassEmployeeGuard",
        {
          params: {
            Comp_Code: "omll",
            empCode: "OM0532",
          },
        }
      );
      console.log(result);
      setTabledata(result.data.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {" "}
              <div className="flex">
                <FaUsers size={34} className="" title="Payroll" />
                <MediumTitle text="GATEPASS GUARD LISTING" />
              </div>
              <Button onClick={showdata} variant={"save"}>
                SHOW
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="350px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              showRejectButton={true}
              handleapprove={approver}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approver2;
