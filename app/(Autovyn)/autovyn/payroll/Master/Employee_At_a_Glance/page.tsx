"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { ItemType } from "antd/es/breadcrumb/Breadcrumb";
import React, { useEffect, useState } from "react";
import DataTable from "../../ARS/Online_Mark_Attendance/datatable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import LeaveProgressRing from "./progressring";
import Fselect from "@/components/atoms/Fselect";
import {
  AiOutlineCheckCircle,
  AiOutlineCloseCircle,
  AiOutlineCalendar,
} from "react-icons/ai";
import Swal from "sweetalert2";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import MediumTitle from "@/components/atoms/MediumTitle";
import { FaUsers } from "react-icons/fa";

const AttendanceCard = ({ attendance }) => {
  return (
    <div className=" dark:text-white text-black w-full dark:bg-input bg-white shadow-lg rounded-lg overflow-hidden mb-2">
      <div className="px-6 py-1">
        <div className="flex justify-between">
          <h2 className="font-semibold">{attendance.EmpName}</h2>
          <p className="">{attendance.DateDisplay}</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm">
            <p className="">In Time: {attendance.In1}</p>
            <p className="">Out Time: {attendance.Out1}</p>
          </div>
          <span
            className="px-2 py-1 text-xs font-semibold rounded-full"
            style={{ backgroundColor: attendance.colorCode }}
          >
            {attendance.AtnStatus}
          </span>
        </div>
      </div>
      <div className="flex gap-1 px-6 pb-2">
        {/* <div className="text-center"> */}
        <p className="">Paid value :- </p>
        <p className="font-semibold">{attendance.paidDays}</p>
        {/* </div> */}
      </div>
    </div>
  );
};

