/* eslint-disable react/jsx-key */
"use client";

import React, { useEffect, useState } from "react";

import TableComponent from "@/components/atoms/DynamicTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaBoxOpen, FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";

import { Button } from "@/components/ui/button";
import SmallTitle from "@/components/atoms/smallTitle";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
interface formData {
  PayoutPolicy: any[];
}

// const columnsShow = [
//   "MODEL CODE",
//   "MODEL",
//   "FUEL",
//   ">=95%",
//   ">=100%",
// ];
// const columns = [
//   "MODEL_CD",
//   "Misc_Name",
//   "fuel_type",
//   "Slab_2",
//   "Slab_1"
// ];
// const constraints = {
//   MODEL_CD: { type: "TEXT", disabled: true },
//   Misc_Name: { type: "TEXT", disabled: true },
//   fuel_type: { type: 'TEXT', disabled: true },
//   Slab_1: { type: "NUMBER", required: true },
//   Slab_2: {  required: true },
// };
const fixedConstraints = {
  "Model Code": { type: "TEXT", disabled: true },
  "Model Name": { type: "TEXT", disabled: true },
  "Fuel Type": { type: "TEXT", disabled: true },
};
const monthsArray = [
  { label: "Apr", value: "4" },
  { label: "May", value: "5" },
  { label: "Jun", value: "6" },
  { label: "Jul", value: "7" },
  { label: "Aug", value: "8" },
  { label: "Sep", value: "9" },
  { label: "Oct", value: "10" },
  { label: "Nov", value: "11" },
  { label: "Dec", value: "12" },
  { label: "Jan", value: "1" },
  { label: "Feb", value: "2" },
  { label: "Mar", value: "3" },
];

