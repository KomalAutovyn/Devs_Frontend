"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import Fselect from "@/components/atoms/Fselect";
import FselectMulti from "@/components/atoms/Fselectmulti";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useDateRange } from "@/app/hooks/use-date-range";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [data1, setdata1] = useState([]);
  const [states, setstates] = useState([]);
  const [branches, setbranches] = useState([]);
  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();

  const [dateRange, setDateRange] = useDateRange();

  const [dashbord, setDashboard] = useState({
    DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
    DATE_TO: dateRange.to || getCurrentDate(),
    branch: user?.branch,
  });

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    return today.toISOString().split("T")[0]; // YYYY-MM-DD format
  }

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const data = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/dashboards/Predata`,
          {
            branch: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(response, "response");
        setbranches(response.data.branches);
        setstates(response.data.states);
      } catch (err) {
        console.error(err);
        setIsClicked(false);
      }
    };
    data();
  }, []);

  const exportToExcel = () => {
    // Prepare the data
    const tableData = data1.flatMap((group) =>
      group.map((item) => {
        const rowData = {
          "Model Desc": item.ModelGroup,
          Model: item.ModelName,
        };

        branchCodes.forEach((branchCode) => {
          rowData[`Stock (${branchCode})`] = item[`Stock_${branchCode}`] || "-";
          rowData[`MTD BK (${branchCode})`] =
            item[`MTD_BK_${branchCode}`] || "-";
        });

        return rowData;
      })
    );

    // Create a new workbook and add the data
    const worksheet = XLSX.utils.json_to_sheet(tableData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Stock vs Booking");

    // Export the file
    XLSX.writeFile(workbook, "Stock_vs_Booking.xlsx");
  };

  const handleDashboard = async () => {
    setdata1([]);
    setIsClicked(true);
    const loc = Array.isArray(dashbord.branch)
      ? dashbord.branch.map((item) => item.value)
      : dashbord.branch.value;
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Stockandbooking`,
        {
          branch: loc,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          state: dashbord.states,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "response");
      setdata1(response.data);
      setIsClicked(false);
    } catch (err) {
      console.error(err);
      setIsClicked(false);
    }
  };
  const branchCodes =
    data1.length > 0
      ? Object.keys(data1[0][0])
          .filter((key) => key.startsWith("Stock_"))
          .map((key) => key.split("_")[1])
      : [];
  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded">
      <section className="col-span-12 p-2">
        <div className="bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow-md">
          <div className="flex items-center justify-between px-2 py-2">
            {/* Left side */}
            <div className="flex items-center space-x-1">
              <MdDashboard size={24} className="dark:text-white" />
              <MediumTitle text={"Stock vs Booking Dashboard"} />
            </div>

            {/* Right side (buttons) */}
            <div className="flex items-center space-x-2">
              <button
                className="flex items-center justify-center h-9 px-4 bg-primary text-white font-bold rounded-md transition-all duration-200 hover:bg-green-700"
                onClick={exportToExcel}
              >
                Export to Excel
              </button>

              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="col-span-12 lg:col-span-2 px-1">
        <Ainput
          title="DATE FROM"
          type="date"
          name="DATE_FROM"
          value={dashbord.DATE_FROM}
          handleInputChange={handleInputchange}
        />
      </div>

      <div className="col-span-12 lg:col-span-2 px-1">
        <Ainput
          title="DATE TO"
          type="date"
          name="DATE_TO"
          value={dashbord.DATE_TO}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-6 px-1 mt-1">
        <FselectMulti
          initialValue={dashbord.branch}
          name={"branch"}
          option={branches}
          handleInputChange={handleInputchange}
          title="Branch"
          errorMsg={!branches.length ? "No options Found" : ""}
          // isSelectAll={true}
          // isMulti={true}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <button
          className={`flex items-center justify-center h-9 w-24 mt-5 bg-primary text-white font-bold rounded-md transition-all duration-200 hover:bg-blue-700 ${
            isClicked ? "opacity-75" : ""
          }`}
          onClick={handleDashboard}
          disabled={isClicked}
        >
          <LuRefreshCcwDot
            className={`mr-2 ${isClicked ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      <div className="overflow-scroll col-span-12 p-2 mt-2 rounded shadow-lg h-[900px]">
        <table className="w-full border-collapse border border-gray-300 bg-white dark:bg-primary dark:bg-opacity-10">
          <thead>
            <tr>
              <th className="px-2 py-2 text-left text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis border border-gray-300">
                Model Desc
              </th>
              <th className="px-2 py-2 text-left text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis border border-gray-300">
                Model
              </th>
              {branchCodes.length === 0 && (
                <>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis ">
                    Stock
                  </th>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis">
                    MTD BK
                  </th>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis w-20"></th>
                </>
              )}
              {branchCodes.map((branchCode) => (
                <React.Fragment key={branchCode}>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis border border-gray-300">
                    Stock ({branchCode})
                  </th>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis border border-gray-300">
                    MTD BK ({branchCode})
                  </th>
                  <th className="px-2 py-2 text-center text-sm font-medium text-gray-500 whitespace-nowrap text-ellipsis w-10 bg-off dark:bg-dark"></th>
                </React.Fragment>
              ))}
            </tr>
          </thead>

          <tbody className="">
            {data1.map((group, groupIndex) => {
              // Calculate totals for the current group
              const totals = {};
              group.forEach((item) => {
                branchCodes.forEach((branchCode) => {
                  totals[`Stock_${branchCode}`] =
                    (totals[`Stock_${branchCode}`] || 0) +
                    (item[`Stock_${branchCode}`] || 0);
                  totals[`MTD_BK_${branchCode}`] =
                    (totals[`MTD_BK_${branchCode}`] || 0) +
                    (item[`MTD_BK_${branchCode}`] || 0);
                });
              });
              return (
                <React.Fragment key={groupIndex}>
                  {group?.map((item, itemIndex) => (
                    <tr key={itemIndex}>
                      <td className="border border-gray-300 p-2 whitespace-nowrap text-ellipsis">
                        {item.ModelGroup}
                      </td>
                      <td className="border border-gray-300 p-2 whitespace-nowrap text-ellipsis">
                        {item.ModelName}
                      </td>
                      {branchCodes.map((branchCode) => (
                        <>
                          <td className="border border-gray-300 whitespace-nowrap text-ellipsis p-2 text-right">
                            {item[`Stock_${branchCode}`] !== undefined
                              ? item[`Stock_${branchCode}`]
                              : "-"}
                          </td>
                          <td className="border border-gray-300 whitespace-nowrap text-ellipsis p-2 text-right">
                            {item[`MTD_BK_${branchCode}`] !== undefined
                              ? item[`MTD_BK_${branchCode}`]
                              : "-"}
                          </td>
                          <td className=" bg-off dark:bg-dark whitespace-nowrap text-ellipsis p-2"></td>
                        </>
                      ))}
                    </tr>
                  ))}
                  {/* Totals Row */}
                  <tr>
                    <td className="border border-gray-300 p-2 font-bold bg-[#FFFFC8] ">
                      Total
                    </td>
                    <td className="border border-gray-300 p-2 bg-[#FFFFC8] "></td>
                    {branchCodes.map((branchCode) => (
                      <>
                        <td className="border border-gray-300 bg-[#FFFFC8]  whitespace-nowrap text-ellipsis p-2 font-bold text-right">
                          {totals[`Stock_${branchCode}`] !== undefined
                            ? totals[`Stock_${branchCode}`]
                            : "-"}
                        </td>
                        <td className="border border-gray-300 bg-[#FFFFC8]  whitespace-nowrap text-ellipsis p-2 font-bold text-right">
                          {totals[`MTD_BK_${branchCode}`] !== undefined
                            ? totals[`MTD_BK_${branchCode}`]
                            : "-"}
                        </td>
                        <td className="  whitespace-nowrap text-ellipsis p-2 bg-off dark:bg-dark"></td>
                      </>
                    ))}
                  </tr>
                  {/* Optional separator for groups */}
                  <tr>
                    <td
                      colSpan={2}
                      className=" p-2 text-center bg-off dark:bg-dark"
                    />
                    <td
                      colSpan={branchCodes.length * 3}
                      className=" p-2 text-center bg-off dark:bg-dark"
                    >
                      &nbsp;
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Page;
