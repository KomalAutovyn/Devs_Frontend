"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "./_BookingTable";
import DataTable1 from "./OfferTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import ATextArea from "@/components/atoms/textArea";
import {
  LuRefreshCcwDot,
} from "react-icons/lu";
import { FaClipboardCheck } from "react-icons/fa";
const Bookingdetails = () => {
  const { toast } = useToast();
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const Router = useRouter();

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
  const [formData, setFormData] = useState({
    UTD: "",
    GD_FDI_ID: "",
    Booking_ID: "",
    Alottment_Rem: "",
    DeAlot_Res: "",
    CHAS_ID: "",
    Created_by: user?.name,
    Id: user?.id,
    LOC_CODE: user?.branch,
    DMS_CODE: user?.emp_dms_code,
    EMP_CODE: user?.EMPCODE,
  });
  const [GotDeAlotData, setGotDeAlotData] = useState(false);

  const columns1 = [
    { Header: "Sr No", accessor: "UTD" },
    { Header: "Booking Id", accessor: "Trans_ID" },
    {
      Header: "Booking Date",
      accessor: "Trans_Date",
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
    ,
    { Header: "Model Variant", accessor: "Modl_Name" },
    { Header: "Model Color", accessor: "Color" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Branch", accessor: "Godw_Name" },
    {
      Header: `${!GotDeAlotData ? "Alloted Chassis" : "De-Alloted Chassis"}`,
      accessor: "AllotedChassis",
    },
    {
      Header: `${!GotDeAlotData ? "Allotment Date" : "De-Allotment Date"}`,
      accessor: "AllotedDate",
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
      Header: `${!GotDeAlotData ? "Allotment Remark" : "De-Allotment Remark"}`,
      accessor: "Remark",
    },
    {
      Header: `Status`,
      accessor: "ExTy",
      Cell: ({ value }) => {
        if (value === 5) return "De-Allocated";
        if (value === 1) return "Allocated";
        else return "Un-Allocated";
      },
    },
  ];
  const columns2 = [
    { Header: "SRNO", accessor: "Chas_Id" },
    { Header: "Chassis No", accessor: "Chas_No" },
    { Header: "Engine No", accessor: "Eng_No" },
    { Header: "VIN No", accessor: "VIN" },
    { Header: "Ageing", accessor: "AgeingInDays" },
    {
      Header: "Purchase Date",
      accessor: "PInv_Date",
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
    ,
    { Header: "Model Variant", accessor: "ModelName" },
    { Header: "Model Color", accessor: "Clr_No" },
    { Header: "Branch Name", accessor: "BranchName" },
  ];

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
  });
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [isDialogOpen3, setIsDialogOpen3] = useState(false);
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [FetchDirectly, setFetchDirectly] = useState(true);
  const [tabledata, setTabledata] = useState([]);
  const [TabledataBackup, setTabledataBackup] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [AllotedFlag, setAllotedFlag] = useState(null);
  const [MainChassisData, setMainChassisData] = useState([]);
  const [ChassisData, setChassisData] = useState([]);
  const [isClicked1, setIsClicked1] = useState(false);
  const [MustOpen, setMustOpen] = useState(false);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    data1();
    ChassisView();
  }, [showtable]);

  const data = async () => {
    const a = await DeAllotedView(2);
    if (TabledataBackup.length > 0) {
      setTabledata([...TabledataBackup, ...a]);
      setGotDeAlotData(false);
    }
  };
  const data1 = async () => {
    setIsClicked(true);
    setGotDeAlotData(false)
    if (user?.emp_dms_code == "0") {
      toast({
        title: "No MSPIN Found",
        variant: "destructive",
      });
      setIsClicked(false);
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/viewgdapproaldata`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      if (result?.data?.length == 0) {
        toast({
          title: "No Data Found",
          variant: "destructive",
        });
        setTabledata([]);
      } else {
        toast({
          title: "Fetch Successfull",
          variant: "default",
        });
        setTabledata(result.data);
        setTabledataBackup(result.data);
      }
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  // useEffect(() => {
  //   if (!isDialogOpen2) {
  //     Reset();
  //     setsellectedrowdata([])
  //   } 
  // }, [isDialogOpen2])
  const Assigner = async () => {
    if(!selectedrowdata[0]){
      toast({
        title: "No Chassis Selected",
        variant: "destructive",
      });
      return
    }
    setFormData((prevData) => ({
      ...prevData,
      CHAS_ID: selectedrowdata[0]?.id,
    }));
    setIsDialogOpen1(false);
    setIsDialogOpen2(true);
  };
  const DeAssigner = async () => {
    setIsDialogOpen1(false);
    setIsDialogOpen3(true);
  };

  const handleSubmit = async () => {
    setIsDialogOpen2(false);
    setIsClicked(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/AllotChassis`,
        {
          formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      await data1();
      Reset();
      setIsClicked(false);
      toast({
        title: "Alloted Successfully",
        variant: "default",
      });
    } catch (err) {
      setIsClicked(false);
      toast({
        title: err.response.data.message,
        variant: "destructive",
      });
    }
  };
  const handleDeAllocation = async () => {
    setIsDialogOpen3(false);
    setIsClicked(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/DeAllotChassis`,
        {
          DeAlot_Res: formData.DeAlot_Res,
          UTD: MainChassisData[0].UTD,
          DMS_CODE: user?.emp_dms_code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "De-Alloted Successfully",
        variant: "default",
      });
      Reset();
      setIsClicked(false);
      await data1();
    } catch (err) {
      setIsClicked(false);
    }
  };
  const onRowDoubleClick = async (row) => {
    setMainChassisData([]);
    setAllotedFlag(null);
    const { Color, Modl_Name } = row;
    setFormData((prevData) => ({
      ...prevData,
      GD_FDI_ID: row.UTD,
      Booking_ID: row.Trans_ID,
    }));
    const filteredChassisData = ChassisData.filter(
      (data) =>
        data?.ModelName?.toUpperCase() === Modl_Name.toUpperCase() &&
        data?.Clr_No?.toUpperCase() === Color.toUpperCase()
    );
    if (row.ExTy === 5) {
      setAllotedFlag(null);
      setMainChassisData(filteredChassisData);
    } else if (row.AllotedChassis !== null) {
      AllotedChassisView(row.AllotedChassis);
      setAllotedFlag(1);
    } else if (filteredChassisData.length > 0) {
      setAllotedFlag(null);
      setMainChassisData(filteredChassisData);
    }
    setIsDialogOpen1(true);
  };

  const AllotedChassisView = async (ChassisNo) => {
    try {
      const a = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/AllotedChassisView`,
        {
          CHAS_NO: ChassisNo,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setMainChassisData(a.data.Chassis);
    } catch (err) {
      console.log(err);
    }
    setIsClicked(false);
  };
  const ChassisView = async () => {
    setIsClicked(true);
    try {
      const a = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChassisView`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setChassisData(a.data.Chassis);

      await data();
    } catch (err) {
      console.log(err);
    }
    setIsClicked(false);
  };
  const AllotedBookings = async () => {
    const filteredtabledata = TabledataBackup.filter(
      (data) => data?.AllotedChassis !== null
    );
    setTabledata(filteredtabledata);
    setGotDeAlotData(false);
  };
  const UnAllotedBookings = async () => {
    const filteredtabledata = TabledataBackup.filter(
      (data) => data?.AllotedChassis === null
    );
    setTabledata(filteredtabledata);
    setGotDeAlotData(false);
  };
  const DeAllotedBookings = async () => {
    DeAllotedView(1);
  };
  const DeAllotedView = async (Flag: number) => {
    if (user?.emp_dms_code == "0") {
      toast({
        title: "No MSPIN Found",
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/DeAllotedChassisView`,
        {
          LOC_CODE: user?.branch,
          DMS_CODE: user?.emp_dms_code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (Flag === 1) {
        if (result?.data?.length == 0) {
          setTabledata([]);
        } else {
          setGotDeAlotData(true);
          setTabledata(result.data.Chassis);
        }
      } else if (Flag === 2) {
        return result.data.Chassis;
      }
    } catch (err) {
      console.log(err);
    }
  };
  const Reset = async () => {
    setFormData(() => ({
      UTD: "",
      GD_FDI_ID: "",
      Booking_ID: "",
      Alottment_Rem: "",
      DeAlot_Res: "",
      CHAS_ID: "",
      Created_by: user?.name,
      Id: user?.id,
      LOC_CODE: user?.branch,
      DMS_CODE: user?.emp_dms_code,
      EMP_CODE: user?.EMPCODE,
    }));

  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty ">
                <FaClipboardCheck size={30} className="" title="Presale" />
                BOOKING DETAILS FOR ALLOTMENT
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="flex justify-between items-center w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-4 p-4"
          id="pdfContent"
        >
          <div className="flex flex-col md:col-span-2 w-1/5">
            <Ainput
              title="Date From"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="flex flex-col md:col-span-2 w-1/5">
            <Ainput
              title="Date To"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="flex items-center w-1/5">
            <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
              <LuRefreshCcwDot
                className={`h-5 w-full mt-2 ${
                  isClicked1 ? "animate-spin" : ""
                }`}
                onClick={data1}
              />
            </div>
          </div>

          <div className="w-1/5">
            <Button className="w-full mt-6" variant="print" onClick={data}>
              Show All
            </Button>
          </div>

          <div className="w-1/5">
            <Button
              className="w-full mt-6"
              variant="save"
              onClick={AllotedBookings}
            >
              Alloted
            </Button>
          </div>

          <div className="w-1/5">
            <Button
              className="w-full mt-6"
              variant="outline"
              onClick={UnAllotedBookings}
            >
              Un-Alloted
            </Button>
          </div>

          <div className="w-1/5">
            <Button
              className="w-full mt-6"
              variant="update"
              onClick={DeAllotedBookings}
            >
              De-Alloted
            </Button>
          </div>
        </div>

        <div className="md:col-span-12 mt-1">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={onRowDoubleClick}
            GotDeAlotData={GotDeAlotData}
          />
        </div>
      </div>
      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent className="w-10/12 items-start mt-10">
          <DialogHeader>
            <DialogTitle className="capitalize">Select Chassis</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <DataTable1
                status={1}
                columns={columns2}
                data={MainChassisData}
                selectValue="Chas_Id"
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
                check={check}
                setsellectedrowdata={setsellectedrowdata}
                height="380px"
                texta="Allot Chassis"
                handleapprove={Assigner}
                handlereject={DeAssigner}
                showRejectButton={AllotedFlag ? true : false}
              />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent className="w-10/12 items-start mt-10">
          <DialogHeader>
            <DialogTitle className="capitalize">
              Enter Allotment Remark
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <ATextArea
                title={"Remark for Allotment"}
                name="Alottment_Rem"
                value={formData.Alottment_Rem}
                rows={"4"}
                handleInputChange={handleDateChange}
              />
              <Button variant={"save"} onClick={handleSubmit}>
                SUBMIT
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen3} onOpenChange={setIsDialogOpen3}>
        <DialogContent className="w-10/12 items-start mt-10">
          <DialogHeader>
            <DialogTitle className="capitalize">
              Enter Allotment Remark
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <ATextArea
                title={"Remark for De-Allotment"}
                name="DeAlot_Res"
                value={formData.DeAlot_Res}
                rows={"4"}
                handleInputChange={handleDateChange}
              />
              <Button variant={"save"} onClick={handleDeAllocation}>
                SUBMIT
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
