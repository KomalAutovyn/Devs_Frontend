"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { useEffect, useRef, useState } from "react";
import { MdAccountCircle, MdCameraAlt, MdFlipCameraIos } from "react-icons/md";
import axios from "axios";
import Swal from "sweetalert2";
import { useFormData } from "../Context/FormDataContext";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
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
  { value: "999", label: "Full Tank" },
];
const Democarfuelslip = () => {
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

  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [imageSrc1, setImageSrc1] = useState<string>("");
  const [FuelVendor, setFuelVendor] = useState([]);
  const [Drivers, setDrivers] = useState([]);
  const [dse, setDse] = useState([]);
  const [cameraFacingMode, setCameraFacingMode] = useState<
    "user" | "environment"
  >("environment");
  const user = useCurrentUser();
  const { formData1, setFormData1 } = useFormData();
  const [formdata, setFormdata] = useState({
    ModelGroup: "",
    ModelName: "",
    TRAN_ID: "",
    RegisteredBranch: "",
    CarColour: "",
    UTD: "",
    VEH_REGNO: formData1.VEH_REGNO1 ? formData1.VEH_REGNO1 : "",
    CHAS_NO: "",
    ENGINE_NO: "",
    MODEL_GROUP: "",
    MODEL_NAME: "",
    VEH_COLOUR: "",
    KM_DRIVEN: "",
    REG_BRANCH: "",
    EXPORT_TYPE: 1,
    LOC_CODE: 1,
    SERVER_ID: 1,
    FUEL_TYPE: "",
    AVERAGE: "",
    Created_At: "",
    Created_by: user?.name,
    ValidFrom: "",
    ValidTo: "",
    CURR_ODO_KM: "",
    TODAY_DATE: getCurrentDate(),
    QUANTITY: "",
    LOC_FROM: "",
    LOC_TO: "",
    DISTANCE_BET: "",
    LastFillQty: "",
    LastQuantity:"",
    LAST_KM_DRIVEN: "",
    ENQUIRY_NO: "",
    CUSTOMER_NAME: "",
    DRIVER_NAME: "",
    Current_avg: "",
    Total_Km_From_Last_Fueling: "",
    Sugg_Fuel_Quantity: "",
    REMARK: "",
    FUEL_VENDOR: "",
    DSE_NAME: "",
    Image: "",
    
  });

  useEffect(() => {
    total_Km_Last_Fueling();
  }, [formdata?.KM_DRIVEN, formdata?.CURR_ODO_KM]);

  const total_Km_Last_Fueling = () => {
    let LAST_KM_DRIVEN = parseFloat(formdata?.KM_DRIVEN || 0);
    let CURR_ODO_KM = parseFloat(formdata?.CURR_ODO_KM || 0);

    let Total_Km_From_Last = CURR_ODO_KM - LAST_KM_DRIVEN;
    setFormdata((prevData) => ({
      ...prevData,
      Total_Km_From_Last_Fueling: Total_Km_From_Last.toFixed(1),
    }));
  };

  useEffect(() => {
    Current_Avg();
  }, [formdata?.LastQuantity, formdata?.Total_Km_From_Last_Fueling]);
  const Current_Avg = () => {
    let Total_Km_From_Last_Fueling = parseFloat(
      formdata?.Total_Km_From_Last_Fueling || 0
    );
    let LastFillQty = parseFloat(formdata?.LastQuantity || 1);

    let Current_Avg = Total_Km_From_Last_Fueling / LastFillQty;
    setFormdata((prevData) => ({
      ...prevData,
      Current_avg: Current_Avg.toFixed(1),
    }));
  };

  useEffect(() => {
    Suggest_fuel_Quanitity();
  }, [formdata?.DISTANCE_BET, formdata?.AVERAGE]);

  const Suggest_fuel_Quanitity = () => {
    let DISTANCE_BET = parseFloat(formdata?.DISTANCE_BET || 0);
    let AVERAGE = parseFloat(formdata?.AVERAGE || 0);

    let sugg_fuel_qty = DISTANCE_BET / AVERAGE;
    setFormdata((prevData) => ({
      ...prevData,
      Sugg_Fuel_Quantity: sugg_fuel_qty.toFixed(1),
    }));
  };
  useEffect(() => {
    if (imageSrc1 == "") {
      getMediaStream();
    } else {
      stopMediaStream();
    }
  }, [imageSrc1]);

  const getMediaStream = () => {
    const constraints = {
      video: {
        facingMode: cameraFacingMode,
      },
    };
    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((mediaStream) => {
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      })
      .catch((error) => {
        console.error("Error accessing camera:", error);
      });
  };

  const stopMediaStream = () => {
    if (stream) {
      stream.getTracks().forEach((track) => {
        track.stop();
      });
      setStream(null);
    }
  };

  useEffect(() => {
    stopMediaStream();
    getMediaStream();
  }, [cameraFacingMode]);
  const handleCameraToggle = () => {
    setCameraFacingMode((prevMode) =>
      prevMode === "environment" ? "user" : "environment"
    );
  };

  const handleCapture = () => {
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current?.videoWidth || 0;
    canvas.height = videoRef.current?.videoHeight || 0;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(
        videoRef.current as HTMLVideoElement,
        0,
        0,
        canvas.width,
        canvas.height
      );
      const capturedImage = canvas.toDataURL("image/png");
      setImageSrc1(capturedImage);
      console.log(imageSrc1);
      canvas.toBlob(async (blob) => {
        const file = new File([blob], "mispunch.png", {
          type: "image/png",
        });
        // console.log(file,"file")
        setFormdata((prevData) => ({
          ...prevData,
          Image: file,
        }));
      });
      stopMediaStream();
    }
  };

  const handlechange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    tranidapi();
  }, []);
  const tranidapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/MaxTranId`,
        {
          TYPE: 2,
          LOC_CODE: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFormdata((prevData) => ({
        ...prevData,
        TRAN_ID: result.data.TRAN_ID,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getdata = async () => {
    try {
      setIsLoading(true)
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/DemoCarDataFetch`,
        {
          VEH_REGNO: formdata.VEH_REGNO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false)
      Swal.fire({
        icon: "success",
        title: "Data Fetch Successfully",
      });
      console.log(result,"result1")
     
      setFormdata((prevData) => ({
        ...prevData,
        ...result.data.DemoCar[0],
        ...result.data.LastFillQty,
        Image:"",
         Created_by: user?.name,
      }));
      console.log(formdata,"result2")
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const saveData = async () => {
    try {
      if (formdata.VEH_REGNO === "") {
        showSideAlert("Please Fill Vehicle Register Number", "error");
      } else if (formdata.CURR_ODO_KM === "") {
        showSideAlert("Please Fill Current Odometer Km's", "error");
      } else if (formdata.DRIVER_NAME === "" && formdata.DSE_NAME === "") {
        showSideAlert("Please Select Any one Dse or Driver", "error");
      } else if (formdata.QUANTITY === "") {
        showSideAlert("Please Fill Quantity", "error");
      } else if (formdata.Image === "") {
        showSideAlert("Please Capture Image", "error");
      } else if (formdata.FUEL_VENDOR === "") {
        showSideAlert("Please Select Fuel Vendor", "error");
      } else if (formdata.QUANTITY === "999" && formdata.REMARK === "") {
        showSideAlert("Please Fill Remark as the Quantity is full Tank", "error");
      }
        else {
        const formdata1 = new FormData();
        formdata1.append("ModelGroup", formdata.ModelGroup);
        formdata1.append("ModelName", formdata.ModelName);
        formdata1.append("TRAN_ID", formdata.TRAN_ID);
        formdata1.append("RegisteredBranch", formdata.RegisteredBranch);
        formdata1.append("CarColour", formdata.CarColour);
        formdata1.append("UTD", formdata.UTD);
        formdata1.append("VEH_REGNO", formdata.VEH_REGNO);
        formdata1.append("CHAS_NO", formdata.CHAS_NO);
        formdata1.append("ENGINE_NO", formdata.ENGINE_NO);
        formdata1.append("MODEL_GROUP", formdata.MODEL_GROUP);
        formdata1.append("MODEL_NAME", formdata.MODEL_NAME);
        formdata1.append("VEH_COLOUR", formdata.VEH_COLOUR);
        formdata1.append("KM_DRIVEN", formdata.KM_DRIVEN);
        formdata1.append("REG_BRANCH", formdata.REG_BRANCH);
        formdata1.append("EXPORT_TYPE", "1");
        formdata1.append("LOC_CODE", user?.branch); ///constant;
        formdata1.append("SERVER_ID", "1");
        formdata1.append("TYPE_OF_FUEL", formdata.FUEL_TYPE);
        formdata1.append("AVERAGE", formdata.AVERAGE);
        formdata1.append("Created_by", user?.name);
        formdata1.append("CURR_ODO_KM", formdata.CURR_ODO_KM);
        formdata1.append("TODAY_DATE", formdata.TODAY_DATE);
        formdata1.append("QUANTITY", formdata.QUANTITY);
        formdata1.append("LOC_FROM", formdata.LOC_FROM);
        formdata1.append("LOC_TO", formdata.LOC_TO);
        formdata1.append("DISTANCE_BET", formdata.DISTANCE_BET);
        formdata1.append("LastQuantity", formdata.LastQuantity);
        formdata1.append("LAST_KM_DRIVEN", formdata.LAST_KM_DRIVEN);
        formdata1.append("ENQUIRY_NO", formdata.ENQUIRY_NO);
        formdata1.append("CUSTOMER_NAME", formdata.CUSTOMER_NAME);
        formdata1.append("FUEL_VENDOR", formdata.FUEL_VENDOR);
        formdata1.append("DRIVER_NAME", formdata.DRIVER_NAME);
        formdata1.append("CurrentAvg", formdata.Current_avg);
        formdata1.append("TotalKmFromLastFueling", formdata.Total_Km_From_Last_Fueling);
        formdata1.append("SuggFuelQuantity", formdata.Sugg_Fuel_Quantity);
        formdata1.append("REMARK", formdata.REMARK);
        formdata1.append("FuelSlip", formdata.Image);
        formdata1.append("TRAN_TYPE", "2");
        formdata1.append("EMPCODE", user?.EMPCODE);
        console.log(formdata1, "formdata1");
        setIsLoading(true)
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/fuel/FuelSlipSave`,
          formdata1,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setIsLoading(false)

        Swal.fire({
          icon: "success",
          title: "Data Saved Successfully",
        });
        setFormdata({}); // Clear form data after successful save
        refresh(); // Refresh the UI or perform any other necessary action
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Data Can't Be Saved",
      });
    }
  };
  
  useEffect(() => {
    if (formData1.VEH_REGNO1) {
      getdata();
    }
  }, []);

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
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFuelVendor(result.data.FuelVendors);
      setDrivers(result.data.Drivers);
      setDse(result.data.Dse);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const handleBack = () => {
    history.back();
  };
  const refresh = () => {
    setFormdata(() => ({
      ModelGroup: "",
      ModelName: "",
      TRAN_ID: "",
      RegisteredBranch: "",
      CarColour: "",
      UTD: "",
      VEH_REGNO: "",
      CHAS_NO: "",
      ENGINE_NO: "",
      MODEL_GROUP: "",
      MODEL_NAME: "",
      VEH_COLOUR: "",
      KM_DRIVEN: "",
      REG_BRANCH: "",
      EXPORT_TYPE: 1,
      LOC_CODE: 1,
      SERVER_ID: 1,
      FUEL_TYPE: "",
      AVERAGE: "",
      Created_At: "",
      Created_by: user?.name,
      ValidFrom: "",
      ValidTo: "",
      CURR_ODO_KM: "",
      TODAY_DATE: getCurrentDate(),
      QUANTITY: "",
      LOC_FROM: "",
      LOC_TO: "",
      DISTANCE_BET: "",
      LastFillQty: "",
      LastQuantity:"",
      LAST_KM_DRIVEN: "",
      ENQUIRY_NO: "",
      CUSTOMER_NAME: "",
      DRIVER_NAME: "",
      Current_avg: "",
      Total_Km_From_Last_Fueling: "",
      Sugg_Fuel_Quantity: "",
      REMARK: "",
      FUEL_VENDOR: "",
      DSE_NAME: "",
      Image: "",
    }));
    FatchBranch();
    tranidapi();
    setImageSrc1("");
  };
  return (
    <div>
      <div className="dark:bg-primary dark:bg-opacity-10   shadow-signUp">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2 mb-3">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
      <Car size={28} /> {/* Fuel related icon */}
      Fuel Management System (Demo Car)
    </div>
    <div className="flex">
      <Button variant="update" onClick={saveData}>
        Request Slip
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

        <div className="grid grid-cols-12 gap-2 px-2 pb-2">
          <div className="lg:col-span-10 md:col-span-12 col-span-12">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Reg. no"
                  name="VEH_REGNO"
                  redlabel="*"
                  value={formdata.VEH_REGNO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3 md:mt-6   lg:mt-6 ">
                <Button variant={"update"} onClick={getdata}>
                  Get Details
                </Button>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Date"
                  type="date"
                  name="TODAY_DATE"
                  value={formdata.TODAY_DATE}
                  handleInputChange={handlechange}
                  disabled
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Seq No"
                  type="text"
                  name="TRAN_ID"
                  disabled={true}
                  value={formdata.TRAN_ID}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Branch Name "
                  type="text"
                  name="RegisteredBranch"
                  value={formdata.RegisteredBranch}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Model Name"
                  type="text"
                  name="ModelName"
                  value={formdata.ModelName}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Chassis no."
                  type="text"
                  name="CHAS_NO"
                  value={formdata.CHAS_NO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Engine No "
                  type="text"
                  name="ENGINE_NO"
                  value={formdata.ENGINE_NO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Fuel Type"
                  type="text"
                  name="FUEL_TYPE"
                  value={formdata.FUEL_TYPE}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Last Km's Driven"
                  type="number"
                  name="KM_DRIVEN"
                  value={formdata.KM_DRIVEN}
                  handleInputChange={handlechange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="From."
                  type="text"
                  name="LOC_FROM"
                  value={formdata.LOC_FROM}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title=" To "
                  type="text"
                  name="LOC_TO"
                  value={formdata.LOC_TO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Total Dis.(km)"
                  type="number"
                  name="DISTANCE_BET"
                  value={formdata.DISTANCE_BET}
                  handleInputChange={handlechange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Average"
                  type="number"
                  name="AVERAGE"
                  value={formdata.AVERAGE}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Current Odometer Km's"
                  redlabel="*"
                  type="number"
                  name="CURR_ODO_KM"
                  value={formdata.CURR_ODO_KM}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Last Filled Qty"
                  type="number"
                  name="LastQuantity"
                  value={formdata.LastQuantity}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Current Average"
                  type="number"
                  name="Current_avg"
                  value={formdata.Current_avg}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Total KM's From Last Fueling"
                  type="number"
                  name="Total_Km_From_Last_Fueling"
                  value={formdata.Total_Km_From_Last_Fueling}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Customer Name"
                  type="text"
                  name="CUSTOMER_NAME"
                  value={formdata.CUSTOMER_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <SelectSearch
                  title="Driver Name"
                  redlabel="*"
                  options={Drivers}
                  name={"DRIVER_NAME"}
                  selectedValue={formdata.DRIVER_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <SelectSearch
                  title="DSE Name"
                  redlabel="*"
                  options={dse}
                  name={"DSE_NAME"}
                  selectedValue={formdata.DSE_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Suggested Fuel Quantity"
                  type="number"
                  name="Sugg_Fuel_Quantity"
                  value={formdata.Sugg_Fuel_Quantity}
                  handleInputChange={handlechange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <SelectSearch
                  title="Quantity"
                  redlabel="*"
                  name="QUANTITY"
                  selectedValue={formdata.QUANTITY}
                  options={optionquntity}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <SelectSearch
                  title="Petrol Pump Vendor"
                  redlabel="*"
                  options={FuelVendor}
                  name={"FUEL_VENDOR"}
                  selectedValue={formdata.FUEL_VENDOR}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3">
                <Ainput
                  title="Enq. No."
                  type="number"
                  name="ENQUIRY_NO"
                  value={formdata.ENQUIRY_NO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 ">
                <Ainput
                  title="Remark"
                  type="text"
                  name="REMARK"
                  value={formdata.REMARK}
                  handleInputChange={handlechange}
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 md:col-span-12 col-span-12 lg:mt-2">
            <div className="grid grid-cols-12 ">
              <div className="mt-2 flex justify-center  lg:col-span-12 md:col-span-6 col-span-12 ">
                <video
                  className="lg:h-44 h:72"
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                ></video>
              </div>
              <div className=" lg:col-span-12 md:col-span-6 col-span-12 ">
                <label className="bg-gray dark:bg-dark md:mt-2 md:mr-2 lg:h-44 lg:mr-0 md:h-[360px] h-72 flex  items-center bg-white justify-center border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600 ">
                  {!imageSrc1 ? (
                    <span className="text-gray-500 dark:text-gray-400 ">
                      <span className=" bottom-1 bg-gray dark:bg-dark">
                        Please Capture Image
                      </span>
                    </span>
                  ) : (
                    <img
                      src={imageSrc1}
                      alt="Uploaded"
                      className="h-full w-full rounded-lg"
                    />
                  )}
                  {/* <input
                        type="file"
                        className="hidden"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={handleFileChange1}
                      /> */}
                </label>
              </div>

              <div className="flex justify-center col-span-12 ">
                <div className="">
                  <Button onClick={handleCapture} variant={"ghost"}>
                    <MdCameraAlt size={32} />
                  </Button>
                </div>
                <div className="">
                  <Button onClick={handleCameraToggle} variant={"ghost"}>
                    <MdFlipCameraIos size={32} />
                  </Button>
                  {""}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Democarfuelslip;
