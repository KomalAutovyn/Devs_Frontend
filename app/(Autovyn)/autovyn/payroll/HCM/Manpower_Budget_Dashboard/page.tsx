"use client";
import React, { MouseEventHandler, useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import MediumTitle from "@/components/atoms/MediumTitle";
import BudgDashDept from "@/components/Templates/budgDeptDash";
import BudgDashDesg from "@/components/Templates/budgDesgDash";
import DivClickData from "@/components/Templates/divClick";
import { FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const Page = () => {
  const user = useCurrentUser();
  const [empexp, setempexp] = useState([]);
  const [EmpDept, setEmpDept] = useState([]);
  const [newJoin, setnewJoin] = useState([]);
  const [newJoinData, setnewJoinData] = useState([]);
  const [leavingData, setleavingData] = useState([]);
  const [ttlEmp, setttlEmp] = useState([]);
  const [desgBudg, setdesgBudg] = useState([]);
  const [desgBudg1, setdesgBudg1] = useState([]);
  const [deptSal, setdeptSal] = useState([]);
  const [deptSalExc, setdeptSalExc] = useState([]);
  const [desgSal, setdesgSal] = useState([]);
  const [desgSalExc, setdesgSalExc] = useState([]);
  const [leaveEmp, setleaveEmp] = useState([]);
  const [grossEmp, setgrossEmp] = useState([]);
  const [activeTab, setActiveTab] = useState<number>(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);

  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const columns = [
    {
      Header: "Employee Code",
      accessor: "EMPCODE",
      width: 20,
    },
    {
      Header: "Employee Name",
      accessor: "name",
      width: 20,
    },
    {
      Header: "Joining Date",
      accessor: "Date",
      width: 20,
    },
  ];
  const columns1 = [
    {
      Header: "Employee Code",
      accessor: "EMPCODE",
      width: 20,
    },
    {
      Header: "Employee Name",
      accessor: "name",
      width: 20,
    },
    {
      Header: "Leaving Date",
      accessor: "Date",
      width: 20,
    },
  ];
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/budget/finOpenings`,
          {},
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        const data = response.data?.data.map((item) => ({
          name: item.DEPARTMENT,
          y: item.Openings,
        }));
        setempexp(data);
        const data1 = response.data?.data2.map((item) => ({
          name: item.DEPARTMENT,
          y: item.Openings,
        }));
        setEmpDept(data1);
        const data2 = response.data?.data1.map((item) => ({
          name: item.EMPLOYEEDESIGNATION,
          y: item.Openings,
        }));
        setdesgBudg(data2);
        const data3 = response.data?.data6.map((item) => ({
          name: item.EMPLOYEEDESIGNATION,
          y: item.Openings,
        }));
        setdesgBudg1(data3);
        const data4 = response.data?.data7.map((item) => ({
          name: item.SalaryDivision,
          y: item.Salary_Budget_Difference,
        }));
        setdeptSal(data4);
        const data5 = response.data?.data8.map((item) => ({
          name: item.SalaryDivision,
          y: item.Salary_Budget_Difference,
        }));
        setdeptSalExc(data5);
        const data6 = response.data?.data9.map((item) => ({
          name: item.EMPLOYEEDESIGNATION,
          y: item.Salary_Budget_Difference,
        }));
        setdesgSal(data6);
        const data7 = response.data?.data10.map((item) => ({
          name: item.EMPLOYEEDESIGNATION,
          y: item.Salary_Budget_Difference,
        }));
        setdesgSalExc(data7);
        setnewJoinData(response.data?.data12);
        setleavingData(response.data?.data13);
        setnewJoin(response.data?.data3);
        setleaveEmp(response.data?.data4);
        setttlEmp(response.data?.data5);
        setgrossEmp(response.data?.data11);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="pb-2 shadow-lg ">
      <div className="rounded shadow-lg bg-white dark:bg-dark mb-2  py-2 px-2">
        <div className="flex items-center justify-between md:col-span-3 px-6">

          <h1 className="flex gap-x-2   font-bold text-pretty sm:text-sm md:text-lg lg:text-2xl uppercase">
            <FaUsers size={34} title="Payroll" className="mt-1" />budget dashboard
          </h1>

          <Button
            variant="print"
            onClick={() => window.history.back()}
          >
            Back
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-1 m-1">
        <div className="lg:col-span-3 md:col-span-12 col-span-12  flex justify-between  bg-white dark:bg-dark rounded px-4">
          <div className="lg:text-xl md:text-lg text-base font-bold">
            <MediumTitle text={"Availble Employees"} />
          </div>
          <MediumTitle text={grossEmp} />
        </div>
        <div className="text-ellipsis whitespace-nowrap lg:col-span-3 md:col-span-12 col-span-12 bg-white dark:bg-dark rounded px-4">
          <DivClickData
            title={"New Joining This Month"}
            value={newJoin}
            tableData={newJoinData}
            columns={columns}
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
          />
        </div>
        <div className="text-ellipsis whitespace-nowrap lg:col-span-3 md:col-span-12 col-span-12 bg-white dark:bg-dark rounded px-4">
          <DivClickData
            title={"Employees Leave This Month"}
            value={leaveEmp}
            tableData={leavingData}
            columns={columns1}
            isDialogOpen={isDialogOpen1}
            setIsDialogOpen={setIsDialogOpen1}
          />
        </div>
        <div className="lg:col-span-3 md:col-span-12 col-span-12  flex justify-between  bg-white dark:bg-dark rounded px-4">
          <div className="lg:text-xl md:text-lg text-base font-bold">
            <MediumTitle text={"Total Availble Employees"} />
          </div>
          <MediumTitle text={ttlEmp} />
        </div>
      </div>

      <div className="flex justify-center w-fit bg-white rounded-lg dark:bg-primary p-2">
        <button
          className={`px-4 py-2 text-sm font-bold rounded uppercase mx-1 ${
            activeTab === 1 ? "bg-primary  text-white" : "bg-off dark:bg-dark"
          }`}
          data-tab-number="1"
          onClick={handleTabClick}
        >
          Department Wise Budget
        </button>
        <button
          className={`px-4 py-2 text-sm font-bold rounded uppercase mx-1 ${
            activeTab === 2 ? "bg-primary   text-white" : "bg-off dark:bg-dark"
          }`}
          data-tab-number="2"
          onClick={handleTabClick}
        >
          Designation Wise Budget
        </button>
      </div>
      <div className="p-0 m-0">
        {activeTab === 1 && (
          <BudgDashDept
            empexp={empexp}
            EmpDept={EmpDept}
            deptSal={deptSal}
            deptSalExc={deptSalExc}
          />
        )}
        {activeTab === 2 && (
          <BudgDashDesg
            desgBudg={desgBudg}
            desgBudg1={desgBudg1}
            desgSal={desgSal}
            desgSalExc={desgSalExc}
          />
        )}
      </div>
    </div>
  );
};

export default Page;
