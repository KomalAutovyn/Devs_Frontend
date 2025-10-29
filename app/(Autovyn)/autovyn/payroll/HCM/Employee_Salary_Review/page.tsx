"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaEllipsisH, FaUsers } from "react-icons/fa";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import MediumTitle from "@/components/atoms/MediumTitle";


const Bookingdetails = () => {
  const [tabledata, setTabledata] = useState([]);
  const [options, setOptions] = useState(null);
  const [isClicked, setisClicked] = useState(false);
  const [dates, setDates] = useState({
    EmpCode: "",
  });

  const user = useCurrentUser();

  useEffect(() => {
    OutServiceView();
  }, []);

 
  const handleMispunchData = (name, value) => {
    setDates((prevData) => ({ ...prevData, [name]: value }));
  };


  useEffect(() => {
    const fetchData1 = async () => {
      if (options) return;
      setisClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/users/findAllEmployee`,
          {
            branch: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setOptions(response.data.data);
        setisClicked(false);
      } catch (e) {
        setisClicked(false);
        console.log(e);
      }
    };
    fetchData1();
  }, []);


  const OutServiceView = async () => {
    setisClicked(true);
    console.log(dates.EmpCode,'dates.EmpCode')
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/SalaryStrReport`,
        {
          EmpCode: dates.EmpCode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setisClicked(false);
      const sortedData = result.data.Result.sort(
        (a, b) => new Date(a.Effective_date) - new Date(b.Effective_date)
      );
      setTabledata(sortedData);
    } catch (error) {
        setisClicked(false);
      console.error("Error occurred while making the request:", error);
    }
  };

  
const handleBack = () => {
  history.back();
};

  return (
    <div className="container mx-auto p-6">
      <div className="rounded-lg shadow-lg">
      <div className="flex flex-col bg-white rounded-t-lg dark:bg-dark p-2 md:flex-row md:items-center md:justify-between mb-6">
          <div className="font-bold text-xl md:text-xl text-gray-800 dark:text-white">
            <div className="flex ms-auto">
              <FaUsers size={34} title="Payroll" className="mt-1" />
              <MediumTitle text={"EMPLOYEE SALARY REVIEW"} />
            </div>
          </div>
          <Button
            variant="print"
            onClick={handleBack}
          >
            Back
          </Button>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-2 dark:bg-primary dark:bg-opacity-10 pb-2 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-4 mt-1">
          <CustomInputWithDatalist
              className={""}
              idPrefix="EMPCODE"
              name="EmpCode"
              title="find Employee"
              options={options}
              selectedValue={
                dates.EmpCode ? dates.EmpCode : dates.EmpCode
              }
              handleInputChange={handleMispunchData}
            />
          </div>

          <div className="md:col-span-2 mt-6">
            <Button
              variant={"save"}
              onClick={OutServiceView}
              className="w-full"
            >
              Show
            </Button>
          </div>
          <div className="md:col-span-6">
            <div className="shadow-lg rounded uppercase whitespace-nowrap text-ellipsis">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg mt-6">
                {tabledata.length > 0 && (
                  <p className="font-bold text-gray-500 dark:text-white whitespace-nowrap text-ellipsis">
                    {tabledata[0].EMPLOYEEDESIGNATION} -{" "}
                    {tabledata[0].DEPARTMENT} {tabledata[0].EMPLOYEENAME}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 px-3">
          {tabledata.map((item, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
                 text-black dark:text-white p-4 rounded-md shadow-md transition-transform 
                 duration-300 hover:shadow-xl bg-white dark:bg-primary dark:bg-opacity-10 
                 hover:translate-y-[-3px]"
            >
              <div className="relative">
                <FaEllipsisH
                  className="absolute top-2 right-2 text-black dark:text-white"
                  size={30}
                />
              </div>

              <h3 className="text-lg font-extrabold mb-3 uppercase whitespace-nowrap text-ellipsis">
                {index < tabledata.length - 1 ? (
                  <>
                    {new Date(item.Effective_date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    -{" "}
                    {new Date(
                      tabledata[index + 1].Effective_date
                    ).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </>
                ) : (
                  <>
                    {new Date(item.Effective_date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    - Ongoing
                  </>
                )}
              </h3>

              <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                <p className="text-sm">
                  <span className="font-semibold">Emp Code:</span>{" "}
                  {item.Emp_Code}
                </p>
                <p className="text-sm border border-green p-1">
                  <span className="font-semibold">Gross Salary:</span>{" "}
                  {item.Gross_Salary}
                </p>

                <p className="text-sm">
                  <span className="font-semibold">Basic:</span> {item.Basic}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">HRA:</span> {item.HRA}
                </p>

                <p className="text-sm">
                  <span className="font-semibold">Conveyance:</span>{" "}
                  {item.Conveyance}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Washing Allowance:</span>{" "}
                  {item.Washing}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Medical:</span>{" "}
                  {item.Medical}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Other:</span>{" "}
                  {item.Other}
                </p>

                <p className="text-sm">
                  <span className="font-semibold">Modified User:</span>{" "}
                  {item.MODIFIED_USER}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Modified Date:</span>{" "}
                  {item.MOD_DATE ? item.MOD_DATE.split("-").reverse().join("-") : ""}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Modified Time:</span>{" "}
                  {item.MOD_TIME}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center font-bold text-lg text-black dark:text-white">
          TOTAL ROWS: {tabledata.length}
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
