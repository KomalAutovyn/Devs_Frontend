"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ImageA from "@/components/atoms/Image";
import { useReactToPrint } from "react-to-print";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import { MdAccountCircle } from "react-icons/md";
import { Car } from "lucide-react";

const optionquntity = [
  { value: "1", label: "1 LTR" },
  { value: "2", label: "2 LTR" },
  { value: "3", label: "3 LTR" },
  { value: "4", label: "4 LTR" },
  { value: "5", label: "5 LTR" },
  { value: "6", label: "6 LTR" },
  { value: "7", label: "7 LTR" },
  { value: "8", label: "8 LTR" },
  { value: "9", label: "9 LTR" },
  { value: "10", label: "10 LTR" },
  { value: "11", label: "11 LTR" },
  { value: "12", label: "12 LTR" },
  { value: "13", label: "13 LTR" },
  { value: "14", label: "14 LTR" },
  { value: "15", label: "15 LTR" },
  { value: "16", label: "16 LTR" },
  { value: "17", label: "17 LTR" },
  { value: "18", label: "18 LTR" },
  { value: "19", label: "19 LTR" },
  { value: "20", label: "20 LTR" },
  { value: "21", label: "21 LTR" },
  { value: "22", label: "22 LTR" },
  { value: "23", label: "23 LTR" },
  { value: "24", label: "24 LTR" },
  { value: "25", label: "25 LTR" },
];
const Newcarfuelslip = () => {
  const user = useCurrentUser();

  function getCurrentDate(dateString = "", monthsBack = 0) {
    const date = dateString ? new Date(dateString) : new Date();
    date.setMonth(date.getMonth() - monthsBack);
    const year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${day}-${month}-${year}`;
  }

  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 2000,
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


  const today = new Date().toISOString().split("T")[0]

  const [formdata, setFormdata] = useState({
    TYPE: 1,
    DSE_NAME: "",
    BranchName: "",
    ModelName: "",
    GP_DATETIME: "", // ✅ valid date
    GP_Seq: "",
    Delv_Date: "",   // ✅ valid date
    FUEL_TYPE: "",
    CUSTOMER_NAME: "",
    DSE_INV_NO: "",
    Date_time: today,   // ✅ valid date
    Sql_No: "",
    SLIP_GIVEN_TO: "",
    Remark: "",
    QUANTITY: "3",
    Modl_Code: "",
    Created_by: "",
    FUEL_VENDOR: "",
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [company, setCompany] = useState({});
  const [democarfatch, setDemocarfatch] = useState({});
  const [FuelVendor, setFuelVendor] = useState([]);
  const [Drivers, setDrivers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handlechange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    tranidapi();
  }, []);
  const tranidapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/MaxTranId`,
        {
          TYPE: 1,
          LOC_CODE: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormdata((prevData) => ({
        ...prevData,
        Sql_No: result.data.TRAN_ID,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fatchformdata = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/NewCarDataFetch`,
        {
          DMS_INV: formdata.DSE_INV_NO,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsLoading(false);
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Data Fetched..",
        });
        const data = result.data.Data[0];
        setFormdata((prevData) => ({
          ...prevData,
          DSE_NAME: data.DSE_NAME,
          BranchName: data.BranchName,
          ModelName: data.ModelName,
          GP_DATETIME: data.GP_DATETIME,
          GP_Seq: data.GP_Seq,
          Delv_Date: data.Delv_Date,
          FUEL_TYPE: data.FUEL_TYPE,
          CUSTOMER_NAME: data.CUSTOMER_NAME,
          Modl_Code: data.Modl_Code,
          FUEL_VENDOR: data.FUEL_VENDOR,
        }));
      } else {
        Swal.fire({
          icon: "warning",
          title: "Invalid Request",
          text: result.data.message,
        });
        refresh();
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const saveslip = async () => {
    if (formdata.QUANTITY == "") {
      showSideAlert("Please Fill Quantity ", "error");
    } else if (formdata.FUEL_VENDOR == "" || formdata.FUEL_VENDOR == null) {
      showSideAlert("Please Select Fuel Vendor", "error");
    } else {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/fuel/FuelSlipSave`,
          {
            TRAN_ID: formdata.Sql_No,
            TRAN_TYPE: "1",
            DMS_INV: formdata.DSE_INV_NO,
            GATEPASS_NO: `${formdata.GP_Seq ? formdata.GP_Seq : null}`,
            GATEPASS_DATE: formdata.GP_DATETIME,
            CUSTOMER_NAME: formdata.CUSTOMER_NAME,
            BRANCH: formdata.BranchName,
            DSE_NAME: formdata.DSE_NAME,
            DELIVERY_DATE: formdata.Delv_Date,
            MODEL_NAME: `${formdata.Modl_Code}`,
            LOC_CODE: `${user?.branch}`,
            SERVER_ID: 1,
            TYPE_OF_FUEL: formdata.FUEL_TYPE,
            QUANTITY: formdata.QUANTITY,
            REMARK: formdata.Remark,
            Created_by: user?.name,
            FUEL_VENDOR: formdata.FUEL_VENDOR,
            EXPORT_TYPE: 1,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setIsLoading(false);
        setFormdata({ Date_time: getCurrentDate() });
        Swal.fire({
          icon: "success",
          title: "Print Fuel Slip",
        }).then(async (result1) => {
          if (result.status == 200) {
            try {
              const responce = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/fuel/PrintNewCar`,
                {
                  UTD: result.data.UTD,
                  multi_loc: user?.branch,
                },
                {
                  headers: {
                    compcode: user?.Comp_Code,
                    name: user?.name,
                  },
                }
              );
              setCompany(responce.data.company[0]);
              setDemocarfatch(responce.data.DemoCarFetch[0]);
              refresh();
            } catch (error) {
              console.error("Error fetching data:", error);
            }
          } else {
            console.log("FuelSlipSave api not working");
          }
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
  };

  useEffect(() => {
    if (
      democarfatch &&
      Object.keys(democarfatch).length > 0 &&
      company &&
      Object.keys(company).length > 0
    ) {
      handlePrint();
    }
  }, [democarfatch, company]);

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  useEffect(() => {
    FatchBranch();
  }, []);
  const FatchBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFuelVendor(result.data.FuelVendors);
      setDrivers(result.data.Drivers);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleBack = () => {
    history.back();
  };
  const refresh = () => {
    setFormdata(() => ({
      TYPE: 1,
      DSE_NAME: "",
      BranchName: "",
      ModelName: "",
      GP_DATETIME: "",
      GP_Seq: "",
      Delv_Date: "",
      FUEL_TYPE: "",
      CUSTOMER_NAME: "",
      DSE_INV_NO: "",
      Date_time: getCurrentDate(),
      Sql_No: "",
      SLIP_GIVEN_TO: "",
      Remark: "",
      QUANTITY: "3",
      Modl_Code: "",
      Created_by: "",
      FUEL_VENDOR: "",
    }));
    FatchBranch();
    tranidapi();
  };
  return (
    <div>
      <div className="pb-2 shadow-signUp dark:bg-primary dark:bg-opacity-10 ">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2 mb-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Left side (icon + title) */}
            <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
              <Car size={28} />{" "}
              {/* Example icon for fuel, you can change it */}
              Fuel Management System (New Car)
            </div>

            {/* Right side (buttons) */}
            <div className="flex">
              <Button variant="update" onClick={saveslip}>
                Print Fuel Slip
              </Button>
              <Button className="ml-1" variant="save" onClick={refresh}>
                Reset
              </Button>
              <Button className="ml-1" variant="print" onClick={handleBack}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2  px-2">
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="DMS Invoice No."
              redlabel="*"
              name="DSE_INV_NO"
              value={formdata.DSE_INV_NO}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 md:mt-6 lg:mt-6 ">
            <Button variant={"update"} onClick={fatchformdata}>
              Get Details
            </Button>
          </div>
          <div className="col-span-0 md:col-span-0 lg:col-span-4 "></div>
          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <Ainput
              title="Date"
              type="date"
              readOnly={true}
              disabled={true}
              name="Date_time"
              value={formdata.Date_time  || ""}
              handleInputChange={handlechange}
            />
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <Ainput
              title="Seq No"
              type="text"
              disabled={true}
              name="Sql_No"
              value={formdata.Sql_No}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="Branch Name "
              type="text"
              readOnly={true}
              name="BranchName"
              value={formdata.BranchName}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="Model Name"
              type="text"
              readOnly={true}
              name="ModelName"
              value={formdata.ModelName}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="GatePass No"
              type="text"
              readOnly={true}
              name="GP_Seq"
              value={formdata.GP_Seq}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="GatePass Date"
              type="text"
              readOnly={true}
              name="GP_DATETIME"
              value={formdata.GP_DATETIME  || ""}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="Delivery Date"
              type="date"
              readOnly={true}
              name="Delv_Date"
              value={formdata.Delv_Date  || ""}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="Type Of Fuel"
              type="text"
              readOnly={true}
              name="FUEL_TYPE"
              value={formdata.FUEL_TYPE}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <SelectSearch
              title="QUANTITY"
              redlabel="*"
              options={optionquntity}
              name={"QUANTITY"}
              selectedValue={formdata.QUANTITY}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="Customer Name"
              type="text"
              name="CUSTOMER_NAME"
              readOnly={true}
              value={formdata.CUSTOMER_NAME}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title="DSE Name"
              type="text"
              name="DSE_NAME"
              readOnly={true}
              value={formdata.DSE_NAME}
              handleInputChange={handlechange}
            />
          </div>
          {/* <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <SelectSearch
              title="Slip Given To"
              redlabel="*"
              options={Drivers}
              name={"SLIP_GIVEN_TO"}
              selectedValue={formdata.SLIP_GIVEN_TO}
              handleInputChange={handlechange}
            />
          </div> */}
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <SelectSearch
              title="Petrol Pump Vendor"
              redlabel="*"
              options={FuelVendor}
              name={"FUEL_VENDOR"}
              selectedValue={formdata.FUEL_VENDOR}
              handleInputChange={handlechange}
            />
          </div>
          <div className="col-span-12">
            <Ainput
              title="Remark"
              type="text"
              name="Remark"
              value={formdata.Remark}
              handleInputChange={handlechange}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-screen p-4 hidden print:block">
        <div ref={componentRef}>
          <div className="grid grid-cols-1 sm:grid-cols-2 p-1 gap-3 mt-1">
            {[1, 2].map((value, index) => (
              <div key={index} className="relative w-full h-full border">
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  <p className="text-[30px] font-bold text-gray-500 ml-6">
                    {company.Comp_Name}
                  </p>
                </div>
                <div className="uppercase flex justify-between p-1 text-[12px]">
                  {/* <p className="underline">satija's</p> */}
                  <p className="underline">{company?.Comp_Name}</p>
                  <p className="underline">
                    Credit Memo{" "}
                    {value === 1 ? "Vendor's copy" : "Dealer's copy"}
                  </p>
                </div>
                {/* <div className="uppercase flex justify-center p-1 text-[12px] mt-1">
                  <h1 className="font-bold mt-3">{democarfatch?.FuelVendor}</h1>
                </div> */}
                <hr className="w-full" />
                <div className="justify-center mt-1 text-center">
                  <p>{company?.Godw_Add1}</p>
                  <p className="text-7xl underline">N</p>
                  {/* <p>{company?.Godw_Add3}</p> */}
                </div>
                <div className="flex justify-between pl-1 text-[12px]">
                  <p>New Car Fuel Slip</p>
                </div>
                <div className=" flex justify-between pl-1 pr-1 text-[12px]">
                  <p>Fuel Slip Seq - {democarfatch.TRAN_ID}</p>
                  <p>Date: {getCurrentDate(democarfatch?.Created_At)}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-1 flex justify-center text-center p-1">
                  <p>Please Issue Following Product & Charge In our Account</p>
                </div>
                <div className="mt-1 flex justify-center text-center">
                  <p>{company?.Godw_Name}</p>
                </div>
                <hr className="w-full" />
                <div className="mt-2 p-1 text-[12px]">
                  <p>Customer Name: {democarfatch?.CUSTOMER_NAME}</p>
                  <p>Vehicle: {democarfatch?.ModelName}</p>
                  <p>Vendor: {democarfatch?.FuelVendor}</p>
                  <p>
                    {democarfatch?.TYPE_OF_FUEL} :{" "}
                    {democarfatch?.QUANTITY != "999"
                      ? democarfatch?.QUANTITY
                      : ""}
                    L
                  </p>
                </div>
                <div className="mt-1 flex justify-start text-center p-1">
                  <p>Remark: {democarfatch?.REMARK}</p>
                </div>
                <hr className="w-full" />
                <div className="flex justify-between mt-3 p-1 text-[12px] py-3">
                  <div>
                    <p>QCM Signature</p>
                  </div>
                  <div>
                    <p>SM/GM Signature</p>
                  </div>
                  <div>
                    <p>BM Signature</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Newcarfuelslip;