function showSideAlert(message, type) {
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

export default function Page() {
  const user = useCurrentUser();

  const getCurrentMonth = () => {
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-based
    return currentMonth < 10 ? `0${currentMonth}` : `${currentMonth}`;
  };

  const currentDate = new Date();
  const initaldata = {
    month: getCurrentMonth(),
    year: currentDate.getFullYear(),
    EMPCODE: null,
    Designation: null,
    MobileNo: null,
    Email: null,
    EmpName: null,
    Location: null,

    startDate: null,
    AttendanceDate: null,
    Name: null,
    OutTime: null,
    InTime: null,
    weekdays: null,
    MP_Remark: null,
    MP_Reason: null,
    shift: null,
    endDate: null,
    AttdenceDate2: null,
  };
  const [misdata, setMiscdata] = useState(initaldata);
  const [options, setOptions] = useState(null);
  const [UserCode, setUserCode] = useState(null);

  const [ViewMispunchData, setViewMispunchData] = useState([]);
  const [IsMispunchData, setIsMispunchData] = useState(false);
  const [BackButton, setBackButton] = useState(false);
  const [isClicked, setisClicked] = useState(false);
  const [roasterCreated, setRoasterCreated] = useState(null);
  const [roasterCorrected, setRoasterCorrected] = useState(null);
  const [roasterMessage, setRoasterMessage] = useState("");
  const [WeeklyOff, setWeeklyOff] = useState(null);
  const [LeaveData, setLeaveData] = useState([]);
  const [SalaryInfo, setSalaryInfo] = useState([]);
  const leaveTypes = [
    "Casual Leave",
    "Paid Leave",
    "Sick Leave",
    "Comp. Off (CO)",
  ];
  const [startDate, setstartDate] = useState(null);
  const [EndDate, setEndDate] = useState(null);
  const [summary, setSummary] = useState({
    Absents: 0,
    HalfDays: 0,
    Holidays: 0,
    PaidDays: 0,
    Presents: 0,
    Relaxations: 0,
    UnAprMP: 0,
    WO: 0,
  });
  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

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
              compcode: user?.Comp_Code,
              name: user?.name,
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

  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3;
    if (currentDate.getMonth() < financialYearStartMonth) {
      return currentYear - 1;
    }
    return currentYear;
  };

  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const year = currentYear - i;
      financialYears.push({
        value: `${year}`,
        label: `${year}`, // Only display the start year
      });
    }
    return financialYears;
  };

  const yearoptions = generateFinancialYearsArray();

  const handleMispunchData = (name, value) => {
    console.log(misdata.weekdays, "misdata.weekdays");
    setUserCode(value);
    setMiscdata((prevData) => ({ ...prevData, [name]: value }));
  };

  const fetchUserData = async () => {
    try {
      if (UserCode == "" || UserCode == null) {
        return;
      }
      setisClicked(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/approvalmatrixfindone`,
        { empcode: misdata.EMPCODE },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      setisClicked(false);
      const data = response.data.data;
      setMiscdata((prevState) => ({
        ...prevState,
        EmpName: data?.EMPNAME?.trim(), // Trim spaces if necessary
        Location: data?.Location,
        Email: data?.CORPORATEMAILID,
        Designation: data?.EMPLOYEEDESIGNATION,
        MobileNo: data?.MOBILE_NO,
      }));
    } catch (error) {
      setisClicked(false);
      console.error("An error occurred while fetching data:", error);
      throw error; // Throwing the error to propagate it to the caller
    }
  };

  const Roastercreation = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/RoasterCreation`,
        {
          empcode: misdata.EMPCODE,
          month: misdata.month,
          year: misdata.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      setRoasterCreated(response.data.isCreted);
      setRoasterCorrected(response.data.isCorrect);
      setRoasterMessage(response.data.message);
      setWeeklyOff(response.data.weeklyOff.WEEKLYOFF);
      setLeaveData(response.data.LeaveData);
      setSalaryInfo(response.data.SalaryInfoData);
    } catch (error) {
      console.error("An error occurred while fetching data:", error);
      throw error;
    }
  };

  const processedLeaveData = leaveTypes.map((type) => {
    const leave = LeaveData.find((item) => item.Leave_TypeName === type) || {};
    return {
      leaveType: type,
      opBal: leave.Op_Bal || 0,
      availLev: leave.Avail_Lev || 0,
      clBal: leave.Cl_Bal || 0,
      Gen_Lev: leave.Gen_Lev || 0,
    };
  });

  const MonthData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/MonthMasterRange`,
        {
          month: misdata.month,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data);
      const result = response.data.Result[0];
      setstartDate(result.Misc_Dtl1_Date);
      setEndDate(result.Misc_Dtl2_Date);
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  useEffect(() => {
    MonthData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getAttendance1`,
        {
          params: {
            empCode: misdata.EMPCODE,
            startDate: startDate,
            endDate: EndDate,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // const colorData = response.data?.Result;
      console.log(response.data);
      const summaryData = response.data?.Summary;
      if (summaryData) {
        setSummary(summaryData);
      }
      setBackButton(false);
      setIsMispunchData(false);
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  const colors = {
    Presents: "bg-[#22c55e]",
    Absents: "bg-[#c50e0b]",
    HalfDays: "bg-[#d7de0e]",
    WO: "bg-[#0fc1e0]",
    Holidays: "bg-[#7509da]",
    Relaxations: "bg-[#0f2ee0]",
    PaidDays: "bg-[#06870f]",
    UnAprMP: "bg-[#d50fe0]",
  };

  const MispunchdtlData = async () => {
    if (!misdata.EMPCODE) {
      showSideAlert("Please select EmpCode", "info");
      return;
    }
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getAttendance1`,
        {
          params: {
            empCode: misdata.EMPCODE,
            startDate: startDate,
            endDate: EndDate,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // const colorData = response.data?.Result;
      console.log(response.data);
      setViewMispunchData(response.data.Result);
      setIsMispunchData(true);
      setBackButton(true);
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  const saveUserData1 = async () => {
    if (!misdata.EMPCODE) {
      showSideAlert("Please select EmpCode", "info");
      return;
    }
    try {
      await MonthData();
      await fetchUserData();
      await Roastercreation();
      await fetchData();
    } catch (error) {
      console.error("An error occurred during saveUserData1 execution:", error);
    }
  };

  const RoasterCreationSave = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/CreateRoaster`,
        {
          empCode: misdata.EMPCODE,
          month: misdata.month,
          year: misdata.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // const colorData = response.data?.Result;
      console.log(response.data, "aa");
      if (response.data.success == true) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Roster Created Successfully",
        });
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  return (
    <main className="grid grid-cols-12 w-full  rounded-md gap-2">
      <div className="col-span-12  xl:col-span-12 shadow ">
        <div className="">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text="EMPLOYEE SUMMERY VIEW" />
              </div>
              <Button
                variant="print"
                onClick={() => {
                  history.back();
                }}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 px-4 gap-2">
          <div className="lg:col-span-2 md:col-span-6  col-span-12 mt-1">
            <CustomInputWithDatalist
              className={""}
              idPrefix="EMPCODE"
              name="EMPCODE"
              title="find Employee"
              options={options}
              selectedValue={
                misdata.EMPCODE ? misdata.EMPCODE : misdata.EMPCODE
              }
              handleInputChange={handleMispunchData}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6  col-span-12">
            <SelectSearch
              selectedValue={misdata.month}
              options={months}
              title={"month"}
              name={"month"}
              handleInputChange={handleMispunchData}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6  col-span-12">
            <SelectSearch
              selectedValue={misdata.year?.toString()}
              options={yearoptions}
              title={"year"}
              name={"year"}
              handleInputChange={handleMispunchData}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6  col-span-12 mt-6 ">
            <Button
              variant={"save"}
              onClick={saveUserData1}
              className="text-xs w-full"
              // loading={}
            >
              ~
            </Button>
          </div>
        </div>

        <div className="px-4 grid grid-cols-12 w-full gap-2 pt-2 text-[12px] lg:text-[10px] xl:text-[12px] uppercase whitespace-nowrap text-ellipsis">
          <div className="xl:col-span-3 lg:col-span-3 md:col-span-6 col-span-12 ">
            <div className="shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg">
                <p className=" text-gray-800 dark:text-white whitespace-nowrap text-ellipsis ">
                  <span className="font-bold text-gray-500">EmpName: </span>
                  {misdata.EmpName}
                </p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-2 lg:col-span-3 md:col-span-6 col-span-12 ">
            <div className="shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg">
                <p className=" text-gray-800 dark:text-white  whitespace-nowrap text-ellipsis">
                  <span className="font-bold text-gray-500">Location: </span>
                  {misdata.Location}
                </p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-3 lg:col-span-3 md:col-span-6 col-span-12 ">
            <div className="shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg">
                <p className=" text-gray-800 dark:text-white whitespace-nowrap text-ellipsis">
                  <span className="font-bold text-gray-500">Email: </span>
                  {misdata.Email}
                </p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-2 lg:col-span-3 md:col-span-6 col-span-12 ">
            <div className="shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg">
                <p className=" text-gray-800 dark:text-white whitespace-nowrap text-ellipsis">
                  <span className="font-bold text-gray-500">Mobile No: </span>
                  {misdata.MobileNo}
                </p>
              </div>
            </div>
          </div>
          <div className="xl:col-span-2 lg:col-span-3 md:col-span-6 col-span-12 ">
            <div className="shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg">
                <p className=" text-gray-800 dark:text-white">
                  <span className="font-bold text-gray-500">Designation: </span>
                  {misdata.Designation}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg px-2 mt-2 dark:bg-primary dark:bg-opacity-10">
          <div className="px-2 grid grid-cols-12 w-full gap-2 pb-1">
            <div className="lg:col-span-4 md:col-span-6 col-span-12 ">
              <div className="shadow-lg rounded">
                <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                  <span>Roster Creation</span>
                  <div className="ml-auto flex items-center gap-2">
                    {roasterCreated === false && (
                      <Button
                        variant={"save"}
                        onClick={RoasterCreationSave}
                        className="text-xs h-7"
                      >
                        Create
                      </Button>
                    )}
                    {/* <Button
                      variant={"update"}
                      onClick={() => console.log(misdata, "alalaal")}
                      className="text-xs h-7"
                    >
                      View
                    </Button> */}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 items-start  p-4">
                  {/* Roaster Created Section */}
                  <div className="flex flex-col">
                    <span className="font-medium text-base uppercase flex items-center gap-4">
                      Roster Created
                      {roasterCreated === true && (
                        <AiOutlineCheckCircle className="text-green-500 text-3xl -mt-[2px] text-save" />
                      )}
                      {roasterCreated === false && (
                        <AiOutlineCloseCircle className="text-red-500 text-3xl -mt-[2px] text-exit" />
                      )}
                    </span>
                    {roasterMessage && (
                      <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 font-normal">
                        {roasterMessage}
                      </div>
                    )}
                  </div>

                  {/* Roaster Correct Section */}
                  <div className="flex flex-col">
                    <span className="font-medium text-base uppercase flex items-center gap-4">
                      Roster Correct
                      {roasterCorrected === true && (
                        <AiOutlineCheckCircle className="text-green-500 text-3xl -mt-[2px] text-save" />
                      )}
                      {roasterCorrected === false && (
                        <AiOutlineCloseCircle className="text-red-500 text-3xl -mt-[2px] text-exit" />
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 md:col-span-6 col-span-12 shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                <span>Leave Generation</span>
                {/* <Button
                  variant={"update"}
                  onClick={() => console.log(misdata, "alalaal")}
                  className="text-xs h-7"
                >
                  View
                </Button> */}
              </div>
              <div className="grid grid-cols-2 gap-4 items-center mt-2"></div>
            </div>

            <div className="lg:col-span-4 md:col-span-6 col-span-12 shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                <span>Weekly Off Information</span>
                {/* <Button
                  variant={"update"}
                  onClick={() => console.log(ViewMispunchData, "alalaal")}
                  className="text-xs h-7"
                >
                  View
                </Button> */}
              </div>
              <div className="grid grid-cols-1 gap-4 items-center p-4">
                <div className="flex items-center gap-2">
                  <AiOutlineCalendar className="text-4xl text-save" />
                  <span className="font-medium text-base uppercase">
                    {WeeklyOff}
                  </span>
                </div>
              </div>
            </div>

            <div className="xl:col-span-6 md:col-span-12 col-span-12 shadow-lg rounded">
              <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                <span>Mispunch Information</span>
                {BackButton ? (
                  <Button
                    variant={"print"}
                    onClick={fetchData}
                    className="text-xs h-7"
                  >
                    Back
                  </Button>
                ) : (
                  <Button
                    variant={"update"}
                    onClick={MispunchdtlData}
                    className="text-xs h-7"
                  >
                    View
                  </Button>
                )}
              </div>
              {IsMispunchData ? (
                <div className="grid grid-cols-1  max-h-[270px] py-3 overflow-y-auto">
                  {ViewMispunchData.map((attendance, index) => (
                    <div className="pl-2" key={index}>
                      <AttendanceCard attendance={attendance} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.Presents} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Present:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.Presents}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.Absents} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Absent:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.Absents}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.HalfDays} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Half Day:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.HalfDays}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.WO} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Week Off:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.WO}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.Holidays} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Holiday:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.Holidays}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.Relaxations} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Relaxation:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.Relaxations}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.PaidDays} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">Paid Days:</span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.PaidDays}
                    </span>
                  </div>
                  <div className="flex items-center py-3 px-4 rounded bg-white dark:bg-input shadow">
                    <div
                      className={`${colors.UnAprMP} w-4 h-4 rounded-full mr-2`}
                    ></div>
                    <span className="text-lg font-semibold">
                      Unapproved MP:
                    </span>
                    <span className="text-xl font-semibold text-indigo-700 ml-4 ml-auto">
                      {summary.UnAprMP}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="xl:col-span-6 md:col-span-12 col-span-12">
              <div className="shadow-lg rounded">
                <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                  <span>Leave Information</span>
                  {/* <Button
                    variant={"update"}
                    onClick={() => console.log("Button clicked")}
                    className="text-xs h-7"
                  >
                    View
                  </Button> */}
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-2 items-center p-2">
                  {processedLeaveData.map((data, index) => (
                    <LeaveProgressRing
                      key={index}
                      leaveType={data.leaveType}
                      opBal={data.opBal}
                      availLev={data.availLev}
                      clBal={data.clBal}
                      GenLev={data.Gen_Lev}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="xl:col-span-6 md:col-span-12 col-span-12 ">
              <div className="shadow-lg rounded">
                <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded-t px-3 font-medium shadow-lg">
                  <span>Salary Information</span>

                  {/* <Button
                    variant={"update"}
                    onClick={MispunchdtlData}
                    className="text-xs h-7"
                  >
                    View
                  </Button> */}
                </div>
                <div className="space-y-2 text-[10px] lg:text-[12px]  ">
                  {/* First row: PF details */}
                  <div className="bg-white py-3 m-2 rounded grid grid-cols-3 gap-4">
                    {/* First Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">PF Effective from</p>
                      <p className="">{SalaryInfo[0]?.PF_Date}</p>
                    </div>

                    {/* Second Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">PF No</p>
                      <p className="">{SalaryInfo[0]?.pfnumber}</p>
                    </div>

                    {/* Third Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input">
                      <p className=" font-medium">UAN No</p>
                      <p className="">{SalaryInfo[0]?.UAN_No}</p>
                    </div>

                    {/* Fourth Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">ESIC Effective from</p>
                      <p className="">{SalaryInfo[0]?.ESI_Date}</p>
                    </div>

                    {/* Fifth Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">ESIC No</p>
                      <p className="">{SalaryInfo[0]?.esinumber}</p>
                    </div>

                    {/* Sixth Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input">
                      <p className=" font-medium">LWF</p>
                      <p className="">{SalaryInfo[0]?.LWFNO}</p>
                    </div>
                  </div>

                  {/* Second row: ESIC and other details */}

                  <div className="bg-white py-3 m-2 rounded grid grid-cols-3 gap-4">
                    {/* First Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Bank Name</p>
                      <p className="">{SalaryInfo[0]?.BANKNAME}</p>
                    </div>

                    {/* Second Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Account Number</p>
                      <p className="">{SalaryInfo[0]?.BANKACCOUNTNO}</p>
                    </div>

                    {/* Third Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input">
                      <p className=" font-medium">IFSC Code</p>
                      <p className="">{SalaryInfo[0]?.ifsc_code}</p>
                    </div>
                  </div>

                  {/* Fourth row: Salary and other financial details */}
                  <div className="bg-white py-3 m-2 rounded grid grid-cols-4 gap-4">
                    {/* First Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Emp Basic</p>
                      <p className="">{SalaryInfo[0]?.Basic}</p>
                    </div>

                    {/* Second Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">HRA</p>
                      <p className="">{SalaryInfo[0]?.HRA}</p>
                    </div>

                    {/* Third Column */}
                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Conv.</p>
                      <p className="">{SalaryInfo[0]?.Conveyance}</p>
                    </div>

                    <div className="flex flex-col items-start px-2 dark:bg-input">
                      <p className=" font-medium">Medical</p>
                      <p className="">{SalaryInfo[0]?.Medical}</p>
                    </div>

                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Other</p>
                      <p className="">{SalaryInfo[0]?.Other}</p>
                    </div>

                    <div className="flex flex-col items-start px-2 dark:bg-input  border-r">
                      <p className=" font-medium">Washing</p>
                      <p className="">{SalaryInfo[0]?.Washing}</p>
                    </div>

                    <div className="flex flex-col items-start px-2 dark:bg-input border-r">
                      <p className=" font-medium">Gross Sal.</p>
                      <p className="">{SalaryInfo[0]?.Gross_Salary}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
