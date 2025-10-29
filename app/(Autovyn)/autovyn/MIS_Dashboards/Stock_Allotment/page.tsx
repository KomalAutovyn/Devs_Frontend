"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import debounce from "lodash.debounce";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useSearchParams } from "next/navigation";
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
import ChassisDetails from "./ChassisDetails";
import BookingDetails from "./BookingDetails";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
const Bookingdetails = () => {
  const { toast } = useToast();
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const searchchassis = searchParams.get("Chas")
  const [search, setsearch] = useState(searchParams.get("Chas"))
  const [isClicked, setIsClicked] = useState(false);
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
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [ChassisData, setChassisData] = useState([
    {
      Chas_Id: null,
      Chas_No: null,
      Eng_No: null,
      VIN: null,
      AgeingInDays: null,
      PInv_Date: null,
      ModelName: null,
      Clr_No: null,
      BranchName: null,
      Basic_Model: null
    }
  ]);
  const [booking_id, setbooking_id] = useState(null)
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
    if (searchchassis) {
      ChassisView();
    }
  }, [searchchassis]);
  const ChassisView = async () => {
    setIsClicked(true);
    try {
      const a = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChassisViewSingle`,
        {
          Chas_Id: search,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (a.data.Chassis.length > 0) {
        setChassisData(a.data.Chassis);
      }
      setFormData((prevData) => ({
        ...prevData,
        CHAS_ID: a.data.Chassis[0]?.Chas_Id,
        UTD: a.data.Chassis[0]?.UTD
      }));
    } catch (err) {
      console.log(err);
    }
    setIsClicked(false);
  };
  const fetchBooking = async () => {
    setIsClicked(true);
    setTabledata([]);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/viewgdapproaldataone`,
        {
          loc_code: user?.branch,
          Booking_id: ChassisData[0]?.Booking_id ? ChassisData[0]?.Booking_id : booking_id,
          search: search
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      if (result.data.isAlredy) {
        toast({
          title: `this booking Id Is Already Allocated to ${result.data.result[0].Chas_No}`,
          variant: "destructive",
        });
        return
      }
      setTabledata(result.data.result);
      if (result.data.result[0]?.AllotedChassis) {
        setAllotedFlag(1)
      }
      setFormData((prevData) => ({
        ...prevData,
        GD_FDI_ID: result.data?.result[0]?.UTD,
        Booking_ID: result.data?.result[0]?.Trans_ID,
      }))
      setIsClicked(false);
    } catch (err) {
      setTabledata([]);
      console.log(err);
      setIsClicked(false);
    }
  };
  useEffect(() => {
    if (ChassisData[0]?.Booking_id) {
      fetchBooking()
    }
  }, [ChassisData[0]?.Booking_id])

  useEffect(() => {
    const fetchBooking = async () => {
      if (!booking_id) return;
      setIsClicked(true);
      setTabledata([]); try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/BookAlot/viewgdapproaldataone`,
          {
            loc_code: user?.branch,
            Booking_id: booking_id,
            search: search
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
              token: user?.email,
            },
          }
        );
        if (result.data.isAlredy) {
          toast({
            title: `this booking Id Is Already Allocated to ${result.data.result[0].Chas_No}`,
            variant: "destructive",
          });
          return
        }
        setTabledata(result.data.result);
        setFormData((prevData) => ({
          ...prevData,
          GD_FDI_ID: result.data?.result[0]?.UTD,
          Booking_ID: result.data?.result[0]?.Trans_ID,
        }))
      } catch (err) {
        console.error(err);
        setTabledata([]);
        toast({
          title: "Fetch Failed",
          variant: "destructive",
        });
      } finally {
        setIsClicked(false);
      }
    };

    // Debounced Fetch
    const debouncedFetch = debounce(() => {
      if (booking_id) {
        fetchBooking();
      }
    }, 500); // Adjust the debounce delay as needed (e.g., 500ms)

    debouncedFetch();

    // Cleanup debounce on unmount or dependency change
    return () => {
      debouncedFetch.cancel();
    };
  }, [booking_id]);

  const handleSubmit = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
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
      setIsClicked(false);
      toast({
        title: `${result.data.Message}`,
        variant: "default",
      });
      await fetchBooking()
    } catch (err) {
      setIsClicked(false);
      toast({
        title: err.response.data.message,
        variant: "destructive",
      });
    }
  };
  const handleDeAllocation = async () => {
    setIsClicked(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/DeAllotChassis`,
        {
          DeAlot_Res: formData.DeAlot_Res,
          UTD: formData.UTD,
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
      await fetchBooking()
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
    }
  };

  return (
    <div className="grid grid-cols-12 w-full gap-2 bg-off dark:bg-primary dark:bg-opacity-10 shadow-lg px-2">
      <div className="rounded-t bg-white dark:bg-dark px-2 py-1 col-span-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <MediumTitle text="New Car Stock Allotment " />
          <Button variant={"print"} onClick={() => history.back()} className="mt-1"
          >
            Back
          </Button>
        </div>
      </div>
      {!searchchassis && (
        <h2 className="col-span-12 text-sm px-2 font-semibold text-start text-gray-800 uppercase">
          <div className="flex items-center gap-2 col-span-12 whitespace-nowrap text-ellipsis justify-end">
            <div className="">
              <label className="text-xs">
                Search Chassis
              </label>
              <input
                type="text"
                className=
                "flex h-9 w-48  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                placeholder="Enter Chassis No"
                value={search}
                onChange={(e) => setsearch(e.target.value)}
              />
            </div>
            <div className="col-span-12">
              <Button variant={"update"} onClick={ChassisView} size={"icon"} className="mt-6"
              >
                <LuRefreshCcwDot
                  className={`absolute  ${isClicked ? "animate-spin" : ""
                    }`}
                />
              </Button>
            </div>
          </div>
        </h2>


      )
      }



      <div className="col-span-12 lg:col-span-6 h-full">
        <BookingDetails bookingData={tabledata} GotDeAlotData={false} isAlready={ChassisData[0]?.Booking_id}
          booking_id={booking_id}
          setbooking_id={setbooking_id}
        />
      </div>
      <div className="col-span-12 lg:col-span-6 h-full">
        <ChassisDetails chassisData={ChassisData} />
      </div>
      <div className="col-span-12 lg:col-span-6 w-full flex items-center justify-between  bg-white dark:bg-primary dark:bg-opacity-10  shadow-lg rounded p-2  gap-x-6">
        <Ainput
          value={formData.Alottment_Rem}
          name="Alottment_Rem"
          type="text"
          className="bg-off"
          handleInputChange={handleDateChange}
          title="Remark for Allotment"
          disabled={!tabledata[0]?.AllotedChassis}
        />
        <Button variant={"save"} onClick={handleSubmit} className="mt-6"
          disabled={!tabledata[0]?.AllotedChassis}>
          Allocate Chassis
        </Button>

      </div>
      <div className="col-span-12 lg:col-span-6 w-full flex items-center justify-between   bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded p-2 gap-x-6">
        <Ainput
          value={formData.DeAlot_Res}
          name="DeAlot_Res"
          type="text"
          className="bg-off"
          handleInputChange={handleDateChange}
          title="Remark for De-Allotment"
          disabled={tabledata[0]?.AllotedChassis}
        />
        <Button variant={"print"} onClick={handleDeAllocation} className="mt-6"
          disabled={tabledata[0]?.AllotedChassis}>
          De-Allocate Chassis
        </Button>
      </div>
      <div className="py-4"></div>
      <HashloaderComponent isLoading={isClicked} />
    </div >
  );
};

export default Bookingdetails;
