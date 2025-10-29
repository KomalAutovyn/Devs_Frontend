"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import Discount from "../_discount";

const Status = [
  {
    value: 0,
    label: "Pending",
  },
  {
    value: 1,
    label: "Approved",
  },
  {
    value: 2,
    label: "Rejected",
  },
];

const Approver1 = () => {
  const user = useCurrentUser();

  const columns1 = [
    { Header: "Sr No", accessor: "tran_id" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Branch", accessor: "godw_name" },
    { Header: "Variant Name", accessor: "modl_name" },
    { Header: "DSE", accessor: "empname" },
    { Header: "Fin Type", accessor: "Loan_Name" },
    {
      Header: "Old Car",
      accessor: "Car_Exch",
      Cell: ({ value }) => (value === 1 ? "Yes" : "No"),
    },
    {
      Header: "Exchange",
      accessor: "Exch",
      Cell: (cellProps) => ExchangeCellRenderer(cellProps),
    },
    { Header: "MGA", accessor: "MGA_Amt", Cell: MgaCellRenderer },
    { Header: "Req. Amt", accessor: "Dise_Amt", align: "right" },
    { Header: "Booking Date", accessor: "book_date" },
    { Header: "Exp. Bill Date", accessor: "Delv_Date" },
  ];

  function MgaCellRenderer({ value }) {
    const color = getColorForMga(value);
    return <div style={{ border: `2px solid ${color}` }}>{value}</div>;
  }

  function ExchangeCellRenderer({ value, row }) {
    const color = getColorForCar(value, row.cells[6].value);
    return <div style={{ border: `2px solid ${color}` }}>{value}</div>;
  }

  function getColorForMga(value) {
    let color;
    criteria?.forEach((item) => {
      if (parseInt(value) < parseInt(item.Range_1)) {
        color = "yellow";
      } else if (
        parseInt(value) < parseInt(item.Range_2) &&
        parseInt(value) > parseInt(item.Range_1)
      ) {
        color = "red";
      } else if (parseInt(value) > parseInt(item.Range_2)) {
        color = "green";
      }
    });
    return color;
  }

  function getColorForCar(value, yes) {
    let color;
    criteria?.forEach((item) => {
      if (yes == item.value) color = "green";
      else color = "red";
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
    Status: "",
    branch: "",
  });
  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [showform, setShowform] = useState(false);
  const [rowdata, setRowdata] = useState({});
  const [criteria, setCriteria] = useState([]);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const onRowDoubleClick = async (row) => {
    //double click
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/discount/finddataofapproval1`,
      {
        Tran_id: row.tran_id,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(result.data);
    setRowdata(result.data);
    setCriteria(result.data.criteria);
    setShowform(true);
    setShowtable(false);
  };

  const back = () => {
    setShowform(false);
    setShowtable(true);
  };

  const data = async () => {
    //show button data
    console.log(dates.Status);
    if (dates.branch == "") {
      Swal.fire({
        icon: "info",
        title: "Please Select Branch",
        text: "",
      });
    } else if (dates.Status == "") {
      Swal.fire({
        icon: "info",
        title: "Please Select Status",
        text: "",
      });
    } else {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewdiscountapproaldataforapr1`,
        {
          username: user?.name,
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          status: dates.Status,
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      console.log(result);
      if (result.data.data.length == 0) {
        Swal.fire({
          icon: "info",
          title: "There is No Data",
          text: "",
        });
        setTabledata([]);
      } else {
        setCriteria(result.data.criteria);
        setTabledata(result.data.data);
      }
    }
  };

  const api = async () => {
    // API FOR BRANCH AND FINANCER
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
      {
        dateFrom: dates.DATE_FROM,
        dateto: dates.DATE_TO,
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setBranch(result.data.branch);
  };

  useEffect(() => {
    api();
  }, []);

  return (
    <div>
      {showtable && (
        <div>
          <div className="md:col-span-12 gap-2">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaUsers size={34} className="" title="Payroll" />
                  <div className="ml-4">1st APPROVER GRID</div>
                </div>
                <div className="flex">
                  <Button variant={"print"} onClick={back}>
                    back
                  </Button>
                </div>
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
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>

            <div className="md:col-span-2">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="md:col-span-3">
              <SelectSearch
                title="branch"
                options={branch}
                handleInputChange={handleDateChange}
                selectedValue={dates.branch}
                name={"branch"}
                isSelectAll={true}
              />
            </div>
            <div className="md:col-span-3">
              <SelectSearch
                title="Status"
                options={Status}
                handleInputChange={handleDateChange}
                selectedValue={dates.Status}
                name={"Status"}
              />
            </div>

            <div className="md:col-span-2 mt-5">
              <Button variant={"save"} onClick={data}>
                show
              </Button>
            </div>

            <div className="md:col-span-3"></div>
            <div className="md:col-span-12 ">
              <div>
                <DataTable
                  columns={columns1}
                  data={tabledata}
                  onRowDoubleClick={onRowDoubleClick}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {showform && (
        <Discount
          backpage={back}
          dataapi={data}
          rowdata={rowdata}
          branch={branch}
        />
      )}
    </div>
  );
};

export default Approver1;


//comment