"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useEffect, useState } from "react";

import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";

import MediumTitle from "@/components/atoms/MediumTitle";
import DataTable from "@/components/Templates/reactTable";

import { useToast } from "@/components/ui/use-toast";

import Ainput from "@/components/atoms/Input";
import { FaClipboardCheck } from "react-icons/fa";

function ModelForm() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [state, setState] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [formData, setFormData] = useState([]);

  const [tabledata, setTabledata] = useState([]);
  const [tableCount, setTableCount] = useState(0);

  const [Br_Segment, setBr_Segment] = useState([]);
  const intialpopup = {
    Id: user?.id,
    LOC_CODE: user?.branch,
    DMS_CODE: user?.emp_dms_code,
    EMP_CODE: user?.EMPCODE,
  };
  const [popupdata, setPopupdata] = useState(intialpopup);
  const columns = [
    { Header: "Model Code", accessor: "Modl_Code" },
    { Header: "Model Name", accessor: "Modl_Name" },
    { Header: "Model Grp", accessor: "Modl_Grp_Name" },
    { Header: "VIN", accessor: "VIN" },
    { Header: "Chassis No", accessor: "Chas_No" },
    { Header: "Chas Id", accessor: "chas_id" },
    { Header: "Engine No", accessor: "Eng_No" },
    { Header: "Registration No", accessor: "Reg_No" },
    { Header: "Colour", accessor: "Clr_No" },
    { Header: "Audit Location", accessor: "Location" },
     { Header: "Physical Location", accessor: "Phy_Location" },
    { Header: "Audit By", accessor: "EmployeeName" },
    { Header: "Audit Date", accessor: "AuditTime" },
    { Header: "Audit Remark", accessor: "Remark" },
    { Header: "Type", accessor: "TypeName" },

   
   
   

  ];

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
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? "0" + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? "0" + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();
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
   const [Branchoption, setBranchOption] = useState([]);
  const [other, setOther] = useState({
    Model_Group: null,
    Valid_From: null,
    Valid_Upto: null,
    Created_by: user?.name,
    firstDayOfCurrentMonth: firstDayOfCurrentMonth,
    LastDayOfCurrentMonth: getCurrentDate(),
    DRIVE: "ALL",
     location: "", 
  });


 

useEffect(() => {
  console.log("User branch:", user?.branch);
  console.log("Other now:", other);
}, [user, other]);

  useEffect(() => {
  const fetchBranchOptions = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/getBranches1`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            branch: user?.branch,
          },
        }
      );
      setBranchOption(result.data.branch);
        setFormData((prev) => ({
      ...prev,
      nextTrfNo: result.data?.nextTrfNo || "",
    }));
      console.log(result.data.branch,"branch")
       console.log(result.data.nextTrfNo,"nextTrfNo")
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  fetchBranchOptions();
}, []);

  useEffect(() => {
    findMaster();
   
  }, []);

  const findMaster = async () => {
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/modelGroups`,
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
      setState(response.data.Model);
      setBr_Segment(response.data.Br_Segment);

      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const data = async () => {
   
    
 if (!other.location) {
    toast({
      title: "Location Required",
      description: "Please select a location before showing data.",
      variant: "destructive",
    });
    return; // Stop function execution here
  }

   setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/getVehicleAuditData`,
        {
          Login_location: user?.branch, 
          username: user?.name,
          empcode: user?.EMPCODE,
          compcode: user?.Comp_Code,
          dateFrom: other.firstDayOfCurrentMonth,
          dateTo: other.LastDayOfCurrentMonth,
          ModelGroup: other.State,
           location: other.location,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (result.data.Status) {
        setFormData(result.data.data); 
        setTabledata(result.data.data); 
          toast({
          title: "Data Fetch Successfully",
          description: "Data found for the selected criteria.",
          variant: "default",
        });
        console.log(result.data.data, "data1");
        setTableCount(result.data.data.length);
      } else {
        setFormData([]);
        setTabledata([]);
        toast({
          title: "No Data Found",
          description: "No audit data found for the selected criteria.",
          variant: "destructive",
        });
      }

      setIsClicked(false);
    } catch (err) {
      console.error(err);
      toast({
        title: "Error",
        description: "Failed to fetch vehicle audit data.",
        variant: "destructive",
      });
      setIsClicked(false);
    }
  };

  const handleInputChange1 = (name, value) => {
    setOther((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 
  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      <div className="col-span-12 w-full bg-off dark:bg-primary dark:bg-opacity-10 shadow-lg">
        <div className="rounded-t bg-white dark:bg-dark px-2 py-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaClipboardCheck size={32} className="mt-1" title="Presale" />
              <MediumTitle text="Audit Report" />
            </div>

            <Button
              className="mr-1 "
              variant={"print"}
              onClick={() => {
                history.back();
              }}
            >
              Back
            </Button>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-12 gap-2 w-full px-4 ">
          <div className="col-span-12 lg:col-span-3 flex gap-x-2 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="firstDayOfCurrentMonth"
              value={other.firstDayOfCurrentMonth}
              handleInputChange={handleInputChange1}
            />
            <Ainput
              title="DATE TO"
              type="date"
              name="LastDayOfCurrentMonth"
              value={other.LastDayOfCurrentMonth}
              handleInputChange={handleInputChange1}
            />
          </div>
          {/* <div className="col-span-12 lg:col-span-3 flex gap-x-4 mt-1">
                        <FselectMulti
                            initialValue={other.Br_Segment?.toString()}
                            name={"Br_Segment"}
                            option={Br_Segment}
                            handleInputChange={handleInputChange1}
                            title="Channel"
                            errorMsg={!Br_Segment.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div> */}
          
              <div className="col-span-12 lg:col-span-2 flex gap-x-4">
             <SelectSearch
                options={Branchoption}
                title="Location"
                name="location"
               value={other.location}
                handleInputChange={handleInputChange1}
              />
          </div>
          <div className="col-span-12 lg:col-span-2 flex gap-x-4">
            <SelectSearch
              title={"Model Group"}
              name={"State"}
              selectedValue={other.State}
              options={state}
              handleInputChange={handleInputChange1}
            />
          </div>

          <div className="col-span-12  xl:col-span-1 md:col-span-6 md:gap-2 ">
            <Button variant={"outline"} className="mt-6" onClick={data}>
              Show
            </Button>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
          Total Rows :- {tableCount}
        </div>
        <div className="col-span-12 -mt-10 ">
          <DataTable
            columns={columns}
            data={tabledata}
            filterPosition="FilterData"
            numericFilterColumns={[]}
            onRowCountChange={setTableCount}
          />
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
}

export default ModelForm;
