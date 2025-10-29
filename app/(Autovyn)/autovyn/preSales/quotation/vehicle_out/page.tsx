"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import React, { useEffect,useRef, useState } from "react";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
import axios from "axios";
import { LuRefreshCcwDot } from "react-icons/lu";
import AinputDate from "@/components/atoms/dateInput";
import { toast } from "@/components/ui/use-toast";
import Image from 'next/image';





export default function Employeemini() {
  const user = useCurrentUser();
 

  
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
  
 
const [isClicked, setIsClicked] = useState(false);
  const [Branchoption, setBranchOption] = useState([]);
  const [nextTrfNo, setnextTrfNo] = useState([]);
  const [isClicked1, setIsClicked1] = useState(false);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
 const [formData, setFormData] = useState({
  location: "",
  ALOT_CHAS: "",
  model: "",
  color: "",
  vin: "",
  engine: "",
  driver: "",
  remark: "",
  nextTrfNo:"",
});


const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

const [dates, setDates] = useState({
    DATE_FROM: currentDate,
    DATE_TO: currentDate,
    
  });

  
 const handleInputChange = (name, value) => {
  setFormData((prevData) => ({
    ...prevData,
    [name]: value,
  }));
};


   const [company, setcompany] = useState([]);
   const [companylogo, setcompanylogo] = useState();

 const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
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

      console.log("Fetched PreData:", response.data);
      setcompany(response.data.BranchData);
      setcompanylogo(response.data.BranchDatalogo);
      // setDiscount_Master(response.data.Discount_Master1);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


useEffect(() => {
  const fetchBranchOptions = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getBranches`,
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

const [basicChassisData, setBasicChassisData] = useState({});
const [askEngine, setAskEngine] = useState(false);
const [multipleMatches, setMultipleMatches] = useState([]);


const handleBasicChassisData = async () => {
  if (!formData.ALOT_CHAS) {
    showSideAlert("Please enter the Chassis Number", "error");
    return;
  }

  try {
    setIsClicked(true);

    const requestBody = {
      chas_no: formData.ALOT_CHAS,
    };

    // Include engine no. only if previously requested
    if (askEngine && formData.engine?.trim()) {
      requestBody.engine = formData.engine.trim();
    }

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/quotation/FindBasicDataByChassis`,
      requestBody,
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );

    const resultList = response.data.BasicData || [];

    if (resultList.length === 0) {
      showSideAlert("No record found for this chassis number.", "warning");
    } else if (resultList.length === 1) {
      const result = resultList[0];

      setFormData((prevData) => ({
        ...prevData,
        engine: result.Eng_No || "",
        model: result.modl_name || "",
        color: result.Clr_no || "",
        vin: result.vin || "",
      }));

      setBasicChassisData(result);
      setAskEngine(false); // reset
      showSideAlert("Data fetched successfully", "success");
    } else {
      // Multiple chassis found — ask for engine number
      setMultipleMatches(resultList);
      setAskEngine(true);
      showSideAlert("Multiple chassis found. Please enter Engine No. to continue.", "info");
    }

    setIsClicked(false);
  } catch (error) {
    setIsClicked(false);
    showSideAlert(error?.response?.data?.message || "Something went wrong", "error");
  }
};