const YourComponent: React.FC = () => {
  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 2000,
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
  const user = useCurrentUser();
  const [formData, setFormData] = useState<formData>({ PayoutPolicy: [] });
  const [tableData, setTableData] = useState(formData.PayoutPolicy || [{}]);
  const [columnsShow, setcolumnsShow] = useState([]);
  const [columns, setcolumns] = useState([]);
  const [constraints, setconstraints] = useState([]);
  const [misc_mssss, setmisc_mssss] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  useEffect(() => {
    setFormData((prevData: any) => ({
      ...prevData,
      PayoutPolicy: tableData,
    }));
  }, [tableData]);

  const [dates, setDates] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear(),
    region: null,
    location: null,
    department: null,
    Target: null,
  });

  const generateFinancialYearsArray = () => {
    const currentYear = new Date().getFullYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}-${endYear}`,
      });
    }

    return financialYears;
  };
  const yearoptions = generateFinancialYearsArray();

  const handleDateChange = (name: any, value: any) => {
    console.log(name, value);
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleMarutiPayoutReport = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL}/incentive/MarutiPayout?Mnth=${dates.MONTH}&Yr=${dates.YEAR}&compcode=${user?.Comp_Code}`;
  };

  const transformData = async () => {
    let result = [];
    console.log(misc_mssss);

    tableData.forEach((item) => {
      // Extract common fields
      const {
        "Model Code": modelCode,
        "Model Name": modelName,
        "Fuel Type": fuelType,
        UTD,
      } = item;

      // Iterate over each percentage field
      Object.keys(item).forEach((key) => {
        if (key.startsWith(">=") && parseFloat(item[key])) {
          // Create a new entry for each percentage field
          result.push({
            Model_Cd: modelCode,
            Model_Name: modelName,
            Fuel_Type: fuelType,
            Slab: misc_mssss[key],
            Price: item[key] !== null ? parseFloat(item[key]) : null,
            Mnth: dates.MONTH,
            yr: dates.YEAR,
            Target: dates.Target,
            export_type: 1,
            user_name: user?.name,
          });
        }
      });
    });
    try {
      setisLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/SavePayoutMaster`,
        {
          Array: result,
          Yr: dates.YEAR,
          Mnth: dates.MONTH,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Master Updated",
      });
      setisLoading(false);
      console.log(result);
    } catch (e) {
      setisLoading(false);
    }
  };

  //2nd Table Function

  useEffect(() => {
    handleButtonClick();
  }, [dates.MONTH, dates.YEAR]);
  const handleButtonClick = async () => {
    try {
      // setTabledata([]);
      setisLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Incentive/payoutMaster`,
        {
          Yr: dates.YEAR,
          Mnth: dates.MONTH,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == 200) {
        if (response?.data?.data?.length == 0) {
          Swal.fire({
            icon: "warning",
            title: "Please Wait",
            text: "Slab Masters not defined please Update master",
          });
          setcolumnsShow([]);
          setcolumns([]);
          setDates((prev) => ({
            ...prev,
            Target: null,
          }));
        }
        setTableData(response?.data?.data || []);
        console.log(Object.keys(response?.data?.data[0]));
        const remainingFields = Object.keys(response?.data?.data[0])?.slice(5);

        // Generate dynamic constraints from the remaining fields
        const dynamicConstraints = remainingFields.reduce((acc, field) => {
          acc[field] = { type: "NUMBER", required: true };
          return acc;
        }, {});

        setcolumnsShow(Object.keys(response?.data?.data[0])?.slice(2));
        setcolumns(Object.keys(response?.data?.data[0])?.slice(2));
        const constraints = { ...fixedConstraints, ...dynamicConstraints };
        setconstraints(constraints);
        setmisc_mssss(response?.data?.data2);
        const firstNonNullTarget = response?.data?.data.find(
          (item) => item.Target != null
        );
        setDates((prevData) => ({
          ...prevData,
          Target: firstNonNullTarget?.Target,
        }));
        setisLoading(false);
      }
      // showSideAlert(response.data.Message, "success");
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Masters Not found",
        "error"
      );
      setisLoading(false);
      console.error("Error uploading file:", error);
    }
  };
  useEffect(() => {
    console.log("-----------------------");
    console.log(misc_mssss);
    console.log("-----------------------");
  }, [constraints]);

  return (
    <>
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            {/* Left side */}
            <div className="flex items-center gap-2">
              <FaBoxOpen size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="New Car Payout And Reports" />
            </div>
            <div className="flex gap-2 ml-auto">
              <Button variant={"save"} onClick={transformData}>
                Save Policy
              </Button>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="p-3 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
          {/* <SmallTitle text="Upload Excel File" /> */}
          <div className="grid grid-cols-12 gap-4">
            <div className="lg:col-span-3 md:col-span-8 col-span-12">
              <Eselect
                mb={5}
                initialValue={dates?.MONTH?.toString()}
                option={monthsArray}
                title={"Month From"}
                name={"MONTH"}
                handleInputChange={handleDateChange}
                h={9}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-8 col-span-12">
              <Eselect
                mb={5}
                initialValue={dates?.YEAR?.toString()}
                option={yearoptions}
                title={"YEAR"}
                name={"YEAR"}
                handleInputChange={handleDateChange}
                h={9}
              />
            </div>
            <div className="lg:col-span-3 col-span-8">
              <Ainput
                title={"Month Target (No. of cars)"}
                type={"number"}
                name={"Target"}
                value={dates.Target}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-3 col-span-8 flex flex-wrap justify-start items-end">
              <Button
                variant={"update"}
                className="w-full md:w-8/12"
                onClick={handleMarutiPayoutReport}
              >
                Calculate Payout
              </Button>
            </div>

            <div className="lg:col-span-3 col-span-4 flex justify-start items-end flex-wrap h-full">
              {/* <Button variant={"save"} className=""
              // onClick={handleButtonClick}
              >
                show
              </Button> */}
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4  mt-2">
        <div className="grid grid-cols-12">
          <div className="col-span-12">
            <div className="overflow-x-auto mb-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
              <TableComponent
                columns={columns}
                tableData={tableData}
                setTableData={setTableData}
                constraints={constraints}
                columnsShow={columnsShow}
                Height={1}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default YourComponent;
