"use client";
import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { FcBusinessman } from "react-icons/fc";
import { FcBusinesswoman } from "react-icons/fc";
import HC_exporting from "highcharts/modules/exporting";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import GraphTableBar from "@/components/Templates/bargraphtable";
import Simapltable from "@/components/Templates/simpaltable";
import DataTable from "@/components/Templates/simpaltable";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

const columns = [
  {
    Header: "Employee Code",
    accessor: "y",
    width: 20,
  },
  {
    Header: "Employee Name",
    accessor: "name",
    width: 20,
  },
];
const columns1 = [
  { Header: "DEPARTMENT", accessor: "Department" },
  {
    Header: "JAN",
    accessor: "JAN",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "FEB",
    accessor: "FEB",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "MAR",
    accessor: "MAR",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "APR",
    accessor: "APR",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "MAY",
    accessor: "MAY",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "JUN",
    accessor: "JUN",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "JUL",
    accessor: "JUL",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "AUG",
    accessor: "AUG",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "SEP",
    accessor: "SEP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "OCT",
    accessor: "OCT",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "NOV",
    accessor: "NOV",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "DEC",
    accessor: "DEC",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "TOTAL",
    accessor: "Total",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
];

const Page = () => {
  const user = useCurrentUser();
  const [employee, setemployee] = useState();
  const [male, setmale] = useState();
  const [female, setfemale] = useState();
  const [empexp, setempexp] = useState([]);
  const [EmpDept, setEmpDept] = useState([]);
  const [DeptSal, setDeptSal] = useState([]);
  const [TotSal, setTotSal] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  HC_exporting(Highcharts);

  const fetchDataForPoint = async (point) => {
    const DIVISION = point;
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/deprtemp`,
        {
          DIVISION: DIVISION,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/dashboards/nomobile/HrDashBoard`,
          {
            Comp_Code: "TEST",
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(response.data.deptSal, "deptSal");
        const totalRow = response.data.deptSal.find(
          (department) => department.Department === "Total"
        );

        if (totalRow) {
          // Extract month-salary pairs
          const totalRowArray = Object.keys(totalRow)
            .filter((key) => key !== "Department" && key !== "Total")
            .map((month) => ({ month, salary: totalRow[month] }));

          console.log(totalRowArray);
          const data1 = totalRowArray.map((item) => ({
            name: item.month,
            y: item.salary,
          }));
          setTotSal(data1);
        }
        setemployee(response.data?.Employees);
        setmale(response.data?.Male);
        setfemale(response.data?.Female);
        const data = response.data?.Retention.map((item) => ({
          name: item.Joining_Year_Group,
          y: item.Total_Employees,
        }));
        setempexp(data);
        const data1 = response.data?.EmpDept.map((item) => ({
          name: item.name,
          y: item.y,
        }));
        setEmpDept(data1);
        setDeptSal(response.data?.deptSal);
      } catch (error) {
        console.error("Error fetching MonthMaster data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="pb-2 shadow-lg ">
      <div className="rounded shadow-lg bg-white dark:bg-dark mb-0">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <MdDashboard size={24} className="dark:text-white text-gray-700" />
            <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
              Hr Dashboard
            </h1>
          </div>
          <Button variant="print" onClick={() => history.back()}>
            Back
          </Button>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-12 gap-1 mt-1">
          <div className="col-span-12 md:col-span-12">
            <div>
              <div className="col-span-12 md:col-span-12">
                <div className="flex flex-wrap justify-between space-x-1">
                  <div className="rounded-t bg-white dark:bg-dark mb-1 mt-1 flex-1">
                    <div className="flex items-center justify-between md:col-span-4">
                      <div className="flex">
                        <FcBusinessman className="h-16 w-20" />
                        <FcBusinesswoman className="h-16 w-20 " />
                      </div>
                      <div className="mr-10 text-4xl font-bold">{employee}</div>
                    </div>
                  </div>
                  <div className="rounded-t bg-white dark:bg-dark mb-1 mt-1 flex-1">
                    <div className="flex items-center justify-between md:col-span-4">
                      <FcBusinessman className="h-16 w-20 ml-7" />
                      <div className="mr-10 text-4xl font-bold">{male}</div>
                    </div>
                  </div>
                  <div className="rounded-t bg-white dark:bg-dark mt-1 mb-1 flex-1">
                    <div className="flex items-center justify-between md:col-span-4">
                      <FcBusinesswoman className="h-16 w-20 ml-7" />
                      <div className="mr-10 text-4xl font-bold">{female}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-0">
                <GraphTableBar
                  columns={columns}
                  data={EmpDept}
                  isDialogOpen={isDialogOpen}
                  setIsDialogOpen={setIsDialogOpen}
                  title={"Department Wise Employees"}
                  func={fetchDataForPoint}
                />
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-12">
            <div className="grid grid-cols-12 gap-1">
              <div className="col-span-6 md:col-span-6 rounded ">
                <GraphTableBar
                  columns={columns}
                  data={empexp}
                  isDialogOpen={isDialogOpen}
                  setIsDialogOpen={setIsDialogOpen}
                  title={"Employees By Experience"}
                  func={fetchDataForPoint}
                  seriesname={"Department"}
                  yaxistitle={"Employees"}
                />
              </div>
              <div className="col-span-6 md:col-span-6 rounded ">
                <GraphTableBar
                  columns={columns}
                  data={TotSal}
                  isDialogOpen={isDialogOpen}
                  setIsDialogOpen={setIsDialogOpen}
                  title={"Month Wise Total Salary"}
                  func={fetchDataForPoint}
                  seriesname={"Month"}
                  yaxistitle={"Salary(in Rs.)"}
                />
              </div>
              <div className="col-span-12">
                <div className="flex bg-white dark:bg-dark items-center justify-between md:col-span-3">
                  <h1 className="px-6  text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                    Department wise Monthly Salary
                  </h1>
                </div>
                <div className=" mt-0 ">
                  <DataTable
                    columns={columns1}
                    height={"180px"}
                    data={DeptSal}
                    title={"Employee Salary By Department"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