const handleSubmit = async () => {
  if (!dates?.DATE_TO || dates.DATE_TO.toString().trim() === "") {
    showSideAlert("Date To is required.", "error");
    return;
  }

  if (!formData.location || formData.location.trim() === "") {
    showSideAlert("Location is required.", "error");
    return;
  }

  if (!formData.ALOT_CHAS || formData.ALOT_CHAS.trim() === "") {
    showSideAlert("Allotment Chassis is required.", "error");
    return;
  }

  if (!formData.model || formData.model.trim() === "") {
    showSideAlert("Model is required.", "error");
    return;
  }

  if (!formData.color || formData.color.trim() === "") {
    showSideAlert("Color is required.", "error");
    return;
  }

  if (!formData.vin || formData.vin.trim() === "") {
    showSideAlert("VIN is required.", "error");
    return;
  }

  if (!formData.engine || formData.engine.trim() === "") {
    showSideAlert("Engine is required.", "error");
    return;
  }

  if (!formData.driver || formData.driver.trim() === "") {
    showSideAlert("Driver is required.", "error");
    return;
  }

  if (!formData.remark || formData.remark.trim() === "") {
    showSideAlert("Remark is required.", "error");
    return;
  }
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/quotation/ChassisTransferOut`,
      {
        DATE_TO: dates?.DATE_TO,
        location: formData.location,
        ALOT_CHAS: formData.ALOT_CHAS,
        model: formData.model,
        color: formData.color,
        vin: formData.vin,
        engine: formData.engine,
        driver: formData.driver,
        remark: formData.remark,
        branch: user?.branch,
        empcode: user?.EMPCODE,
        usercode: user?.id,
        modl_code: basicChassisData.modl_code,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );

    if (response.data.Success === true) {
      const result = await Swal.fire({
        icon: "success",
        title: "Success!",
        text: response.data.Message + " Click 'Yes' to view the Printout Page.",
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
      });

      if (result.isConfirmed) {
        handlePrint(); // Call print only if "Yes" is clicked
      }
      setTimeout(() => {
    window.location.reload(); // give time to open
  }, 2000); // wait 1 second
    } else {
      await Swal.fire({ icon: "error", title: "Failed", text: response.data.Message || "Failed to save" });
    }
  } catch (error) {
    console.error("Save error", error);
    await Swal.fire({ icon: "error", title: "Error", text: error.response?.data?.message || "Unexpected error occurred" });
  }
};





 const handleInput = (name: any, value: any) => {
    setDates((prev) => ({
      ...prev,
      [name]: value,
    }));
  };




  
  return (
    <div className="grid grid-cols-12 p-4 gap-2">
      <div className="col-span-3"></div>
      <div className="col-span-12 md:col-span-6 lg:col-span-5 shadow-signUp rounded-2xl bg-gray-100 dark:bg-primary dark:bg-opacity-10">
        <div className="p-4">

         <div className="rounded-t bg-white dark:bg-dark mb-2 px-6 py-2 sm:flex sm:items-center sm:justify-between sm:gap-4">
  <div className="flex items-center gap-2">
  <FaClipboardCheck size={30} className="" title="Presale" />
    <span className="text-lg font-semibold">CHASSIS TRANSFER OUT</span>
  </div>

  <Button variant={"update"} onClick={handleSubmit}>
    TRANSFER
  </Button>
  
  
</div>



          <div className="grid grid-cols-12 gap-4 mt-4">

<div className="col-span-12 md:col-span-6">
            <Ainput
                          title="DATE"
                          type="date"
                          name="DATE_TO"
                          value={dates?.DATE_TO}
                          handleInputChange={handleInput}
                          disabled
                        />
</div>
<div className="col-span-12 md:col-span-6">
            <Ainput
                          title="DOCUMENT NUMBER"
                          type="text"
                          name="nextTrfNo"
                          value={formData.nextTrfNo}
                          handleInputChange={handleInput}
                          disabled
                        />
</div>

            <div className="col-span-12 md:col-span-12">
              <SelectSearch
                options={Branchoption}
                title="Enter location"
                name="location"
               value={formData.location}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12 md:col-span-8">
              <Ainput
                type={"text"}
                title="Chassis No."
                name={"ALOT_CHAS"}
                value={formData.ALOT_CHAS}
                handleInputChange={handleInputChange}
              />
            </div>
           
           <div className="col-span-12 md:col-span-4">
                                <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                                  <LuRefreshCcwDot
                                    className={`h-5 w-full mt-2 ${
                                      isClicked1 ? "animate-spin" : ""
                                    }`}
                                    onClick={handleBasicChassisData}
                                  />
                                </div>
                              </div>


                              <div className="col-span-12 md:col-span-6">
  <Ainput
    type="text"
    title="Engine No."
    name="engine"
    value={formData.engine}
    handleInputChange={handleInputChange}
    // optionally: disable editing unless needed
    disabled={!askEngine}
  />
</div>

            <div className="col-span-12 md:col-span-6">
              <Ainput
                type={"text"}
                title="Vehicle Model"
                name={"model"}
                value={formData.model}
                handleInputChange={handleInputChange}
                disabled
              />
            </div>

            <div className="col-span-12 md:col-span-6">
              <Ainput
                type={"text"}
                title="Color"
                name={"color"}
                value={formData.color}
                handleInputChange={handleInputChange}
                disabled
              />
            </div>

             <div className="col-span-12 md:col-span-6">
              <Ainput
                type={"text"}
                title="VIN"
                name={"vin"}
                value={formData.vin}
                handleInputChange={handleInputChange}
                disabled
              />
            </div>
          </div>

       

         
           
           
            
          

          <div className="grid grid-cols-12 gap-4 mt-4">
            <div className="col-span-12 md:col-span-12 relative">
              <Ainput
                type={"text"}
                title={"Driver Name"}
                name={"driver"}
                value={formData.driver}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12 md:col-span-12 relative">
              <Ainput
                type={"text"}
                title={"Remark"}
                name={"remark"}
                value={formData.remark}
                handleInputChange={handleInputChange}
              />
            </div>
           
          </div>

        

         
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />

    <div className="hidden print:block text-black text-[13px] leading-tight" ref={componentRef}>
  {/* Header */}
 <div className="border-b border-black pb-4 px-10">
  {/* Header with Logos and Company Info */}
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
    {/* Left Logo */}
    <div style={{ width: "20%", textAlign: "center" }}>
      <img
        src={companylogo}
        alt="Company Logo"
        className="h-32 w-[400px]"
        
      />
    </div>

    {/* Company Info */}
    <div style={{ width: "60%", textAlign: "center", padding: "0 10px" }}>
      <h1
        style={{
          fontSize: "30px",
          fontWeight: "bold",
          margin: "5px 0",
          textTransform: "uppercase",
        }}
      >
        {company?.Comp_Name}
      </h1>
      <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
        {company?.Godw_Add2}
      </p>
      <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
        {company?.Godw_Name}
      </p>
      <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
        {company?.Godw_Add1}
      </p>
    </div>

    {/* Right Logo */}
    <div style={{ width: "20%", textAlign: "center" }}>
      <Image
        src={"/hyundai-logo-png.png"}
        alt="company logo"
        className="object-contain"
        width={160}
        height={120}
      />
    </div>
  </div>

  {/* Company Extra Details */}
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      fontSize: "10px",
      width: "100%",
    }}
  >
    <div style={{ width: "33%" }}>CIN: {company?.GST_No}</div>
    <div style={{ width: "33%", textAlign: "center" }}></div>
    <div style={{ width: "33%", textAlign: "right" }}>
      <div>PAN: {company?.PAN_No}</div>
      <div>GSTIN: {company?.GST_No}</div>
    </div>
  </div>

  {/* Title */}
  <div className="text-center text-lg font-semibold mt-4">
   CHASSIS TRANSFER OUT
  </div>
</div>

  {/* Date & Chassis No. Block */}
  <div className="grid grid-cols-3 gap-4 px-10 pt-6 text-sm">
  <div>
    <span className="font-semibold">DATE:</span>{" "}
    {new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata" })}
  </div>
  <div>
    <span className="font-semibold">Time:</span>{" "}
    {new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // use true for AM/PM
    })}
  </div>
  <div>
    <span className="font-semibold">Chassis No.:</span> {formData?.ALOT_CHAS}
  </div>
</div>




  {/* Table with remaining details */}
  <div className="px-10 py-6">
    <table className="w-full border border-black text-sm">
      <tbody>

        <tr className="border-t border-black">
          <td className="font-semibold p-2 w-1/3 bg-gray-100">DOCUMENT NO.</td>
          <td className="p-2">{formData?.nextTrfNo}</td>
        </tr>
        <tr className="border-t border-black">
  <td className="font-semibold p-2 w-1/3 bg-gray-100">TRANSFER TO</td>
  <td className="p-2">
    {Branchoption?.find((b) => b.value === Number(formData?.location))?.label || formData?.location}
  </td>
</tr>

        
        <tr className="border-t border-black">
          <td className="font-semibold p-2 bg-gray-100">Model</td>
          <td className="p-2">{formData?.model}</td>
        </tr>
        <tr className="border-t border-black">
          <td className="font-semibold p-2 bg-gray-100">Color</td>
          <td className="p-2">{formData?.color}</td>
        </tr>
        <tr className="border-t border-black">
          <td className="font-semibold p-2 bg-gray-100">VIN</td>
          <td className="p-2">{formData?.vin}</td>
        </tr>
        <tr className="border-t border-black">
          <td className="font-semibold p-2 bg-gray-100">Engine No.</td>
          <td className="p-2">{formData?.engine}</td>
        </tr>
        <tr className="border-t border-black">
          <td className="font-semibold p-2 bg-gray-100">Driver Name</td>
          <td className="p-2">{formData?.driver}</td>
        </tr>
        <tr className="border-t border-b border-black">
          <td className="font-semibold p-2 bg-gray-100">Remark</td>
          <td className="p-2">{formData?.remark}</td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* Signatures */}
  <div className="px-10 pt-10 grid grid-cols-2 gap-10 text-sm">
    <div>
      <p className="mb-12">Receiver's Signature & Name:</p>
      <p className="border-t border-black pt-2 w-3/4 text-center">Receiver</p>
    </div>
    <div className="text-right">
      <p className="mb-12">Authorized By:</p>
      <p className="border-t border-black pt-2 w-3/4 ml-auto text-center">Authorized Signatory</p>
    </div>
  </div>

  {/* Footer Note */}
  <div className="text-xs text-center mt-6 px-10 italic">
    This is a system-generated delivery challan for internal transfer purposes only.
  </div>
</div>


    </div>
  );
}
