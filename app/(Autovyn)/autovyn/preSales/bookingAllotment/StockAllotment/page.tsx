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
const Bookingdetails = () => {
  const { toast } = useToast();
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const search = searchParams.get("Chas");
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
  const [GotDeAlotData, setGotDeAlotData] = useState(false);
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
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [TabledataBackup, setTabledataBackup] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [AllotedFlag, setAllotedFlag] = useState(null);
  const [MainChassisData, setMainChassisData] = useState([]);
  const [ChassisData, setChassisData] = useState([]);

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
    ChassisView();
  }, [search]);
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
      setChassisData(a.data.Chassis);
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
      setTabledata([]);
      setAllotedFlag(null)
      try {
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
        if (result.data.result[0]?.AllotedChassis) {
          setAllotedFlag(1)
        }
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
    setIsDialogOpen2(false);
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
    <div className="grid grid-cols-12 w-full gap-2">
      <div className="col-span-12 lg:col-span-6 h-full">
        <BookingDetails bookingData={tabledata} GotDeAlotData={false} isAlready={ChassisData[0]?.Booking_id}
          booking_id={booking_id}
          setbooking_id={setbooking_id}
        />
      </div>
      <div className="col-span-12 lg:col-span-6 h-full">
        <ChassisDetails chassisData={ChassisData} />
      </div>
      {!tabledata[0]?.AllotedChassis && (
        <div className="col-span-12 lg:col-span-6 w-full flex items-center justify-between  bg-white dark:bg-primary dark:bg-opacity-10  shadow-lg rounded-lg p-2  gap-x-6">
          <Ainput
            value={formData.Alottment_Rem}
            name="Alottment_Rem"
            type="text"
            className="bg-off"
            handleInputChange={handleDateChange}
            title="Remark for Allotment"
          />
          <Button variant={"save"} onClick={handleSubmit} className="mt-6">
            Allocate Chassis
          </Button>

        </div>
      )}
      {tabledata[0]?.AllotedChassis && (
        <div className="col-span-12 lg:col-span-6 w-full flex items-center justify-between   bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-2 gap-x-6">
          <Ainput
            value={formData.DeAlot_Res}
            name="DeAlot_Res"
            type="text"
            className="bg-off"
            handleInputChange={handleDateChange}
            title="Remark for De-Allotment"
          />
          <Button variant={"print"} onClick={handleDeAllocation} className="mt-6">
            De-Allocate Chassis
          </Button>
        </div>
      )}
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
