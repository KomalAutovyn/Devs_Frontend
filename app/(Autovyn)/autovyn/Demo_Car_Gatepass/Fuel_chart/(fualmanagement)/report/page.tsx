"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import SelectSearch from "@/components/atoms/Select";
import { MdAccountCircle } from "react-icons/md";
import { Car } from "lucide-react";

const columns1 = [
  { Header: "Sr No.", accessor: "TRAN_ID" },
  {
    Header: "date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      const date = value.split("T")[0];
      return date;
    },
  },
  { Header: "CUSTOMER NAME", accessor: "CUSTOMER_NAME" },
  { Header: "Fuel Vendors", accessor: "FuelVendors" },
  { Header: "Slip Given to / Driver", accessor: "SlipGivenDriver" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "ENGINE NO", accessor: "ENGINE_NO" },
  { Header: "REG NO", accessor: "VEH_REGNO" },
  { Header: "fuel type", accessor: "TYPE_OF_FUEL" },
  { Header: "Loc From", accessor: "FromLoc" },
  { Header: "Loc To", accessor: "FromTo" },
  { Header: "Last Km Driven", accessor: "KM_DRIVEN" },
  { Header: "Curr Odo", accessor: "CURR_ODO_KM" },
  {
    Header: "QUANTITY",
    accessor: "QUANTITY",
    Cell: ({ value }) => (value === null ? 0 : value),
  },
  { Header: "total DISt. ", accessor: "DISTANCE_BET" },
  { Header: "REMARK", accessor: "REMARK" },
];

const options = [
  {
    value: "1",
    label: "New Car Report",
  },
  {
    value: "2",
    label: "Demo Car Report",
  },
  {
    value: "3",
    label: "Inter Branch Report",
  },
];
const Team1 = () => {
  // function showSideAlert(message: any, type: any) {
  //     const Toast = Swal.mixin({
  //         toast: true,
  //         position: "top-end",
  //         showConfirmButton: false,
  //         timer: 3000,
  //         timerProgressBar: true,
  //         customClass: {
  //             container: "side-alert-container",
  //             popup: `side-alert-${type}`,
  //             title: "side-alert-title",
  //             icon: "side-alert-icon",
  //         },
  //     });

  //     Toast.fire({
  //         icon: type,
  //         title: message,
  //     });
  // }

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
        `${process.env.NEXT_PUBLIC_URL}/fuel/FuelReport`,
        {
          LOC_CODE: user?.branch,
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                <Car size={34} className="" />
                <div className="ml-4 mt-1">Fuel Slip Register</div>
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
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-3">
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
              title="Report Type"
              options={options}
              name="TRAN_TYPE"
              selectedValue={fromData.TRAN_TYPE}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2 mt-6">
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
