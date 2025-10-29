"use client";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { MdAccountCircle, MdCameraAlt, MdFlipCameraIos } from "react-icons/md";
import axios from "axios";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import { Car } from "lucide-react";

const optionTYPE_OF_FUEL = [
  { value: "PETROL", label: "PETROL" },
  { value: "DIESEL", label: "DIESEL" },
  { value: "CNG", label: "CNG" },
  { value: "ELECTRIC", label: "ELECTRIC" },
  { value: "GASOLINE", label: "GASOLINE" },
];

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
const Interbranchslip = () => {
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
  const user = useCurrentUser();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [loader, setloader] = useState(false);
  const [imageSrc1, setImageSrc1] = useState<string>("");
  const [FuelVendor, setFuelVendor] = useState([]);
  const [Drivers, setDrivers] = useState([]);
  const [cameraFacingMode, setCameraFacingMode] = useState<
    "user" | "environment"
  >("environment");
  const [branch, setBranch] = useState([]);

  const [formdata, setFormdata] = useState({
    MODEL_NAME: "",
    DISTANCE_BET: "",
    LOC_TO: "",
    LOC_FROM: "",
    REG_BRANCH: "",
    REG_LOC_CODE: "",
    ENGINE_NO: "",
    CHAS_NO: "",
    date: getCurrentDate(),
    TYPE_OF_FUEL: "",
    CUSTOMER_NAME: "",
    DRIVER_NAME: "",
    Sugg_Fuel_Quantity: "",
    QUANTITY: "",
    ENQUIRY_NO: "",
    REMARK: "",
    Image: "",
    TRAN_ID: "",
    TRAN_TYPE: "3",
    Created_by: user?.name,
    FUEL_VENDOR: "",
  });

  const handlechange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (imageSrc1 == "") {
      getMediaStream();
    } else {
      stopMediaStream();
    }
  }, [imageSrc1]);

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
      let branchData = result.data.branch;

      const newOption = {
        label: "OTHER",
        value: 999,
      };
      branchData.push(newOption);
      setBranch(branchData);
      setFuelVendor(result.data.FuelVendors);
      setDrivers(result.data.Drivers);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    FatchDis();
  }, [formdata.LOC_FROM, formdata.LOC_TO]);

  const FatchDis = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/DistanceBetw`,
        {
          LOC_FROM: formdata.LOC_FROM,
          LOC_TO: formdata.LOC_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.branches);
      setFormdata((prevData) => ({
        ...prevData,
        DISTANCE_BET: result.data?.branches[0]?.Misc_Add3,
        QUANTITY: result.data?.branches[0]?.Misc_Dtl1,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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

  useEffect(() => {
    tranidapi();
  }, []);

  const tranidapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/MaxTranId`,
        {
          TYPE: 3,
          LOC_CODE: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // console.log(result)
      setFormdata((prevData) => ({
        ...prevData,
        TRAN_ID: result.data.TRAN_ID,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getdatabychassno = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/InterBranchDataFetch`,
        {
          CHAS_NO: formdata.CHAS_NO,
          ENGINE_NO: formdata.ENGINE_NO,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormdata({});
      tranidapi();
      setloader(false);

      if (result.status === 200) {
        setFormdata((prevData) => ({
          ...prevData,
          ...result.data.InterBranch[0],
          ...result.data.REG_LOC_CODE[0],
        }));
        Swal.fire({
          icon: "success",
          title: "Data Fetched...",
        });
      }
    } catch (error) {
      setloader(false);
      Swal.fire({
        icon: "warning",
        title: error.response.data.Message,
      });
    }
  };

  const saveData = async () => {
    if (!formdata.CHAS_NO || formdata.CHAS_NO == "") {
      showSideAlert("Please Fill Chassis Number", "error");
      return;
    } else if (!formdata.CUSTOMER_NAME || formdata.CUSTOMER_NAME == "") {
      showSideAlert("Please Fill Customer Name", "error");
      return;
    } else if (!formdata.DRIVER_NAME || formdata.DRIVER_NAME == "") {
      showSideAlert("Please Fill Driver Name", "error");
      return;
    } else if (!formdata.QUANTITY || formdata.QUANTITY == "") {
      showSideAlert("Please Fill Quantity", "error");
      return;
    } else if (!formdata.Image || formdata.Image == "") {
      showSideAlert("Please Capture Image ", "error");
      return;
    } else if (!formdata.TYPE_OF_FUEL || formdata.TYPE_OF_FUEL == "") {
      showSideAlert("Please Select Fuel Type ", "error");
      return;
    } else if (!formdata.FUEL_VENDOR || formdata.FUEL_VENDOR == "") {
      showSideAlert("Please Select Fuel Vendor ", "error");
      return;
    } else if (!formdata.LOC_FROM || formdata.LOC_FROM == "") {
      showSideAlert("Please Select Location From ", "error");
      return;
    } else if (!formdata.LOC_TO || formdata.LOC_TO == "") {
      showSideAlert("Please Select Location To ", "error");
      return;
    } else if (!formdata.DISTANCE_BET || formdata.DISTANCE_BET == "") {
      showSideAlert("Please Enter Total Distance", "error");
      return;
    } else {
      try {
        const formdata1 = new FormData();
        formdata1.append(
          "MODEL_NAME",
          formdata.MODEL_NAME ? formdata.MODEL_NAME : ""
        );
        formdata1.append("CHAS_NO", formdata.CHAS_NO ? formdata.CHAS_NO : "");
        formdata1.append(
          "ENGINE_NO",
          formdata.ENGINE_NO ? formdata.ENGINE_NO : ""
        );
        formdata1.append(
          "REG_BRANCH",
          formdata.REG_BRANCH ? formdata.REG_BRANCH : ""
        );
        formdata1.append(
          "REG_LOC_CODE",
          formdata.REG_LOC_CODE ? formdata.REG_LOC_CODE : ""
        );
        formdata1.append("EXPORT_TYPE", "1");
        formdata1.append("LOC_CODE", user?.branch);
        formdata1.append("SERVER_ID", "1");
        formdata1.append(
          "TYPE_OF_FUEL",
          formdata.TYPE_OF_FUEL ? formdata.TYPE_OF_FUEL : ""
        );
        formdata1.append("Created_by", user?.name);
        formdata1.append(
          "QUANTITY",
          formdata.QUANTITY ? formdata.QUANTITY : ""
        );
        formdata1.append(
          "ENQUIRY_NO",
          formdata.ENQUIRY_NO ? formdata.ENQUIRY_NO : ""
        );
        formdata1.append(
          "CUSTOMER_NAME",
          formdata.CUSTOMER_NAME ? formdata.CUSTOMER_NAME : ""
        );
        formdata1.append(
          "DRIVER_NAME",
          formdata.DRIVER_NAME ? formdata.DRIVER_NAME : ""
        );
        formdata1.append("REMARK", formdata.REMARK ? formdata.REMARK : "");
        formdata1.append("FuelSlip", formdata.Image);
        formdata1.append("TRAN_TYPE", "3");
        formdata1.append("EMPCODE", user?.EMPCODE);
        formdata1.append(
          "LOC_FROM",
          formdata.LOC_FROM ? formdata.LOC_FROM : ""
        );
        formdata1.append("LOC_TO", formdata.LOC_TO ? formdata.LOC_TO : "");
        formdata1.append(
          "DISTANCE_BET",
          formdata.DISTANCE_BET ? formdata.DISTANCE_BET : ""
        );
        formdata1.append(
          "FUEL_VENDOR",
          formdata.FUEL_VENDOR ? formdata.FUEL_VENDOR : ""
        );
        setloader(true);
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/fuel/FuelSlipSave`,
          formdata1,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setloader(false);

        console.log(response, "response");
        if (response.status === 200) {
          Swal.fire({
            icon: "success",
            title: "Data Save Successfully",
          });
        } else if (response.status === 400) {
          Swal.fire({
            icon: "warning",
            title: response.errorMessage,
          });
        } else {
          Swal.fire({
            icon: "warning",
            title: "Error Occured..",
          });
        }
        refresh();
      } catch (error) {
        console.error("Error:", error);
        Swal.fire({
          icon: "error",
          title: "Data Can't Save",
        });
      }
    }
  };
  const handleBack = () => {
    history.back();
  };
  const refresh = () => {
    setFormdata(() => ({
      MODEL_NAME: "",
      DISTANCE_BET: "",
      LOC_TO: "",
      LOC_FROM: "",
      REG_BRANCH: "",
      REG_LOC_CODE: "",
      ENGINE_NO: "",
      CHAS_NO: "",
      date: getCurrentDate(),
      TYPE_OF_FUEL: "",
      CUSTOMER_NAME: "",
      DRIVER_NAME: "",
      Sugg_Fuel_Quantity: "",
      QUANTITY: "",
      ENQUIRY_NO: "",
      REMARK: "",
      Image: "",
      TRAN_ID: "",
      TRAN_TYPE: "3",
      Created_by: user?.name,
      FUEL_VENDOR: "",
      imageSrc1: "",
    }));
    FatchBranch();
    tranidapi();
    setImageSrc1("");
  };

  return (
    <div>
      <div className="dark:bg-primary dark:bg-opacity-10  shadow-signUp">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2 mb-3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
              <Car size={28} /> {/* Fuel-related icon */}
              Fuel Management System (Inter Branch)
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

        <div className="grid grid-cols-12 gap-2 pb-2 px-2">
          <div className="lg:col-span-10 md:col-span-12 col-span-12">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Chassis No"
                  name="CHAS_NO"
                  redlabel="*"
                  value={formdata.CHAS_NO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Engine No"
                  type="text"
                  name="ENGINE_NO"
                  value={formdata.ENGINE_NO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 md:mt-6   lg:mt-6 ">
                <Button variant={"update"} onClick={getdatabychassno}>
                  get details
                </Button>
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Date"
                  type="date"
                  name="date"
                  value={formdata.date}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Seq No"
                  type="text"
                  name="TRAN_ID"
                  disabled={true}
                  value={formdata.TRAN_ID}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Purchase Branch"
                  type="text"
                  name="REG_BRANCH"
                  value={formdata.REG_BRANCH}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Current Branch Location"
                  type="text"
                  name="REG_LOC_CODE"
                  value={formdata.REG_LOC_CODE}
                  handleInputChange={handlechange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <SelectSearch
                  title="Fuel Type"
                  redlabel="*"
                  options={optionTYPE_OF_FUEL}
                  name={"TYPE_OF_FUEL"}
                  selectedValue={formdata.TYPE_OF_FUEL}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Model Name"
                  type="text"
                  name="MODEL_NAME"
                  value={formdata.MODEL_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <SelectSearch
                  title="From."
                  redlabel="*"
                  name="LOC_FROM"
                  options={branch}
                  selectedValue={formdata.LOC_FROM}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <SelectSearch
                  title="To"
                  redlabel="*"
                  name="LOC_TO"
                  options={branch}
                  selectedValue={formdata.LOC_TO}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Total Dis.(km)"
                  type="number"
                  redlabel="*"
                  name="DISTANCE_BET"
                  value={formdata.DISTANCE_BET}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <Ainput
                  title="Customer Name"
                  redlabel="*"
                  type="text"
                  name="CUSTOMER_NAME"
                  value={formdata.CUSTOMER_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                <SelectSearch
                  title="Driver Name"
                  redlabel="*"
                  options={Drivers}
                  name={"DRIVER_NAME"}
                  selectedValue={formdata.DRIVER_NAME}
                  handleInputChange={handlechange}
                />
              </div>
              {/* <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <Ainput title="Suggested Fuel Quantity" type="number" name="Sugg_Fuel_Quantity" value={formdata.Sugg_Fuel_Quantity} handleInputChange={handlechange}/>
            </div> */}
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
                {/* <SelectSearch
                  title="Quantity"
                  redlabel="*"
                  name="QUANTITY"
                  options={optionquntity}
                  selectedValue={formdata.QUANTITY}
                  handleInputChange={handlechange}
                /> */}
                <Ainput
                  title="Quantity"
                  type="text"
                  redlabel="*"
                  disabled={true}
                  name="QUANTITY"
                  value={formdata.QUANTITY}
                  handleInputChange={handlechange}
                />
              </div>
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
              <div className="col-span-12 md:col-span-6 lg:col-span-4">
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
      <HashloaderComponent isLoading={loader} />
    </div>
  );
};

export default Interbranchslip;
