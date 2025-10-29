"use client";
import Iinput from "@/components/atoms/Iinput";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import Iselect from "@/components/atoms/Iselect";
import { useRouter } from "next/navigation";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import IUppercasIinput from "@/components/atoms/IUppercaseinput";
import HashloaderComponent from "@/components/Templates/hashloader";
import Acheckbox from "@/components/atoms/Checkbox";
import IXsTitle from "@/components/atoms/IxsTitle";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import miniLottieAnimation from "@/components/atoms/LottieAnimationNewVerified";
import LottieAnimationpending from "@/components/atoms/LottieAnimationpending";
import LottieAnimationReject from "@/components/atoms/LottieAnimationReject";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import Eselect from "@/components/atoms/Eselect";
import Einput from "@/components/atoms/Einput";
import { Checkbox } from "antd";
import { text } from "stream/consumers";
import { dark } from "@mui/material/styles/createPalette";
import SelectSearch from "@/components/atoms/Select";

const GeneralInfo = ({ DropDownData }) => {
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState(false);
  const [IsDialogBoxOpen, setIsDialogBoxOpen] = useState(false);
  const [CheckPan, setCheckPan] = useState(false);
  const [PanCard, setPanCard] = useState("");
  // const [CheckAddar, setCheckAddar] = useState("");
  const { formData, setFormData } = useFormData();
  
  // Extend the IcmMst type to include User_Remark
  type ExtendedIcmMst = typeof formData.IcmMst & {
    User_Remark?: string | null;
  };
  
  // Ensure formData.IcmMst is treated as ExtendedIcmMst
  const extendedIcmMst = formData.IcmMst as ExtendedIcmMst;
  const router = useRouter();
  const Title = [
    { value: "Mr.", label: "Mr." },
    { value: "Mrs.", label: "Mrs." },
    { value: "Miss", label: "Miss" },
    { value: "Smt.", label: "Smt." },
    { value: "Dr.", label: "Dr." },
    { value: "Prof.", label: "Prof." },
  ];
  const Relation = [
    { value: "So", label: "S/O" },
    { value: "Do", label: "D/O" },
    { value: "Wo", label: "W/O" },
  ];
  const CustomerType = [
    { value: "0", label: "Individual Customer" },
    { value: "1", label: "CSD Customer" },
    { value: "2", label: "Handicap Customer" },
    { value: "3", label: "Ambulance" },
    { value: "4", label: "Taxi" },
  ];

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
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

  const handlIinput = (name, value) => {
    setFormData((prevData) => {
      // Construct Permanent Address dynamically
      const address = prevData.IcmMst?.Ledg_Add2
        ? `${prevData.IcmMst.Ledg_Add2}, `
        : "";
      const village = name === "Village" ? value : prevData.IcmMst?.Village;
      const tehsil = name === "Teh_Code" ? value : prevData.IcmMst?.Teh_Code;
      // Combine fields to form the full address
      const permanentAddress = `${address}${village || ""}, ${tehsil || ""}`
        .replace(/,\s*,/g, ",")
        .trim();

      return {
        ...prevData,
        Created_by: user?.name,
        User_Id: user?.id,
        Loc_Code: user?.branch,
        IcmMst: {
          ...prevData.IcmMst,
          [name]: value,
        },
        IcmDtl: {
          ...prevData.IcmDtl,
          [name]: value,
        },
        BhatiaInv: {
          ...prevData.BhatiaInv,
          [name]: value,
          Place_of_Supply:
            name === "Stat_Code" ? value : prevData.BhatiaInv?.Place_of_Supply,
          MODEL_INV:
            name === "Modl_Code" ? value : prevData.BhatiaInv?.MODEL_INV,
          Financier:
            name === "Fin_Code" ? value : prevData.BhatiaInv?.Financier,
          Modl_Desc:
            name === "Veh_Desc" ? value : prevData.BhatiaInv?.Modl_Desc,
          VIN_INV: name === "VIN" ? value : prevData.BhatiaInv?.VIN_INV,
          Color: name === "Veh_Clr" ? value : prevData.BhatiaInv?.Color,
          Cust_Catg:
            name === "drpCustType" ? value : prevData.BhatiaInv?.Cust_Catg,
          Param_Address: permanentAddress, // Automatically update Param_Address
        },
        ExchVeh: {
          ...prevData.ExchVeh,
          [name]: value,
        },
        BHATIAEW: {
          ...prevData.BHATIAEW,
          [name]: value,
        },
      };
    });
  };

  const CheckPanCard = async () => {

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const panNumber = formData.IcmMst?.Pan_No;

    if (!formData.IcmMst?.Pan_No) {
      Swal.fire({
        icon: "info",
        title: "Please Fill PAN Number",
        text: "",
      });
      return;
    }

    if (!panRegex.test(panNumber)) {
      Swal.fire({
        icon: "error",
        title: "Invalid PAN Number",
        text: "Please enter a valid PAN number",
      });
      return;
    }

    try {

      // const result = await axios.post(
      //   `https://erp.autovyn.com/backend/panAndAdharApi/validate`,
      //   {
      //     value: panNumber,
      //     option: "10",
      //   },
      //   {
      //     headers: {
      //       compcode: user?.Comp_Code,
      //     },
      //   }
      // );
      const result = {
        "data": {
          "code": 200,
          "timestamp": 1742464182448,
          "transaction_id": "1fc99355-7f34-46b0-bea6-2fec4addfa0b",
          "data": {
            "@entity": "in.co.sandbox.kyc.pan_verification.response",
            "pan": "CGPPN5816C",
            "status": "valid",
            "remarks": null,
            "name_as_per_pan_match": false,
            "date_of_birth_match": false,
            "category": "individual",
            "aadhaar_seeding_status": "y"
          }
        },
        "status": 200,
        "statusText": "",
        "headers": {
          "content-type": "application/json; charset=utf-8"
        },
        "config": {
          "transitional": {
            "silentJSONParsing": true,
            "forcedJSONParsing": true,
            "clarifyTimeoutError": false
          },
          "adapter": [
            "xhr",
            "http",
            "fetch"
          ],
          "transformRequest": [
            null
          ],
          "transformResponse": [
            null
          ],
          "timeout": 0,
          "xsrfCookieName": "XSRF-TOKEN",
          "xsrfHeaderName": "X-XSRF-TOKEN",
          "maxContentLength": -1,
          "maxBodyLength": -1,
          "env": {},
          "headers": {
            "Accept": "application/json, text/plain, */*",
            "Content-Type": "application/json",
            "compcode": "STEST-23"
          },
          "method": "post",
          "url": "https://erp.autovyn.com/backend/panAndAdharApi/validate",
          "data": "{\"value\":\"CGPPN5816C\",\"option\":\"10\"}"
        },
        "request": {}
      }
      console.log(result, "akaakak");
      if (result?.data?.data?.aadhaar_seeding_status?.toUpperCase() == "N") {
        setCheckPan(true);
        setPanCard(result?.data?.data.pan)
      } else if (result?.data?.data?.aadhaar_seeding_status?.toUpperCase() == "Y") {
        setCheckPan(false);
      } else {
        Swal.fire({
          icon: "error",
          title: "Service Not Available",
          text: "Currently Services are not Available",
        });
        return;
      }
      setIsDialogBoxOpen(true);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (error?.response?.data?.Message) {
        Swal.fire({
          icon: "error",
          title: "Service Not Available",
          text: "Currently Services are not Available",
        });
        return;
      }
      return [];
    }
  };

  const CloseModel = async () => {
    setIsDialogBoxOpen(false);
  };

 

  const [bgColor, setBgColor] = useState("#d8e896"); 
  const [bgColor1, setBgColor1] = useState("#fff6cc"); 
  useEffect(() => {
    const updateBgColor = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setBgColor(isDark ? "#26325d" : "#d8e896");
      setBgColor1(isDark ? "#26325d" : "#fff6cc");
    };
  
    // Initial check
    updateBgColor();
  
    // Watch for changes in class attribute
    const observer = new MutationObserver(updateBgColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  
    // Cleanup
    return () => observer.disconnect();
  }, []);
  



  return (

    // <div className="grid grid-cols-12  gap-x-2 max-h-[500px] overflow-y-auto  ">
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Customer Name : "} />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="drpTitle"
    //       handleInputChange={handlIinput}
    //       option={Title}
    //       initialValue={formData.IcmMst?.drpTitle?.toString()}
    //     />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Ledg_Name"
    //       value={formData.IcmMst?.Ledg_Name}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="drpTitl"
    //       handleInputChange={handlIinput}
    //       option={Relation}
    //       initialValue={formData.IcmMst?.drpTitl?.toString()}
    //     />
    //   </div>

    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Ledg_Add1"
    //       value={formData.IcmMst?.Ledg_Add1}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Address : "} />
    //   </div>
    //   <div className="lg:col-span-10 md:col-span-12 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Ledg_Add2"
    //       value={formData.IcmMst?.Ledg_Add2}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Village : "} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Village"
    //       value={formData.IcmMst?.Village}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"District : "} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Dist_Code"
    //       initialValue={formData.IcmMst?.Dist_Code}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.SALE_CUST_DISTRICT}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Tehsil : "} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Teh_Code"
    //       initialValue={formData.IcmMst?.Teh_Code}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.SALE_CUST_TEHSIL}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"State : "} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Stat_Code"
    //       initialValue={formData.IcmMst?.Stat_Code}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.SALE_CUST_STATE}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Mobile No. : "} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Ph1"
    //       value={formData.IcmMst?.Ph1}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"E-Mail : "} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Email_Id"
    //       value={formData.IcmMst?.Email_Id}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Cust Type : "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="drpCustType"
    //       initialValue={formData.IcmMst?.drpCustType}
    //       handleInputChange={handlIinput}
    //       option={CustomerType}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"MSSF-ID : "} />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="MSSF_Id"
    //       value={formData.IcmMst?.MSSF_Id}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Pin-Code : "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Pin_Code"
    //       value={formData.IcmMst?.Pin_Code}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Aadhar : "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Aadhar_No"
    //       value={formData.IcmMst?.Aadhar_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Pan No : "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="Pan_No"
    //       value={formData.IcmMst?.Pan_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <EButton
    //       className="mr-1 mb-1 w-full"
    //       variant={"update"}
    //       onClick={CheckPanCard}
    //     >
    //       check
    //     </EButton>
    //   </div>
    //   {/* <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Pan No : "} />
    //   </div> */}
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Acheckbox
    //       name="FORM16"
    //       value={CheckPan == true ? true : false}
    //       handleInputChange={handlIinput}
    //       label="Verify Aadhar"
    //       disabled
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"GST No : "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="GST_No"
    //       value={formData.IcmMst?.GST_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Loan Type: "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Pymt_Mode"
    //       initialValue={formData.IcmMst?.Pymt_Mode}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.LOAN_TYPE}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Financier (in DMS): "} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <IUppercasIinput
    //       type="text"
    //       name="DMS_FINANCIER"
    //       value={formData.IcmMst?.DMS_FINANCIER}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Financier: "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Fin_Code"
    //       initialValue={formData.IcmMst?.Fin_Code}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.SALE_FINANCIER}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Br.: "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="Br_Code"
    //       initialValue={formData.IcmMst?.Br_Code}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.SALE_CUST_DISTRICT}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Fin DO Amt.: "} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="DO_AMT"
    //       value={formData.IcmMst?.DO_AMT}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   {/* <div className="lg:col-span-2 md:col-span-6 col-span-1">
    //     <Acheckbox
    //       name={"GSTINC"}
    //       label={"pymt recd"}
    //       value={formData.TvIcmDtl?.GSTINC}
    //       handleInputChange={handlIinput}
    //     />
    //   </div> */}
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"PF Charges: "} />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="number"
    //       name="PF_Charges"
    //       value={formData.IcmMst?.PF_Charges}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Fin. Pymt. Recd:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="number"
    //       name="DO_pymt_Recd"
    //       value={formData.IcmMst?.DO_pymt_Recd}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-3 md:col-span-6 col-span-12">
    //     <Acheckbox
    //       name={"GSTINC"}
    //       label={"pymt recd"}
    //       value={formData.TvIcmDtl?.GSTINC}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Fin. DO No.:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Fin_Dono"
    //       value={formData.IcmMst?.Fin_Dono}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"PO No.:"} />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="PO_No"
    //       value={formData.IcmMst?.PO_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>

    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"PO Amount:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="number"
    //       name="PO_Amt"
    //       value={formData.IcmMst?.PO_Amt}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-3 md:col-span-6 col-span-12">
    //     <Acheckbox
    //       name={"GSTINC"}
    //       label={"pymt recd"}
    //       value={formData.TvIcmDtl?.GSTINC}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"PO Date:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="date"
    //       name="PO_Date"
    //       value={formData.IcmMst?.PO_Date}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
    //     <Acheckbox
    //       name={"GSTINC"}
    //       label={"Dual Tone"}
    //       value={formData.TvIcmDtl?.GSTINC}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"VIN no.:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="VIN"
    //       value={formData.IcmMst?.VIN}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>

    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Chassis no.:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Chas_No"
    //       value={formData.IcmMst?.Chas_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Engine no.:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Engn_No"
    //       value={formData.IcmMst?.Engn_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Key no.:"} />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Key_No"
    //       value={formData.IcmMst?.Key_No}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Veh. Group:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Modl_Grp"
    //       value={formData.IcmMst?.Modl_Grp}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Veh. Code:"} />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Modl_Code"
    //       value={formData.IcmMst?.Modl_Code}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>

    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Veh. Color:"} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Veh_Clr"
    //       value={formData.IcmMst?.Veh_Clr}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>

    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"Model Desc.:"} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="Veh_Desc"
    //       value={formData.IcmMst?.Veh_Desc}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"DMS DSE:"} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="DMS_DSE"
    //       value={formData.IcmMst?.DMS_DSE}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"ERP DSE:"} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="ERP_DSE"
    //       initialValue={formData.IcmMst?.ERP_DSE}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.DSE}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-6 col-span-12">
    //     <IXsTitle text={"DMS TL:"} />
    //   </div>
    //   <div className="lg:col-span-4 md:col-span-6 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="DMS_TL"
    //       value={formData.IcmMst?.DMS_TL}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-1 md:col-span-6 col-span-12">
    //     <IXsTitle text={"ERP TL:"} />
    //   </div>
    //   <div className="lg:col-span-5 md:col-span-6 col-span-12">
    //     <Iselect
    //       name="ERP_TL"
    //       initialValue={formData.IcmMst?.ERP_TL}
    //       handleInputChange={handlIinput}
    //       option={DropDownData?.TL}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-2 col-span-12">
    //     <IXsTitle text={"User Remark:"} />
    //   </div>
    //   <div className="lg:col-span-10 md:col-span-10 col-span-12">
    //     <Iinput
    //       type="text"
    //       name="User_Remark"
    //       value={formData.IcmMst?.User_Remark}
    //       handleInputChange={handlIinput}
    //     />
    //   </div>
    //   <div className="lg:col-span-2 md:col-span-2 col-span-12">
    //     <IXsTitle text={"Check Pan Card:"} />
    //   </div>

    //   <Dialog open={IsDialogBoxOpen} onOpenChange={setIsDialogBoxOpen}>
    //     <DialogContent
    //       className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px] rounded-xl shadow-lg p-6"
    //       style={{ overflow: "hidden" }}
    //     >
    //       <DialogHeader>
    //         <DialogTitle className="text-center text-2xl font-extrabold text-gray-800 dark:text-white">
    //           CHECK PAN NUMBER
    //         </DialogTitle>
    //         <hr className="mt-2 border-gray-300 dark:border-gray-700" />

    //         <DialogDescription>
    //         <div className="grid grid-cols-12 text-lg gap-4 mt-4">
    //             <div className="col-span-12">
    //               <div className="flex items-center justify-center gap-2 font-semibold text-base uppercase">
    //                 <span className="text-gray-700 dark:text-gray-200">
    //                   PAN CARD NO: 
    //                 </span>
    //                 <span
    //                   className={`font-bold text-lg ${
    //                     CheckPan == true ? "text-green" : "text-exit"
    //                   }`}
    //                 >
    //                   {PanCard}
    //                 </span>
    //               </div>
    //             </div>
    //           </div>

    //           {/* PAN Number Display */}
    //           <div className="grid grid-cols-12 text-lg mt-4">
    //             <div className="col-span-12">
    //               <div className="flex items-center justify-center font-semibold text-base uppercase">
    //                 <span className="text-gray-700 dark:text-gray-200">
    //                   YOUR PAN NUMBER AND AADHAR CARD NUMBER IS&nbsp;
    //                 </span>
    //                 {CheckPan ? (
    //                   // <LottieAnimation/>
    //                   <span
    //                   className={`font-bold text-lg text-green`}
    //                 >
    //                  LINKED
    //                 </span>
    //                 ) : (
    //                   <div className="inline-flex items-center gap-0">
    //                       <span
    //                   className={`font-bold text-lg text-exit`}
    //                 >
    //                   NOT LINKED
    //                 </span>
    //                   </div>
    //                 )}
    //               </div>
    //             </div>
    //           </div>

    //           {/* Aadhar Linking Status */}
    //           {/* <div className="grid grid-cols-12 text-lg gap-4 mt-4">
    //             <div className="col-span-12">
    //               <div className="flex items-center justify-center gap-2 font-semibold text-base uppercase">
    //                 <span className="text-gray-700 dark:text-gray-200">
    //                   AADHAR CARD LINKED?
    //                 </span>
    //                 <span
    //                   className={`font-bold text-lg ${
    //                     CheckAddar === "YES" ? "text-green" : "text-exit"
    //                   }`}
    //                 >
    //                   {CheckAddar}
    //                 </span>
    //               </div>
    //             </div>
    //           </div> */}

    //           {/* Centered Button */}
    //           <div className="grid grid-cols-12 mt-6">
    //             <div className="col-span-12 flex justify-center">
    //               <EButton
    //                 variant="update"
    //                 onClick={CloseModel}
    //                 className="shadow-md px-12"
    //               >
    //                 OK
    //               </EButton>
    //             </div>
    //           </div>
    //         </DialogDescription>
    //       </DialogHeader>
    //     </DialogContent>
    //   </Dialog>

    //   <HashloaderComponent isLoading={isLoading} />
    // </div>


    <div className="max-h-[570px] overflow-y-auto">
      {/* Customer Details Section */}
      <div className="grid grid-cols-12">
        <div className="col-span-12 md:col-span-12">
          <div className="relative border border-dark dark:border-white rounded mt-3">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Customer Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">
              <div className="col-span-12 md:col-span-2">
                <Eselect
                  title={"Title"}
                  name="drpTitle"
                  handleInputChange={handlIinput}
                  option={Title}
                  initialValue={formData.IcmMst?.drpTitle?.toString()}
                  style={{ backgroundColor: bgColor , opacity: 0.7}}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Ledg_Name"
                  title="Customer Name"
                  value={formData.IcmMst?.Ledg_Name}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
              <div className="col-span-12 md:col-span-2">
                <Eselect
                  title={"Relation"}
                  name="drpTitl"
                  handleInputChange={handlIinput}
                  option={Relation}
                  initialValue={formData.IcmMst?.drpTitl?.toString()}
                  style={{ backgroundColor: bgColor , opacity: 0.7}}
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Ledg_Add1"
                  title="Father/Husband Name"
                  value={formData.IcmMst?.Ledg_Add1}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <Einput
                  type="text"
                  name="Ledg_Add2"
                  title="Address"
                  value={formData.IcmMst?.Ledg_Add2}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <Einput
                  type="text"
                  name="Village"
                  title="City"
                  value={formData.IcmMst?.Village}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
              {/* <div className="col-span-12 md:col-span-2">
                <Eselect
                  title={"Tehsil"}
                  name="Teh_Code"
                  initialValue={formData.IcmMst?.Teh_Code}
                  handleInputChange={handlIinput}
                  option={DropDownData?.SALE_CUST_TEHSIL}
                  // className={"bg-[#d8e896] opacity-70"}
                 style={{ backgroundColor: bgColor , opacity: 0.7}}
                />
              </div> */}
              <div className="col-span-12 md:col-span-2">
                <Eselect
                  title={"District"}
                  name="Dist_Code"
                  initialValue={formData.IcmMst?.Dist_Code}
                  handleInputChange={handlIinput}
                  option={DropDownData?.SALE_CUST_DISTRICT}
                  // className={"bg-[#d8e896] opacity-70"}
                 style={{ backgroundColor: bgColor , opacity: 0.7}}
                />
              </div>
              <div className="col-span-12 md:col-span-2">
                <Eselect
                  title={"State"}
                  name="Stat_Code"
                  initialValue={formData.IcmMst?.Stat_Code}
                  handleInputChange={handlIinput}
                  option={DropDownData?.SALE_CUST_STATE}
                  // className={"bg-[#d8e896] opacity-70"}
                 style={{ backgroundColor: bgColor , opacity: 0.7}}
                />
              </div>
              <div className="col-span-12 md:col-span-2">
                <Einput
                  type="text"
                  name="Ph1"
                  title="Mobile No."
                  value={formData.IcmMst?.Ph1}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
              <div className="col-span-12 md:col-span-6">
                <Einput
                  type="text"
                  name="Email_Id"
                  title="E-Mail"
                  value={formData.IcmMst?.Email_Id}
                  handleInputChange={handlIinput}
                  className={"bg-[#d8e896] opacity-70"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Sales Team Details Section */}
      <div className="grid grid-cols-12 mt-2">
        <div className="col-span-12 md:col-span-12">
          <div className="relative border border-dark dark:border-white rounded mt-2">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Sales Team Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">
              <div className="col-span-12 md:col-span-3">
                <Einput
                  type="text"
                  name="DMS_DSE"
                  title="DMS DSE"
                  value={formData.IcmMst?.DMS_DSE}
                  handleInputChange={handlIinput}
                  // style={{ backgroundColor: "#fff6cc", opacity: 0.7 }}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-3">
                {/* <Eselect
                  title="ERP DSE"
                  name="ERP_DSE"
                  initialValue={formData.IcmMst?.ERP_DSE}
                  handleInputChange={handlIinput}
                  option={DropDownData?.DSE}
                /> */}
                <SelectSearch
                  name="ERP_DSE"
                  title="ERP DSE"
                  selectedValue={formData.IcmMst?.ERP_DSE?.toString()}
                  handleInputChange={handlIinput}
                  options={DropDownData?.DSE}
                  className="h-8 -mt-4"
                />
              </div>
              <div className="col-span-12 md:col-span-3">
                <Einput
                  type="text"
                  name="DMS_TL"
                  title="DMS TL"
                  value={formData.IcmMst?.DMS_TL}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-3">
                {/* <Eselect
                  title={"ERP TL"}
                  name="ERP_TL"
                  initialValue={formData.IcmMst?.ERP_TL}
                  handleInputChange={handlIinput}
                  option={DropDownData?.TL}
                /> */}
                <SelectSearch
                  name="ERP_TL"
                  title="ERP TL"
                  selectedValue={formData.IcmMst?.ERP_TL?.toString()}
                  handleInputChange={handlIinput}
                  options={DropDownData?.TL}
                  className="h-8 -mt-4"
                />
              </div>
              <div className="col-span-12 md:col-span-12">
                <Einput
                  type="text"
                  name="User_Remark"
                  title="User Remark"
                  value={formData.IcmMst?.User_Remark}
                  handleInputChange={handlIinput}
                />
              </div>
              <div className="lg:col-span-2 md:col-span-2 col-span-12">
                <IXsTitle text={"Check Pan Card:"} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Identification Details Section */}
      <div className="grid grid-cols-12 mt-2 gap-x-4">
        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2">
            <div className="absolute -mt-3 left-4  bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Identification Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">
              <div className="col-span-12 md:col-span-4">
                <Eselect
                  title={"Customer Type"}
                  name="drpCustType"
                  initialValue={formData.IcmMst?.drpCustType}
                  handleInputChange={handlIinput}
                  option={CustomerType}
                  // className="bg-[#fff6cc] opacity-70"
                  // style={{ backgroundColor: "#fff6cc", opacity: 0.7 }}
                  style={{ backgroundColor: bgColor1 , opacity: 0.7}}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="MSSF_Id"
                  title="MSSF-Id"
                  value={formData.IcmMst?.MSSF_Id}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Pin_Code"
                  title="Pin-Code"
                  value={formData.IcmMst?.Pin_Code}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Aadhar_No"
                  title="Aadhar No"
                  value={formData.IcmMst?.Aadhar_No}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Pan_No"
                  title="Pan No"
                  value={formData.IcmMst?.Pan_No}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <EButton
                  className="mt-6 w-full"
                  variant={"update"}
                  onClick={CheckPanCard}
                >
                  check
                </EButton>
              </div>
              {/* <div className="col-span-12 md:col-span-1">
                <Acheckbox
                  name="FORM16"
                  value={CheckPan == true ? true : false}
                  handleInputChange={handlIinput}
                  label="Verify Aadhar"
                  disabled
                />
              </div> */}

              <div className="col-span-12 md:col-span-4 mt-3">
                <label
                  htmlFor="FORM16"
                  onClick={() =>
                    handlIinput(
                      "FORM16",
                      CheckPan == true ? true : false
                    )
                  }
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#fff6cc] ${CheckPan == true ? true : false
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                    } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!CheckPan == true ? true : false}
                    className=""
                    name="FORM16"
                    onChange={() =>
                      handlIinput(
                        "FORM16",
                        CheckPan == true ? true : false
                      )
                    }
                    disabled
                  />
                  Verify Aadhar
                </label>
              </div>
              <div className="col-span-12 md:col-span-8">
                <Einput
                  type="text"
                  name="GST_No"
                  title="GST No"
                  value={formData.IcmMst?.GST_No}
                  handleInputChange={handlIinput}
                  className="bg-[#fff6cc] opacity-70"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Details Section */}
        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Vehicle Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="VIN"
                  title="VIN No."
                  value={formData.IcmMst?.VIN}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Chas_No"
                  title="Chassis No."
                  value={formData.IcmMst?.Chas_No}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Engn_No"
                  title="Engine No."
                  value={formData.IcmMst?.Engn_No}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Key_No"
                  title="Key No."
                  value={formData.IcmMst?.Key_No}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Modl_Grp"
                  title="Veh. Group"
                  value={formData.IcmMst?.Modl_Grp}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Modl_Code"
                  title="Veh. Code"
                  value={formData.IcmMst?.Modl_Code}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Veh_Clr"
                  title="Veh. Color"
                  value={formData.IcmMst?.Veh_Clr}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
              <div className="col-span-12 md:col-span-8">
                <Einput
                  type="text"
                  name="Veh_Desc"
                  title="Model Desc."
                  value={formData.IcmMst?.Veh_Desc}
                  handleInputChange={handlIinput}
                  className="bg-[#d8e896] opacity-70"

                />
              </div>
            </div>
          </div>
        </div>


      </div>



      {/* Finance Details Section */}
      {/* PO Details */}
      <div className="grid grid-cols-12 mt-2 gap-x-4">

        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Finance Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">
              <div className="col-span-12 md:col-span-4">
                <Eselect
                  title={"Loan Type"}
                  name="Pymt_Mode"
                  initialValue={formData.IcmMst?.Pymt_Mode}
                  handleInputChange={handlIinput}
                  option={DropDownData?.LOAN_TYPE}
                />

              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="DMS_FINANCIER"
                  title="Financier (in DMS)"
                  value={formData.IcmMst?.DMS_FINANCIER}
                  handleInputChange={handlIinput}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Eselect
                  title={"Financier/HP"}
                  name="Fin_Code"
                  initialValue={formData.IcmMst?.Fin_Code}
                  handleInputChange={handlIinput}
                  option={DropDownData?.SALE_FINANCIER}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Eselect
                  title={"BR."}
                  name="Br_Code"
                  initialValue={formData.IcmMst?.Br_Code}
                  handleInputChange={handlIinput}
                  option={DropDownData?.SALE_CUST_DISTRICT}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="DO_AMT"
                  title="Fin DO Amt."
                  value={formData.IcmMst?.DO_AMT}
                  handleInputChange={handlIinput}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="number"
                  name="PF_Charges"
                  title="PF Charges"
                  value={formData.IcmMst?.PF_Charges}
                  handleInputChange={handlIinput}

                />
              </div>

              <div className="col-span-12 md:col-span-4 mt-3">
                <label
                  htmlFor="GSTINC"
                  onClick={() =>
                    handlIinput(
                      "GSTINC",
                      !formData?.TvIcmDtl?.GSTINC
                    )
                  }
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${formData?.TvIcmDtl?.GSTINC
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                    } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData?.TvIcmDtl?.GSTINC}
                    className=""
                    name="GSTINC"
                    onChange={() =>
                      handlIinput(
                        "GSTINC",
                        !formData?.TvIcmDtl?.GSTINC
                      )
                    }
                  />
                  pymt recd
                </label>
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="number"
                  name="DO_pymt_Recd"
                  title="Fin. Pymt. Recd"
                  value={formData.IcmMst?.DO_pymt_Recd}
                  handleInputChange={handlIinput}

                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="text"
                  name="Fin_Dono"
                  title="Fin. DO No."
                  value={formData.IcmMst?.Fin_Dono}
                  handleInputChange={handlIinput}

                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              PO Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 py-3 px-3">


              <div className="col-span-12 md:col-span-12">
                <Einput
                  type="text"
                  name="PO_No"
                  title="PO No."
                  value={formData.IcmMst?.PO_No}
                  handleInputChange={handlIinput}

                />
              </div>
              <div className="col-span-12 md:col-span-12">
                <Einput
                  type="number"
                  name="PO_Amt"
                  title="PO Amount"
                  value={formData.IcmMst?.PO_Amt}
                  handleInputChange={handlIinput}
                />
              </div>

              <div className="col-span-12 md:col-span-4 mt-3">
                <label
                  htmlFor="GSTINC"
                  onClick={() =>
                    handlIinput(
                      "GSTINC",
                      !formData?.TvIcmDtl?.GSTINC
                    )
                  }
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${formData?.TvIcmDtl?.GSTINC
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                    } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData?.TvIcmDtl?.GSTINC}
                    className=""
                    name="GSTINC"
                    onChange={() =>
                      handlIinput(
                        "GSTINC",
                        !formData?.TvIcmDtl?.GSTINC
                      )
                    }
                  />
                  pymt recd
                </label>
              </div>

              <div className="col-span-12 md:col-span-4">
                <Einput
                  type="date"
                  name="PO_Date"
                  title="PO Date"
                  value={formData.IcmMst?.PO_Date}
                  handleInputChange={handlIinput}
                />
              </div>
              {/* <div className="col-span-12 md:col-span-4 mt-3">
                <Acheckbox
                  name={"GSTINC"}
                  label={"Dual Tone"}
                  value={formData.TvIcmDtl?.GSTINC}
                  handleInputChange={handlIinput}
                />
              </div> */}

              <div className="col-span-12 md:col-span-4 mt-5">
                <label
                  htmlFor="GSTINC"
                  onClick={() =>
                    handlIinput(
                      "GSTINC",
                      !formData?.TvIcmDtl?.GSTINC
                    )
                  }
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  ${formData?.TvIcmDtl?.GSTINC
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                    } h-7 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData?.TvIcmDtl?.GSTINC}
                    className=""
                    name="GSTINC"
                    onChange={() =>
                      handlIinput(
                        "GSTINC",
                        !formData?.TvIcmDtl?.GSTINC
                      )
                    }
                  />
                  Dual Tone
                </label>
              </div>

            </div>
          </div>
        </div>
      </div>






      {/* Pan Card Check Dialog */}
      <Dialog open={IsDialogBoxOpen} onOpenChange={setIsDialogBoxOpen}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px] rounded-xl shadow-lg p-6"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-extrabold text-gray-800 dark:text-white">
              CHECK PAN NUMBER
            </DialogTitle>
            <hr className="mt-2 border-gray-300 dark:border-gray-700" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 mt-4">
                <div className="col-span-12">
                  <div className="flex items-center justify-center gap-2 font-semibold text-base uppercase">
                    <span className="text-gray-700 dark:text-gray-200">
                      PAN CARD NO:
                    </span>
                    <span
                      className={`font-bold text-lg ${CheckPan == true ? "text-green" : "text-exit"
                        }`}
                    >
                      {PanCard}
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 text-lg mt-4">
                <div className="col-span-12">
                  <div className="flex items-center justify-center font-semibold text-base uppercase">
                    <span className="text-gray-700 dark:text-gray-200">
                      YOUR PAN NUMBER AND AADHAR CARD NUMBER IS&nbsp;
                    </span>
                    {CheckPan ? (
                      <span className="font-bold text-lg text-green">LINKED</span>
                    ) : (
                      <span className="font-bold text-lg text-exit">NOT LINKED</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 mt-6">
                <div className="col-span-12 flex justify-center">
                  <EButton
                    variant="update"
                    onClick={CloseModel}
                    className="shadow-md px-12"
                  >
                    OK
                  </EButton>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>



  );
};

export default GeneralInfo;
