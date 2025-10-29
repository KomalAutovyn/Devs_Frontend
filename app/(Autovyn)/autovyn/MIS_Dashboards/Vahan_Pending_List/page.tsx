"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import ChartCard from "./chartcard";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import Ainput from "@/components/atoms/Input";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DataTable from "@/components/Templates/reactTable";
import { useDateRange } from "@/app/hooks/use-date-range";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";

const columns1 = [
  { Header: "Dealer Branch", accessor: "Loc_Code" },
  { Header: "Total Sales", accessor: "Total", align: "right" },
  { Header: "vahan done", accessor: "RtoDone", align: "right" },
  { Header: "vahan pending", accessor: "Pending", align: "right" },
  { Header: "INHOUSE(Y/N)", accessor: "INHOUSE(Y/N)", align: "right" },
  { Header: "SAME STATE (Y/N)", accessor: "SAME STATE (Y/N)", align: "right" },
  { Header: "PERMANENT TAX PAID (Y/N)", accessor: "PERMANENT TAX PAID (Y/N)", align: "right" },
  { Header: "NUMBER GENERATED(Y/N)", accessor: "NUMBER GENERATED(Y/N)", align: "right" },
  { Header: "DOCUMENTS UPLOADED ON VAHAAN(Y/N)", accessor: "DOCUMENTS UPLOADED ON VAHAAN(Y/N)", align: "right" },
  { Header: "FILE SUBMITTED IN RTO (Y/N)", accessor: "FILE SUBMITTED IN RTO (Y/N)", align: "right" },
  { Header: "RTO APPROVAL DONE (Y/N)", accessor: "RTO APPROVAL DONE (Y/N)", align: "right" },
  { Header: "UPDATED IN DMS (Y/N)", accessor: "UPDATED IN DMS (Y/N)", align: "right" },
];
const columns2 = [
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Invoice Number", accessor: "DMS_Inv" },
  {
    Header: "INVoice Date", accessor: "INV_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  {
    Header: "Delivery Date", accessor: "Delv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Chassis No.", accessor: "Chas_Id" },
  { Header: "Engine No.", accessor: "Engn_No" },

];

