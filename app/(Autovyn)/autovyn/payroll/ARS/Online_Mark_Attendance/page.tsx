"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { ItemType } from "antd/es/breadcrumb/Breadcrumb";
import React, { useEffect, useRef, useState } from "react";
import DataTable from "./datatable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "./Fselect";
import Swal from "sweetalert2";
import FileViewer from "@/components/atoms/Fileviewer";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaSearch, FaUsers } from "react-icons/fa";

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

const weekdaysoptions = [
  { label: "Monday", value: "1" },
  { label: "Tuesday", value: "2" },
  { label: "Wednesday", value: "3" },
  { label: "Thursday", value: "4" },
  { label: "Friday", value: "5" },
  { label: "Saturday", value: "6" },
  { label: "Sunday", value: "0" },
];

export default function Page() {
  const [globalFilter, setGlobalFilter] = useState("");
  const user = useCurrentUser();

  const leaveTypes = [
    { leavename: "Casual Leave" },
    { leavename: "Paid Leave" },
    { leavename: "Sick Leave" },
    { leavename: "Comp. Off (CO)" },
  ];

  const initialLeaveData = leaveTypes.map((type) => ({
    leavename: type.leavename,
    Op_Bal: "",
    Gen_Lev: "",
    Avail_Lev: "",
    Cl_Bal: "",
  }));

  const getCurrentMonth = () => {
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-based
    return currentMonth < 10 ? `0${currentMonth}` : `${currentMonth}`;
  };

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
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}`,
      });
    }
    return financialYears;
  };

  const yearoptions = generateFinancialYearsArray();

  const currentDate = new Date();
  const initaldata = {
    startDate: null,
    AttendanceDate: null,
    Name: null,
    EMPCODE: null,
    OutTime: null,
    InTime: null,
    weekdays: null,
    MP_Remark: null,
    MP_Reason: null,
    SPL_REMARK: null,
    shift: null,
    month: getCurrentMonth(),
    endDate: null,
    year: currentDate.getFullYear(),
    AttdenceDate2: null,
    leaveData: initialLeaveData,
  };
  const [misdata, setMiscdata] = useState(initaldata);
  const [tabledata, setTabledata] = useState([]);
  const [empcode, setEmpcode] = useState([]);
  const [leavedata, setLeavedata] = useState([
    {
      Op_Bal: 0,
      Gen_Lev: 0,
      Avail_Lev: 0,
      Cl_Bal: 0,
      Leave_TypeName: "Casual Leave",
      Leave_Type: 4,
    },
    {
      Op_Bal: 0,
      Gen_Lev: 0,
      Avail_Lev: 0,
      Cl_Bal: 0,
      Leave_TypeName: "Paid Leave",
      Leave_Type: 5,
    },
    {
      Op_Bal: 0,
      Gen_Lev: 0,
      Avail_Lev: 0,
      Cl_Bal: 0,
      Leave_TypeName: "Sick Leave",
      Leave_Type: 6,
    },
    {
      Op_Bal: 0,
      Gen_Lev: 0,
      Avail_Lev: 0,
      Cl_Bal: 0,
      Leave_TypeName: "Comp. Off (CO)",
      Leave_Type: 9,
    },
  ]);
  const [shiftoption, setShiftoption] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [imageSrc1, setImageSrc1] = useState(null);
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [MPList, setMPList] = useState([]);
  const [MPRemarksList, setMPRemarksList] = useState([]);
  const [punchIn, setPunchIn] = useState(null);
  const [punchOut, setPunchOut] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const selectSearchRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  const toggleSection = () => setIsOpen(!isOpen);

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

  const handleInputAllChange = (index, field, value) => {
    setMiscdata((prevState) => {
      const updatedLeaveData = [...prevState.leaveData];
      updatedLeaveData[index][field] = value;
      return { ...prevState, leaveData: updatedLeaveData };
    });
  };

  const handleFileChange = (event: any) => {
    setPunchOut(null);
    const file = event.target.files[0];
    setPunchOut(file);
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setImageSrc(e.target.result);
      };

      reader.readAsDataURL(file);
    } else {
      setImageSrc(null);
    }
  };
  const handleFileChange1 = (event: any) => {
    setPunchIn(null);
    const file = event.target.files[0];
    setPunchIn(file);
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setImageSrc1(e.target.result);
      };

      reader.readAsDataURL(file);
    } else {
      setImageSrc1(null);
    }
  };

  const columns = [
    { Header: "Emp_Code", accessor: "Emp_Code", width: 20, align: "center" },
    {
      Header: "Atn_Date",
      accessor: "formatted_dateoffice",
      width: 22,
      align: "center",
    },
    {
      Header: "StTime",
      accessor: "shiftstarttime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
      width: 10,
      align: "center",
    },
    {
      Header: "EndTime",
      accessor: "shiftendtime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
      width: 10,
      align: "center",
    },
    {
      Header: "InTime",
      accessor: "in1",
      width: 10,
      align: "center",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "OutTime",
      accessor: "out1",
      width: 10,
      align: "center",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Work_Hrs", accessor: "hoursworked", width: 10, align: "center" },
    { Header: "Status", accessor: "status", width: 40, align: "center" },
    { Header: "Mp_Status", accessor: "MP_Status", width: 40, align: "center" },
    { Header: "Mp_Aprvl", accessor: "MAN_APPR", width: 40, align: "center" },
    {
      Header: "PresentValue",
      accessor: "presentvalue",
      width: 40,
      align: "center",
    },
    {
      Header: "AbsentValue",
      accessor: "absentvalue",
      width: 40,
      align: "center",
    },
    {
      Header: "CURRENTJOIN",
      accessor: "CURRENTJOINDATE",
      align: "center",
      Cell: (row) => {
        // Convert the INST_DATE to the desired format "dd/mm/yyyy"
        const date = new Date(row.value);
        const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${(
          date.getMonth() + 1
        )
          .toString()
          .padStart(2, "0")}/${date.getFullYear()}`;
        return <span>{formattedDate}</span>;
      },
      width: 22,
    },
    { Header: "Region", accessor: "Region", width: 40, align: "center" },
    { Header: "Sal_region", accessor: "salreason", width: 40, align: "center" },
    { Header: "MI_REMARK", accessor: "MI_REMARK", width: 40, align: "center" },
    {
      Header: "SPL_REMARK",
      accessor: "SPL_REMARK",
      width: 40,
      align: "center",
    },
    {
      Header: "MISPUNCH_REC",
      accessor: "MISPUNCH_REC",
      width: 40,
      align: "center",
    },
    { Header: "WO_Value", accessor: "wo_value", width: 40, align: "center" },
    {
      Header: "LeaveValue",
      accessor: "leavevalue",
      width: 40,
      align: "center",
    },
    {
      Header: "Prob_Period",
      accessor: "in1mannual",
      width: 40,
      align: "center",
    },
    {
      Header: "NightShift",
      accessor: "NightShift",
      width: 40,
      align: "center",
    },
    { Header: "Reject_By", accessor: "Reject_By", width: 40, align: "center" },
    { Header: "App_in1", accessor: "App_in1", width: 40, align: "center" },
    { Header: "App_out1", accessor: "App_out1", width: 40, align: "center" },
    { Header: "In_Add", accessor: "In_Add", width: 40, align: "center" },
    { Header: "Our_Add", accessor: "Out_Add", width: 40, align: "center" },
    { Header: "MAN_REJ", accessor: "MAN_REJ", width: 40, align: "center" },
  ];
  useEffect(() => {
    const fetchData = async () => {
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
        setEmpcode(response.data?.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const getMPRemarksList = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/mobile/getMPRemarksList`,
          {
            params: {
              Comp_Code: "demo",
            },
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setMPRemarksList(response.data?.Result);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    getMPRemarksList();
  }, []);

  useEffect(() => {
    const getMPList = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/mobile/getMPList`,
          {
            params: {
              Comp_Code: "demo",
              getListFor: 1
            },
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setMPList(response.data?.Result);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    getMPList();
  }, []);

  const handleTableClick = (row) => {
    console.log(row, "ssslslsl");
    setInputsDisabled(false);
    const formatDate = (date) => {
      return date?.split("T")[0];
    };

    const formatTime = (date) => {
      return date?.split("T")[1].substring(0, 5);
    };

    setMiscdata((prev) => ({
      ...prev,
      startDate: formatDate(row.dateoffice),
      endDate: formatDate(row.dateoffice),
      InTime: formatTime(row.in1),
      OutTime: formatTime(row.out1),
      AttdenceDate2: formatDate(row.dateoffice),
      MP_Remark: row.MI_Remark?.toString() || "",
      SPL_REMARK: row.SPL_REMARK,
      MP_Reason: row.mipunch_reason,
    }));
    const baseURL = "https://erp.autovyn.com/backend/fetch";
    setImageSrc1(
      row.Mispunch_In_Image
        ? `${baseURL}?filePath=${row.Mispunch_In_Image}`
        : null
    );
    setImageSrc(
      row.Mispunch_Out_Image
        ? `${baseURL}?filePath=${row.Mispunch_Out_Image}`
        : null
    );

    setSelectedRow(row);
    if (selectSearchRef.current) {
      selectSearchRef.current.focus(); // Open the dropdown programmatically
      selectSearchRef.current.open();
    }
  };

  const handleMispunchData = (name, value) => {
    setMiscdata((prevData) => ({ ...prevData, [name]: value }));
  };

  const CheckData = () => {
    if (!misdata?.month) {
      showSideAlert("Please select a month", "error");
      return;
    }

    if (!misdata?.year) {
      showSideAlert("Please select a year", "error");
      return;
    }

    if (!misdata?.EMPCODE) {
      showSideAlert("Please select a valid employee code", "error");
      return;
    }

    // If all validations pass, proceed with fetching data
    fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
  };

  const fetchAttendanceData = async (empcode, month, year) => {
    setTabledata([]);
    setLeavedata([
      {
        Op_Bal: 0,
        Gen_Lev: 0,
        Avail_Lev: 0,
        Cl_Bal: 0,
        Leave_TypeName: "Casual Leave",
        Leave_Type: 4,
      },
      {
        Op_Bal: 0,
        Gen_Lev: 0,
        Avail_Lev: 0,
        Cl_Bal: 0,
        Leave_TypeName: "Paid Leave",
        Leave_Type: 5,
      },
      {
        Op_Bal: 0,
        Gen_Lev: 0,
        Avail_Lev: 0,
        Cl_Bal: 0,
        Leave_TypeName: "Sick Leave",
        Leave_Type: 6,
      },
      {
        Op_Bal: 0,
        Gen_Lev: 0,
        Avail_Lev: 0,
        Cl_Bal: 0,
        Leave_TypeName: "Comp. Off (CO)",
        Leave_Type: 9,
      },
    ]);

    setMiscdata({
      ...misdata,
      InTime: null,
      OutTime: null,
      MP_Reason: null,
      MP_Remark: null,
      startDate: null,
      endDate: null,
      AttdenceDate2: null,
      shift: null,
    });
    setImageSrc1(null);
    setImageSrc(null);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/fetchAttendanceData`,
        {
          empcode: empcode,
          month: month,
          year: year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data?.Warning) {
        Swal.fire({
          icon: "warning",
          title: "Warning",
          text: `${response.data?.Warning}`,
        });
      }

      
      setTabledata(response.data.Result);
      const weeklyOff = response.data?.WEEKLYOFFData[0]?.WEEKLYOFF;
      if (weeklyOff) {
        setMiscdata((prevData) => ({
          ...prevData,
          weekdays: weeklyOff,
        }));
      }
      setLeavedata((prevLeaveData) => {
        return prevLeaveData.map((leave) => {
          const updatedRow = response.data.LeaveData.find(
            (apiRow) =>
              apiRow.Leave_Type === leave.Leave_Type &&
              (apiRow.Op_Bal !== 0 ||
                apiRow.Gen_Lev !== 0 ||
                apiRow.Avail_Lev !== 0 ||
                apiRow.Cl_Bal !== 0)
          );

          // If a match with non-zero values is found, update the row
          return updatedRow ? { ...leave, ...updatedRow } : leave;
        });
      });

      const empNameValue = response.data?.EmpNameValueData[0];
      if (empNameValue) {
        setMiscdata((prevData) => ({
          ...prevData,
          Name: empNameValue.EMPNAME, // Assuming the field is EMP_NAME
        }));
        setIsClicked(true);
      }
    } catch (error) {
      console.log(error);
      console.error("Error fetching mispunched data:", error);
      Swal.fire({
        icon: "info",
        title: "Roaster Not Created",
        text: `${error.response.data.Message}`,
      });
    }
    setIsClicked(false);
  };

  const handlesave = async () => {
    console.log(misdata, "misdata");
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/ars/Emp_Atnrun`,
      {
        EMPCODE: misdata.EMPCODE,
        Month: misdata.month,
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
      title: "Success!",
      text: "AttendanceRe Run In Process It May Take 1-2 Minutes",
    });
  };

  const ShiftMaster = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/employee/masters`,
      {},
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    // console.log(data, "masterDataaa");
    setShiftoption(response.data.data.EMP_SHIFT);
  };

  const changeweeklyoff = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Update Weekly Off`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      if (!misdata.EMPCODE) {
        showSideAlert("Please select Employee Code", "info");
        return;
      }

      if (!misdata.weekdays) {
        showSideAlert("Please select weekdays", "info");
        return;
      }
      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/changeweeklyoff`,
          {
            EMPCODE: misdata.EMPCODE,
            weekdays: misdata.weekdays,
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

        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "WeekDays Updated.",
        });
        setIsClicked(true);
        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the Weekdays. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };

  const Updateshiftchange = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Update Multiple Shift`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      // if (
      //   !misdata?.InTime ||
      //   misdata?.InTime == "00" ||
      //   !misdata?.OutTime ||
      //   misdata?.OutTime == "00"
      // ) {
      //   showSideAlert("Please provide both valid InTime and OutTime", "error");
      //   return;
      // }
      if (!misdata?.shift) {
        showSideAlert("Please provide Shift Time", "error");
        return;
      }
      if (!misdata?.startDate) {
        showSideAlert("Select From Date ", "error");
        return;
      }
      if (!misdata?.endDate) {
        showSideAlert("Select From Upto Date ", "error");
        return;
      }

      const startMonth = new Date(misdata.startDate).getMonth() + 1;
      const endMonth = new Date(misdata.endDate).getMonth() + 1;
      const selectedMonth = parseInt(misdata.month, 10);

      if (startMonth !== selectedMonth || endMonth !== selectedMonth) {
        showSideAlert(
          "Start date and end date must be within the selected month",
          "error"
        );
        return;
      }

      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/ChangeShiftTime`,
          {
            Empcode: misdata.EMPCODE,
            startDate: misdata.startDate,
            endDate: misdata.endDate,
            shift: misdata.shift,
            Shift_Enterby: user?.name,
             loc_code: user?.branch,
             create_user:user?.EMPCODE
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
                mod_user: user?.id
            },
          }
        );
        // Checking if success is true (use === instead of = for comparison)
        if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Shift Time Updated.",
          });
        }
        setInputsDisabled(true);
        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
        setIsClicked(true);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the shift time. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };
 const Updateshiftchange1 = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Update Shift`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      if (!misdata?.shift) {
        showSideAlert("Please provide Shift Time", "error");
        return;
      }
      if (!misdata?.AttdenceDate2) {
        showSideAlert("Select One Row To Update Shift", "error");
        return;
      }


      // ✅ Restrict past date selection
      const selectedDate = new Date(misdata.AttdenceDate2);
      const today = new Date();

      // clear time for comparison
      selectedDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        showSideAlert("You cannot select a past date!", "error");
        return;
      }


      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/ChangeShiftTime`,
          {
            Empcode: misdata.EMPCODE,
            startDate: misdata.AttdenceDate2,
            endDate: misdata.AttdenceDate2,
            shift: misdata.shift,
            Shift_Enterby: user?.name,
            loc_code: user?.branch,
            create_user:user?.EMPCODE
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              mod_user: user?.id
            },
          }
        );

        // Checking if success is true (use === instead of = for comparison)
        if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Shift Time Updated.",
          });
        }
        setInputsDisabled(true);
        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
        setIsClicked(true);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the shift time. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };





  const UpdateInOutchange = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Update InTime and OutTime`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      if (!misdata.MP_Reason || !misdata.MP_Remark) {
        showSideAlert(
          "Please select mispunch reason and Misspunch Remark",
          "error"
        );
        return;
      }
      if (
        !misdata?.InTime ||
        misdata?.InTime == "00" ||
        !misdata?.OutTime ||
        misdata?.OutTime == "00"
      ) {
        showSideAlert("Please provide both valid InTime and OutTime", "error");
        return;
      }
      setIsClicked(true);
      try {
        const { UTD, dateoffice } = selectedRow;

        // Combine dateoffice with InTime and OutTime
        const formattedInTime = `${dateoffice.split("T")[0]} ${
          misdata?.InTime
        }:00`;
        const formattedOutTime = `${dateoffice.split("T")[0]} ${
          misdata?.OutTime
        }:00`;

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/UpdateInOutchange`,
          {
            UTD,
            dateoffice,
            InTime: formattedInTime,
            OutTime: formattedOutTime,
            MP_Reason: misdata.MP_Reason,
            MP_Remark: misdata.MP_Remark,
            SPL_REMARK: misdata.SPL_REMARK,
            Mis_Enterby: user?.name,
            Empcode: misdata.EMPCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );

        UplaodImages();
        // Checking if success is true (use === instead of = for comparison)
        if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "MisPunch Updated.",
          });
        }
        setMiscdata({
          ...misdata,
          InTime: null,
          OutTime: null,
          MP_Reason: null,
          MP_Remark: null,
          SPL_REMARK: null,
        });
        setImageSrc1(null);
        setImageSrc(null);
        setInputsDisabled(true);

        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
        setIsClicked(true);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the In/Out time. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };

  const UpdateResetAttendance = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Reset Manual Attendance`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      if (!misdata.EMPCODE) {
        showSideAlert("Please Select Empcode", "error");
        return;
      }
      if (!misdata.AttdenceDate2) {
        showSideAlert("Please Select Attendance Date", "error");
        return;
      }
      const startMonth = new Date(misdata.AttdenceDate2).getMonth() + 1;
      const selectedMonth = parseInt(misdata.month, 10);

      if (startMonth !== selectedMonth) {
        showSideAlert(
          "Attendance date must be within the selected month",
          "error"
        );
        return;
      }

      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/resetManualAttendance`,
          {
            empcode: misdata.EMPCODE,
            dateoffice: misdata.AttdenceDate2,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        // Checking if success is true (use === instead of = for comparison)
        if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Manual Attendance Reset Successfully",
          });
        }
        setInputsDisabled(true);
        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
        setIsClicked(true);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the shift time. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };

  useEffect(() => {
    ShiftMaster();
  }, []);

  const changeMisspunch = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: `Update Mispunch`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      const { dateoffice } = selectedRow;
      // Combine dateoffice with InTime and OutTime
      const formattedInTime = `${dateoffice.split("T")[0]} ${
        misdata?.InTime
      }:00`;
      const formattedOutTime = `${dateoffice.split("T")[0]} ${
        misdata?.OutTime
      }:00`;
      if (!misdata.MP_Reason || !misdata.MP_Remark) {
        showSideAlert(
          "Please select mispunch reason and Misspunch Remark",
          "error"
        );
        return;
      }
      // if (misdata.MP_Remark == 8 && misdata.SPL_REMARK == null) {
      //   showSideAlert("Please Enter Special Remark", "error");
      //   return;
      // }
      if (
        !misdata?.InTime ||
        misdata?.InTime == "00" ||
        !misdata?.OutTime ||
        misdata?.OutTime == "00"
      ) {
        showSideAlert("Please provide both valid InTime and OutTime", "error");
        return;
      }

      if (!misdata.startDate || !misdata.endDate) {
        showSideAlert("Please select From Date and UpTo Date", "error");
        return;
      }

      // if (!imageSrc1 || !imageSrc) {
      //   showSideAlert("Please upload both images", "error");
      //   return;
      // }
      if (misdata.startDate > misdata.endDate) {
        showSideAlert("From Date Cannot Be Greater Then Upto Date", "error");
        return;
      }

      const startDate = new Date(misdata.startDate);
      const endDate = new Date(misdata.endDate);

      const startMonth = startDate.getMonth() + 1;
      const endMonth = endDate.getMonth() + 1;
      const selectedMonth = parseInt(misdata.month, 10);

      const startYear = startDate.getFullYear();
      const endYear = endDate.getFullYear();
      const selectedYear = parseInt(misdata.year, 10); // Convert year to integer

      // Check if both month and year match
      if (
        startMonth !== selectedMonth ||
        endMonth !== selectedMonth ||
        startYear !== selectedYear ||
        endYear !== selectedYear
      ) {
        showSideAlert(
          "Start date and end date must be within the selected month and year",
          "error"
        );
        return;
      }

      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/ChangeMisPunch`,
          {
            Empcode: misdata.EMPCODE,
            startDate: misdata.startDate,
            endDate: misdata.endDate,
            InTime: formattedInTime,
            OutTime: formattedOutTime,
            MP_Reason: misdata.MP_Reason,
            MP_Remark: misdata.MP_Remark,
            SPL_REMARK: misdata.SPL_REMARK,
            Mis_Enterby: user?.name,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        UplaodImages();
        // Checking if success is true (use === instead of = for comparison)
        if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "MisPunch Updated.",
          });
        }
        setMiscdata({
          ...misdata,
          InTime: null,
          OutTime: null,
          MP_Reason: null,
          MP_Remark: null,
          SPL_REMARK: null,
        });
        setImageSrc1(null);
        setImageSrc(null);
        setInputsDisabled(true);

        fetchAttendanceData(misdata.EMPCODE, misdata.month, misdata.year);
        setIsClicked(true);
      } catch (error) {
        console.error("Error:", error);
        showSideAlert(
          "An error occurred while updating the Mispunch. Please try again.",
          "error"
        );
      }
      setIsClicked(false);
    }
  };

  const UplaodImages = async () => {
    if (!punchIn && !punchOut) return;
    const formData = new FormData();
    // Append the images to the FormData object
    formData.append("punchIn", punchIn); // Change 'image1' to your desired key name
    formData.append("punchOut", punchOut); // Change 'image2' to your desired key name
    formData.append("Comp_Code", user?.Comp_Code);
    formData.append("empCode", misdata.EMPCODE);
    formData.append("startDate", misdata.startDate);
    formData.append("endDate", misdata.endDate);
    try {
      // Make the POST request using Axios
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/uploadMisspunch`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Make sure to set the correct content type
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == true) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: result?.data?.Message,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Error while submitting request please try again later",
      });
    }
  };

  useEffect(() => {
    const formatTime = (decimalTime) => {
      const timeParts = decimalTime.toString().split("."); // Split the value by the decimal point

      let hours = timeParts[0]; // The part before the decimal point (hours)
      let minutes = timeParts[1] ? timeParts[1] : "0"; // The part after the decimal point (minutes) or '0' if there's no decimal part

      // If minutes part has only one digit, pad it with a zero
      if (minutes.length === 1) {
        minutes = `${minutes}0`;
      }

      // If hours part has only one digit, pad it with a zero
      if (hours.length === 1) {
        hours = `0${hours}`;
      }

      return `${hours}:${minutes}`;
    };
    if (misdata.MP_Reason) {
      const data = MPList.filter((item) => item.value == misdata.MP_Reason);
      if (data[0].Misc_Num1 == 1) {
        setMiscdata((prevData) => ({
          ...prevData,
          InTime: formatTime(selectedRow?.shiftstarttime),
          OutTime: formatTime(selectedRow?.shiftendtime),
        }));
        setInputsDisabled(true);
      } else {
        const formatTime1 = (date) => {
          return date?.split("T")[1].substring(0, 5);
        };
        setInputsDisabled(false);
        setMiscdata((prevData) => ({
          ...prevData,
          InTime: formatTime1(selectedRow?.in1),
          OutTime: formatTime1(selectedRow?.out1),
        }));
      }
    }
  }, [misdata.MP_Reason]);

  return (
    <main className="grid grid-cols-12 w-full  rounded-md gap-2">
      <div className="col-span-12  xl:col-span-6 shadow w-full">
        <div className="">
         <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-lg font-bold mb-1 sm:mb-0 justify-between flex gap-x-2">
                <FaUsers size={34} title="Payroll" className="" /> Manual
                Attendance
              </h1>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={"save"}
                  onClick={handlesave}
                  className="text-xs"
                >
                  Re Run
                </Button>
                <Button
                  variant="print"
                  onClick={() => {
                    window.history.back();
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 px-4 gap-2">
          {/* <div className="xl:col-span-2 lg:col-span-6 md:col-span-6  col-span-12">
            <Ainput
              title={"Attendance Date"}
              type={"date"}
              name={"AttendanceDate"}
              value={misdata.AttendanceDate}
              handleInputChange={handleMispunchData}
            />
          </div> */}
          <div className="lg:col-span-1 md:col-span-6  col-span-10 w-17">
            <SelectSearch
              selectedValue={misdata.month}
              options={months}
              title={"month"}
              name={"month"}
              handleInputChange={handleMispunchData}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6  col-span-12">
            <SelectSearch
              selectedValue={misdata.year?.toString()}
              options={yearoptions}
              title={"year"}
              name={"year"}
              handleInputChange={handleMispunchData}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6  col-span-12 mt-1 font-bold w-300">
            <Fselect
              name="EMPCODE"
              option={empcode}
              handleInputChange={handleMispunchData}
              title={"EMPCODE"}
              initialValue={misdata.EMPCODE}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6  col-span-12 mt-6 ">
            <Button
              variant={"save"}
              onClick={CheckData}
              className="text-xs w-full flex items-center justify-center gap-2"
            >
              <FaSearch className="text-sm" />
            </Button>
          </div>
          <div className="lg:col-span-4 md:col-span-6  col-span-12 mt-4  font-bold">
            <Ainput
              title={""}
              type={"text"}
              name={"Name"}
              readOnly="true"
              value={misdata.Name}
              handleInputChange={handleMispunchData}
            />
          </div>
        </div>
        <div className="rounded-lg px-4 mt-1 dark:bg-primary dark:bg-opacity-10 ">
          <div className="px-2 shadow overflow-x-scroll">
            <table className="w-full border-separate border-spacing-y-1">
              <thead className="bg-white dark:bg-dark h-7 rounded text-[10px] lg:text-base whitespace-nowrap text-ellipsis">
                <tr className="">
                  <th className="text-left w-10 lg:w-52 pl-2">Leave Summary</th>
                  <th className="text-center">Opening</th>
                  <th className="text-center">Generated</th>
                  <th className="text-center">Availed</th>
                  <th className="text-center">Closing</th>
                </tr>
              </thead>
              <tbody>
                {leavedata.map((row, index) => (
                  <tr key={index} className="text-[10px] lg:text-base">
                    <td className="text-left">{row.Leave_TypeName}</td>
                    <td className="text-center">
                      <input
                        type="text"
                        disabled
                        value={row.Op_Bal}
                        onChange={(e) =>
                          handleInputAllChange(index, "Op_Bal", e.target.value)
                        }
                        className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </td>
                    <td className="text-center">
                      <input
                        type="text"
                        disabled
                        value={row.Gen_Lev}
                        onChange={(e) =>
                          handleInputAllChange(index, "Gen_Lev", e.target.value)
                        }
                        className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </td>
                    <td className="text-center">
                      <input
                        type="text"
                        disabled
                        value={row.Avail_Lev}
                        onChange={(e) =>
                          handleInputAllChange(
                            index,
                            "Avail_Lev",
                            e.target.value
                          )
                        }
                        className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </td>
                    <td className="text-center">
                      <input
                        type="text"
                        disabled
                        value={row.Cl_Bal}
                        onChange={(e) =>
                          handleInputAllChange(index, "Cl_Bal", e.target.value)
                        }
                        className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="rounded-lg px-4  dark:bg-primary dark:bg-opacity-10  ">
          <div className="px-2 shadow grid grid-cols-12 w-full gap-2 pb-1 mt-1">
            <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-7 flex items-center rounded px-3 font-medium">
              Mispunch Entry
            </div>
            <div className="lg:col-span-3 md:col-span-6  col-span-12">
              <Ainput
                title={"Attdence Date"}
                type={"date"}
                name={"AttdenceDate2"}
                value={misdata.AttdenceDate2}
                handleInputChange={handleMispunchData}
                disabled
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6  col-span-12 ">
              <Ainput
                title="In Time"
                type="time"
                handleInputChange={handleMispunchData}
                name="InTime"
                value={misdata.InTime}
                disabled={
                  MPList.filter((item) => item.value == misdata.MP_Reason)[0]
                    ?.Misc_Num1 === 1 || inputsDisabled
                }
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6  col-span-12 ">
              <Ainput
                title="Out Time"
                type="time"
                handleInputChange={handleMispunchData}
                name="OutTime"
                value={misdata.OutTime}
                disabled={
                  MPList.filter((item) => item.value == misdata.MP_Reason)[0]
                    ?.Misc_Num1 === 1 || inputsDisabled
                }
              />
            </div>
            <div className="lg:col-span-3 md:col-span-3  col-span-12 ">
              <Button
                variant={"save"}
                className="w-full mt-6 text-xs"
                onClick={UpdateInOutchange}
              >
                Update
              </Button>
            </div>

            <div className="lg:col-span-6 md:col-span-6  col-span-12 ">
              <SelectSearch
                title="mispunch reason"
                options={MPList}
                name="MP_Reason"
                selectedValue={misdata.MP_Reason}
                handleInputChange={handleMispunchData}
                ref={selectSearchRef}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-6  col-span-12 ">
              <SelectSearch
                title="Misspunch Remark"
                options={MPRemarksList}
                name="MP_Remark"
                selectedValue={misdata.MP_Remark}
                handleInputChange={handleMispunchData}
              />
            </div>
            <div className="lg:col-span-12 md:col-span-12  col-span-12">
              <Ainput
                title={"Special Remark"}
                type={"text"}
                name={"SPL_REMARK"}
                value={misdata.SPL_REMARK}
                handleInputChange={handleMispunchData}
              />
            </div>
          </div>
        </div>
        {/* <div className=" overflow-y-scroll h-[470px] py-3"> */}
        <div className="rounded-lg px-4  dark:bg-primary dark:bg-opacity-10  ">
          <div className="px-2 shadow grid grid-cols-12 w-full gap-2 pb-1">
            <div className="lg:col-span-9 md:col-span-9  col-span-12 ">
              <SelectSearch
                title={"shift Change"}
                selectedValue={misdata.shift}
                options={shiftoption}
                name={"shift"}
                handleInputChange={handleMispunchData}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-3  col-span-12 ">
              <Button
                variant={"update"}
                className="w-full mt-6 text-xs"
                onClick={Updateshiftchange1}
              >
                Update Shift Change
              </Button>
            </div>
          </div>
        </div>

        <div className="mb-2 mt-3 ">
          <button
            onClick={toggleSection}
            className="bg-primary text-white px-4 py-1 rounded mb-2 mr-4 ml-5"
          >
            {isOpen
              ? "− Hide Multiple Entry Window"
              : "+ Show Multiple Entry Window"}
          </button>

          {isOpen && (
            <div className="rounded-lg px-8  dark:bg-primary dark:bg-opacity-10">
              <div className="px-2 shadow grid grid-cols-12 w-full gap-2 pb-1 mt-1">
                <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-7 flex items-center rounded px-3 font-medium">
                  Multiple Entry Window
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    title={"From"}
                    type={"date"}
                    name={"startDate"}
                    value={misdata.startDate}
                    handleInputChange={handleMispunchData}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    className="w-full mt-6 text-xs"
                    onClick={changeMisspunch}
                  >
                    Update Multiple Mispunch
                  </Button>
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    title={"Weekdays"}
                    handleInputChange={handleMispunchData}
                    options={weekdaysoptions}
                    selectedValue={misdata.weekdays}
                    name={"weekdays"}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    className="w-full mt-6 text-xs"
                    onClick={changeweeklyoff}
                  >
                    Change Weekly Off
                  </Button>
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    title={"UpTo"}
                    type={"date"}
                    name={"endDate"}
                    value={misdata.endDate}
                    handleInputChange={handleMispunchData}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    onClick={Updateshiftchange}
                    className="w-full mt-6 text-xs"
                  >
                    Update Multiple Shift
                  </Button>
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    title={"Attdence Date"}
                    type={"date"}
                    name={"AttdenceDate2"}
                    value={misdata.AttdenceDate2}
                    handleInputChange={handleMispunchData}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    className="w-full mt-6 text-xs"
                    onClick={UpdateResetAttendance}
                  >
                    Reset Manual Attendance
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="rounded-lg px-2  dark:bg-primary dark:bg-opacity-10  "></div>
        <div className="grid grid-cols-12 px-4 gap-2 mt-1">
          {/* First Image */}
          <div className="col-span-12 md:col-span-6 shadow dark:bg-primary dark:bg-opacity-10 rounded ">
            {imageSrc1 && <FileViewer fileLink={imageSrc1} />}
            <label className="flex h-60 items-center justify-center border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
              {!imageSrc1 ? (
                <span className="text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 text-gray-800 dark:text-white"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="ml-[-30px]">In Time Slip</span>
                </span>
              ) : (
                <img
                  src={imageSrc1}
                  alt="Uploaded"
                  className="w-full h-full object-fill rounded-lg "
                />
              )}
              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange1}
              />
            </label>
          </div>

          {/* Second Image */}
          <div className="col-span-12 md:col-span-6 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
            {imageSrc && <FileViewer fileLink={imageSrc} />}
            <label className="flex h-60 items-center justify-center border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
              {!imageSrc ? (
                <span className="text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 text-gray-800 dark:text-white"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="ml-[-30px]">Out Time slip</span>
                </span>
              ) : (
                <img
                  src={imageSrc}
                  alt="Uploaded"
                  className="w-full h-full object-fill rounded-lg "
                />
              )}
              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>
        {/* </div> */}
      </div>
      <div className="col-span-12 xl:col-span-6 w-full ">
        <div>
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-0.5 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1.5">
              <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-lg font-bold sm:mb-0">
                EMPLOYEE shift table
              </h1>
              <input
                className="border-0 bg-off px-1.5 dark:text-white py-1.5 dark:bg-input w-1/4 rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
                type="text"
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search..."
              />
            </div>
          </div>

          <div className=" dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
            <div className="col-span-12 rounded">
              <DataTable
                columns={columns}
                data={tabledata}
                onRowDoubleClick={handleTableClick}
                selectedRow={selectedRow}
                globalFilter={globalFilter}
                setGlobalFilter={setGlobalFilter}
              />
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
}
