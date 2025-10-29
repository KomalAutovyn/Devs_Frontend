"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import SelectSearch from "@/components/atoms/Select";

const columns1 = [
  { Header: "Sr No.", accessor: "UTD" },
  {
    Header: "date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      const date = value.split("T")[0];
      return date;
    },
  },
  { Header: "CUSTOMER NAME", accessor: "CUSTOMER_NAME" },
  { Header: "MOBILE", accessor: "MOBILE" },
  { Header: "E-MAIL", accessor: "EMAIL" },
  { Header: "Registration No.", accessor: "VEH_REG_NO" },
  { Header: "MODEL NAME", accessor: "MODEL" },
  { Header: "Offer", accessor: "AssignedOfferName" },
  { Header: "Offer Availed Employee", accessor: "OffAVailEmp" },
  { Header: "Import Batch", accessor: "BATCH_NAME" },
];

const monthsArray = [
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
  ];

const options = [
  {
    value: "1",
    label: "Applied",
  },
  {
    value: "2",
    label: "Availed",
  },
  {
    value: "3",
    label: "Applied Not Availed",
  },
];
const Team1 = () => {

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
    TRAN_TYPE: "1",
    Month: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/OfferReport`,
        {
          LOC_CODE: user?.branch,
          Month: fromData?.Month,
          TRAN_TYPE: fromData?.TRAN_TYPE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result,"tabledata")
      setIsLoading(false);
      setTabledata(result.data?.Data||[]);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    Tabledata();
  }, []);

  const handleBack = () => {
    history.back();
  };
  const ondoubleclick = (row: any) => {
    console.log(row);
  };
  return (
    <div>
      <div className="shadow-signUp pb-2">
        <div className="md:col-span-12 gap-2 ">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">Service Offer Report</div>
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
          className="grid grid-cols-1 md:grid-cols-12 gap-1  dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3">
            <SelectSearch
              title="Month"
              options={monthsArray}
              name="Month"
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="Report Type"
              options={options}
              name="TRAN_TYPE"
              selectedValue={fromData.TRAN_TYPE}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2 mt-5">
            <Button variant={"save"} onClick={Tabledata}>
              show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
        </div>
        <div className="md:col-span-12">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={ondoubleclick}
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
        </div>

        <HashloaderComponent isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Team1;