const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  // const currentDate = new Date();
  const [data1, setdata1] = useState([]);
  const [data2, setdata2] = useState([]);


  const [Br_Location, setBr_Location] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Location, setLocation] = useState([]);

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
  const [dateRange, setDateRange] = useDateRange()
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    // monthFrom: 4,
    // monthTo: 3,
    DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
    DATE_TO: dateRange.to || currentDate,
    // year: currentDate.getFullYear(),
  });

  useEffect(() => {
    PreData();
  }, []);


  // Function to generate the array of financial years
  // const generateFinancialYearsArray = () => {
  //   const currentYear = getCurrentFinancialYear();
  //   const financialYears = [];

  //   for (let i = 0; i < 5; i++) {
  //     const startYear = currentYear - i;
  //     const endYear = startYear + 1;
  //     financialYears.push({
  //       value: `${startYear}`,
  //       label: `${startYear}-${endYear}`,
  //     });
  //   }

  //   return financialYears;
  // };

  // Generate the array of financial years
  // const yearoptions = generateFinancialYearsArray();

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const handleInputChange1 = (modelIndex, field, value) => {
    setdata2(prevData => {
      const updatedData = [...prevData];
      updatedData[modelIndex][field] = value;
      return updatedData;
    });
  };

  const handleDashboard = async () => {
    setdata1([]);
    setIsClicked(true);
    const Br_Segment = dashbord.Br_Segment.map((item) => item.value)
    const Br_Location = dashbord.Br_Location.map((item) => item.value)
    const Location = dashbord.Location.map((item) => item.value)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/newcarrtorepoort`,
        {
          branch: Location.length > 0 ? Location : user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          Br_Segment: Br_Segment,
          Br_Location: Br_Location,
          discount: dashbord.discount
          // monthFrom: dashbord.monthFrom,
          // monthTo: dashbord.monthTo,
          // year: dashbord.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setdata1(response?.data?.data1);
      // setdata2(response?.data?.data2);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  const PreData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/Predata`,
        {
          branch: user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          // monthFrom: dashbord.monthFrom,
          // monthTo: dashbord.monthTo,
          // year: dashbord.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBr_Location(response.data.Br_Location)
      setBr_Segment(response.data.Br_Segment)
      setLocation(response.data.Locations)
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };
  const onRowDoubleClick = async (row) => {
    setdata2([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/newcarrtototalrepoort`,
        {
          row: row,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // setdata1(response?.data?.data1);
      setdata2(response?.data?.data2);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const updatedata = async () => {
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/updatevahandetails`,
        {
          data2: data2,
          user: user?.name
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setdata2([])
      setIsClicked(false)
      Swal.fire({
        icon: "success",
        title: `Updated Successfully`,
        text: " ...",
      });
    } catch (err) {
      console.log(err)
      setIsClicked(false)
    }
  };
  const savedata = async () => {
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/savevahandetails`,
        {
          data2: data2,
          user: user?.name
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setIsClicked(false)
      setdata2([])
      Swal.fire({
        icon: "success",
        title: `Saved Successfully`,
        text: " ...",
      });
    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start py-1">
              <MediumTitle text={"Vahan Pending List"} />
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-1">
        <div className="">
          <label className="flex  text-xs font-bold mt-1 mb-1" >
            DATE FROM
          </label>
          <DatePicker
            selected={dashbord.DATE_FROM}
            onChange={(date) => handleInputchange('DATE_FROM', date)}
            dateFormat="dd/MM/yyyy"
            className="flex h-7 w-full  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          />
        </div>
      </div>
      <div className="">
        <label className="flex  text-xs font-bold mt-1 mb-1" >
          DATE TO
        </label>
        <DatePicker
          selected={dashbord.DATE_TO}
          onChange={(date) => handleInputchange('DATE_TO', date)}
          dateFormat="dd/MM/yyyy"
          className="flex h-7 w-full  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Br_Segment?.toString()}
          name={"Br_Segment"}
          option={Br_Segment}
          handleInputChange={handleInputchange}
          title="Segment"
          errorMsg={!Br_Segment.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
        />

      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Br_Location?.toString()}
          name={"Br_Location"}
          option={Br_Location}
          handleInputChange={handleInputchange}
          title="Cluster"
          errorMsg={!Br_Location.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Location?.toString()}
          name={"Location"}
          option={Location}
          handleInputChange={handleInputchange}
          title="Branch"
          errorMsg={!Location.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-5  rounded relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${isClicked ? "animate-spin" : ""
              }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 shadow">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark  flex justify-center uppercase py-1  rounded relative bg-sky-500">
          vahan Summary (Branch Wise)
        </div>
        <div className="w-full">
          <DataTable
            columns={columns1}
            data={data1}
            onRowDoubleClick={onRowDoubleClick}
          />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-12 shadow">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark  flex justify-between uppercase py-2  rounded relative bg-sky-500">
          <div className="">&nbsp;</div>
          Pending Vahan List
          <div className="space-x-4 px-2">
            {data2[0]?.UTD && (
              <Button variant={"update"} className='' size={"sm"} onClick={() => updatedata()} >
                Update
              </Button>
            )}
            {!data2[0]?.UTD && (
              <Button variant={"save"} className='' size={"sm"} onClick={() => savedata()} >
                Save
              </Button>
            )}
          </div>
        </div>
        <div className="w-full">

          <div className="p-2 bg-gray-100 border border-gray-300 rounded-b overflow-scroll h-76">
            <table className="w-full text-sm border-collapse">
              <thead className="sticky top-0 z-1 ">
                <tr className="bg-white dark:bg-input whitespace-nowrap text-ellipsis">
                  <th className="border px-2 py-2 text-left font-semibold">INVOICE NUMBER</th>
                  <th className="border px-2 py-2 text-left font-semibold">INVOICE DATE</th>
                  <th className="border px-2 py-2 text-left font-semibold">MI DATE</th>
                  <th className="border px-2 py-2 text-left font-semibold">MODEL</th>
                  <th className="border px-2 py-2 text-left font-semibold">CUSTOMER ID</th>
                  <th className="border px-2 py-2 text-left font-semibold">CUSTOMER NAME</th>
                  <th className="border px-2 py-2 text-left font-semibold">VIN NUMBER</th>
                  <th className="border px-2 py-2 text-left font-semibold">REG NUMBER </th>
                  <th className="border px-2 py-2 text-left font-semibold">VAHAN REG NUMBER</th>
                  <th className="border px-2 py-2 text-left font-semibold">INHOUSE(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">SAME STATE(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">PERMANENT TAX PAID(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">NUMBER GENERATED(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">DOCUMENTS UPLOADED ON VAHAAN(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">FILE SUBMITTED IN RTO(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">RTO APPROVAL DONE(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">UPDATED IN DMS(Y/N)</th>
                  <th className="border px-2 py-2 text-left font-semibold">REMARKS</th>
                </tr>
              </thead>
              <tbody className="">
                {data2?.map((model, idx) => (
                  <tr key={idx} className="border-b whitespace-nowrap text-ellipsis">
                    <td className="border px-2 py-1">
                      {model.INVOICE_NUMBER}
                    </td>
                    <td className="border px-2 py-1">
                      {formatDate(model?.INVOICE_Date)}
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        className="flex h-7 w-full  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        type="date"
                        value={model.Mi_Date}
                        onChange={(e) =>
                          handleInputChange1(idx, 'Mi_Date', e.target.value)
                        }
                      />
                    </td>
                    <td className="border px-2 py-1">
                      {model.Model
                      }
                    </td>
                    <td className="border px-2 py-1">
                      {model.Cust_Id
                      }
                    </td>
                    <td className="border px-2 py-1">
                      {model.Ledg_Name
                      }
                    </td>
                    <td className="border px-2 py-1">
                      {model.VIN
                      }
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        className="flex h-7 w-full  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        type="text"
                        value={model.REG_NUMBER}
                        onChange={(e) =>
                          handleInputChange1(idx, 'REG_NUMBER', e.target.value)
                        }

                      />
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        className="flex h-7 w-full  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        type="text"
                        value={model.VAHAN_REG_NUMBER}
                        onChange={(e) =>
                          handleInputChange1(idx, 'VAHAN_REG_NUMBER', e.target.value)
                        }

                      />
                    </td>
                    <td className="border px-2 py-1 w-40">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.INHOUSE}
                        onChange={(e) => handleInputChange1(idx, 'INHOUSE', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>

                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.SAME_STATE}
                        onChange={(e) => handleInputChange1(idx, 'SAME_STATE', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.PERMANENT_TAX_PAID}
                        onChange={(e) => handleInputChange1(idx, 'PERMANENT_TAX_PAID', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.NUMBER_GENERATED}
                        onChange={(e) => handleInputChange1(idx, 'NUMBER_GENERATED', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.DOCUMENTS_UPLOADED}
                        onChange={(e) => handleInputChange1(idx, 'DOCUMENTS_UPLOADED', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.FILE_SUBMITTED}
                        onChange={(e) => handleInputChange1(idx, 'FILE_SUBMITTED', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.RTO_APPROVAL_DONE}
                        onChange={(e) => handleInputChange1(idx, 'RTO_APPROVAL_DONE', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <select
                        className="flex h-7 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        value={model.UPDATED_IN_DMS}
                        onChange={(e) => handleInputChange1(idx, 'UPDATED_IN_DMS', e.target.value)}
                      >
                        <option value="">Select...</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </td>
                    <td className="border px-2 py-1">
                      <input
                        className="flex h-7 w-64  rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        type="text"
                        value={model.REMARKS}
                        onChange={(e) =>
                          handleInputChange1(idx, 'REMARKS', e.target.value)
                        }

                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Page;
