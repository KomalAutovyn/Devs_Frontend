"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import EUppercaseinput from "@/components/atoms/EUppercaseinput";
import { EButton } from "@/components/atoms/Ebutton";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import FileViewer from "@/components/atoms/Fileviewer";
import ImageAntd from "@/components/atoms/imageAntd";
const Customerform = ({ Dse }) => {
  const { formData, setFormData } = useFormData();
  const [city, setCity] = useState([]);
  const [state, setState] = useState([]);
  const [lonetype, setLonetype] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [custcode, setCustcode] = useState([]);
  const [designation, setDesignation] = useState([]);
  const [dse, setDse] = useState([]);
  const [SaleBook, setSaleBook] = useState([]);
  const [errors, setErrors] = useState({});
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [imageSrc, setImageSrc] = useState<(string | null)[]>(
    Array(4).fill(null)
  );
  const [formData1, setFormData1] = useState({
    images: [],
  });
  const [imageFiles, setImageFiles] = useState<(File | null)[]>(
    Array(4).fill(null)
  );
  const user = useCurrentUser();
  const SaleType = [
    { value: "Scrap", label: "Scrap" },
    { value: "Customer", label: "Retail to Customer" },
    { value: "Broker", label: "Retail to Broker" },
  ];
  const Yn = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  // const handleFileChange = (
  //   event: React.ChangeEvent<HTMLInputElement>,
  //   index: number
  // ) => {
  //   const file = event.target.files?.[0];
  //   if (file) {
  //     const newImageFiles = [...imageFiles];
  //     newImageFiles[index] = file;
  //     setImageFiles(newImageFiles);

  //     const reader = new FileReader();
  //     reader.onload = (e) => {
  //       const newImageSrc = [...imageSrc];
  //       newImageSrc[index] = e.target?.result as string;
  //       setImageSrc(newImageSrc);
  //     };

  //     if (file.type.startsWith("image/")) {
  //       reader.readAsDataURL(file);
  //     } else if (file.type === "application/pdf") {
  //       const newImageSrc = [...imageSrc];
  //       newImageSrc[index] = URL.createObjectURL(file);
  //       setImageSrc(newImageSrc);
  //     }
  //   }
  // };

  // useEffect(() => {
  //   if (formData1?.images) {
  //     const initialImageSrc = Array(6).fill(null);
  //     formData1.images.forEach((image) => {
  //       if (image.path) {
  //         initialImageSrc[
  //           image.SRNO - 1
  //         ] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
  //       }
  //     });
  //     setImageSrc(initialImageSrc);
  //   }
  // }, [formData1?.images]);

  // useEffect(() => {
  //   setFormData1((prevRow) => ({
  //     ...prevRow,
  //     ImgSourseArray: imageFiles,
  //   }));
  // }, [imageFiles, setFormData1]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem("formData");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const dropdowndata = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Tvicm/findMasters`,
      {
        multi_loc: user?.branch,
        DMSMode:user?.Deal.includes("2.1.2") ? true: false,
        SaleTab: true,
        VEHREGNO: formData?.TvIcmMst?.VEHREGNO,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(result.data,'result.data?.DMS_SALE_INV')
    setSaleBook(result.data.data.SaleBook[0]);
    setCity(result.data.data.SALE_CUST_CITY);
    setState(result.data.data.SALE_CUST_STATE);
    setLonetype(result.data.data.SALE_FIN_TYPE);
    setFinancer(result.data.data.SALE_FINANCIER);
    setCustcode(result.data.data.SALE_CUST_CODE[0]);
    setDesignation(result.data.data.SALE_EXEC_DESG[0]);
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        DMS_SALE_INV: result.data?.data?.DMS_SALE_INV
          ? result.data?.data?.DMS_SALE_INV
          : "",
      },
    }));
  };
  useEffect(() => {
    console.log(formData.ImgSourseArray,'ImgSourseArray')
  }, [formData]);
  // const dsename = async () => {
  //   try {
  //     if (formData.TvIcmMst?.SALE_EXEC_DESG != null) {
  //       const result = await axios.post(
  //         `${process.env.NEXT_PUBLIC_URL}/Tvicm/findEmployee`,
  //         {
  //           multi_loc: user?.branch,
  //           EMPLOYEEDESIGNATION: formData.TvIcmMst?.SALE_EXEC_DESG,
  //         },
  //         {
  //           headers: {
  //             compcode: user?.Comp_Code,name:user?.name,
  //           },
  //         }
  //       );
  //       if (formData.TvIcmMst.SALE_EXEC_DESG == null) {
  //         setDse([]);
  //       } else {
  //         setDse(result.data.data);
  //       }
  //     }
  //   } catch (error) {
  //     console.error("Error fetching employee data:", error);
  //   }
  // };

  useEffect(() => {
    dropdowndata();
  }, []);

  // useEffect(() => {
  //   dsename();
  // }, [formData.TvIcmMst?.SALE_EXEC_DESG]);

  const NetFinAmt = () => {
    const finDoAmt = parseFloat(formData.TvIcmDtl?.FIN_DO_AMT || 0);
    const finPfChrg = parseFloat(formData.TvIcmDtl?.FIN_PF_CHRG || 0);
    handleinput("NET_FIN_AMT", (finDoAmt - finPfChrg).toFixed(2));
  };

  useEffect(() => {
    NetFinAmt();
  }, [formData.TvIcmDtl?.FIN_DO_AMT, formData.TvIcmDtl?.FIN_PF_CHRG]);

  useEffect(() => {
    forcustid();
  }, [formData.TvIcmMst.SALE_CUST_CODE]);

  const forcustid = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/GetLedgerDataManual`,
        {
          multi_loc: user?.branch,
          SALE_CUST_CODE: formData.TvIcmMst?.SALE_CUST_CODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "resut customer");
      setFormData((prevData) => ({
        ...prevData,
        LedgStateCheck: result.data?.b[0][0].State_Code == 0 ? 1 : 0,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          SALE_CUST_GST: result.data?.b[0][0].GST_No
            ? result.data?.b[0][0].GST_No
            : formData.TvIcmMst?.SALE_CUST_GST,
          SALE_CUST_STATE: result.data?.b[0][0].State_Code
            ? result.data?.b[0][0].State_Code
            : formData.TvIcmMst?.SALE_CUST_STATE,
          SALE_CUST_ADD: result.data?.b[0][0].Ledg_Add1
            ? result.data?.b[0][0].Ledg_Add1
            : formData.TvIcmMst?.SALE_CUST_ADD,
          SALE_CUST_PAN: result.data?.b[0][0].Ledg_Pan
            ? result.data?.b[0][0].Ledg_Pan
            : formData.TvIcmMst?.SALE_CUST_PAN,
          SALE_CUST_MOB: result.data?.b[0][0].Ledg_Ph1
            ? result.data?.b[0][0].Ledg_Ph1
            : formData.TvIcmMst.SALE_CUST_MOB,
          SALE_CUST_CITY: result.data?.b[0][0].Teh_Code
            ? result.data?.b[0][0].Teh_Code
            : formData.TvIcmMst?.SALE_CUST_CITY,
          SALE_CUST_PINCD: result.data?.b[0][0].Ledg_PIN
            ? result.data?.b[0][0].Ledg_PIN
            : formData.TvIcmMst?.SALE_CUST_PINCD,
        },
      }));
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const validatePinCode = (value) => {
    const regex = /^[1-9][0-9]{5}$/;
    return regex.test(value);
  };

  const validatePanCard = (value) => {
    const regex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
    return regex.test(value);
  };

  const validateGST = (value) => {
    const regex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[0-9]{1}[A-Z]{1}[0-9A-Z]{1}$/;
    return regex.test(value);
  };
  const handleInputChange = (name, value) => {
    handleinput(name, value);
    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "SALE_CUST_MOB") {
      isValid = validateMobile(value);
    } else if (name === "SALE_CUST_PINCD") {
      isValid = validatePinCode(value);
    } else if (name === "SALE_CUST_PAN") {
      isValid = validatePanCard(value);
    } else if (name === "SALE_CUST_GST") {
      isValid = validateGST(value);
    }
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true, // Set error to true if value is empty and true if value is not empty and invalid
    }));
  };
  const router = useRouter();
  const goToLedg1 = () => {
    const url = `/autovyn/account/LedgMaster/LedgNew?TvIcmFlag=2`;
    router.push(url);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };
  const handleModalOkNot = () => {
    setIsModalVisible(true);
  };
  const handleModalOk1 = () => {
    setIsModalVisible1(false);
  };
  const handleModalOkNot1 = () => {
    setIsModalVisible1(true);
  };
  return (
    <div className="grid grid-cols-12 gap-x-2 ">
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Eselect
          title="Sale Book"
          name="SALE_BOOK"
          redlabel="*"
          handleInputChange={handleinput}
          option={SaleBook}
          initialValue={formData.TvIcmMst?.SALE_BOOK}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>

      {formData?.clickedondelivered && (
        <div className="lg:col-span-3 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="TV Invoice No"
            name="TV_SALE_INV"
            value={formData.TvIcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
      )}
      {user?.Deal.includes("2.1.2") && (
        <div className="lg:col-span-3 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="DMS Ref Invoice No"
            name="DMS_SALE_INV"
            value={formData.TvIcmMst?.DMS_SALE_INV}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
      )}

      <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
        <Einput
          type="text"
          title="File No"
          name="FILE_NO"
          value={formData.TvIcmMst?.FILE_NO}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          title="Customer type"
          option={SaleType}
          name="SALE_CUST_TYPE"
          initialValue={formData.TvIcmMst?.SALE_CUST_TYPE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      
      <div className="lg:col-span-5 md:col-span-6 col-span-12">
        <Eselect
          title="customer name"
          name="SALE_CUST_CODE"
          redlabel="*"
          handleInputChange={handleinput}
          option={custcode}
          initialValue={formData.TvIcmMst?.SALE_CUST_CODE?.toString()}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <EButton
        className="mt-5 ml-1 mr-1 hover:cursor-pointer"
        variant={"save"}
        onClick={goToLedg1}
      >
        +
      </EButton>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          title="mobile Number"
          name="SALE_CUST_MOB"
          value={formData.TvIcmMst?.SALE_CUST_MOB}
          handleInputChange={handleInputChange}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          errorMessage={errors.SALE_CUST_MOB ? "Invalid mobile number" : ""}
          onInput={(e: any) => {
            if (e.target.value.length > 10) {
              e.target.value = e.target.value.slice(0, 10);
            }
          }}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          title="city"
          name="SALE_CUST_CITY"
          handleInputChange={handleinput}
          option={city}
          initialValue={formData.TvIcmMst?.SALE_CUST_CITY?.toString()}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-8 md:col-span-6 col-span-12">
        <Einput
          type="text"
          title="address"
          name="SALE_CUST_ADD"
          value={formData.TvIcmMst?.SALE_CUST_ADD}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>

      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
          title="state"
          name="SALE_CUST_STATE"
          redlabel="*"
          handleInputChange={handleinput}
          option={state}
          initialValue={formData.TvIcmMst?.SALE_CUST_STATE?.toString()}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
          type="number"
          title=" pin code"
          name="SALE_CUST_PINCD"
          value={formData.TvIcmMst?.SALE_CUST_PINCD}
          handleInputChange={handleInputChange}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          errorMessage={errors.SALE_CUST_PINCD ? "Invalid pin code" : ""}
          onInput={(e) => {
            if (e.target.value.length > 6) {
              e.target.value = e.target.value.slice(0, 6);
            }
          }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <EUppercaseinput
          type="text"
          title="Pan Card number"
          name="SALE_CUST_PAN"
          value={formData.TvIcmMst?.SALE_CUST_PAN}
          handleInputChange={handleInputChange}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          errorMessage={errors.SALE_CUST_PAN ? "Invalid PAN card number" : ""}
          onInput={(e) => {
            if (e.target.value.length > 10) {
              e.target.value = e.target.value.slice(0, 10);
            }
          }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <EUppercaseinput
          type="text"
          title="GST Number"
          name="SALE_CUST_GST"
          value={formData.TvIcmMst?.SALE_CUST_GST}
          handleInputChange={handleInputChange}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          onInput={(e) => {
            if (e.target.value.length > 15) {
              e.target.value = e.target.value.slice(0, 15);
            }
          }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
          title="Financer/HYP/HP"
          name="SALE_FINANCIER"
          handleInputChange={handleinput}
          option={financer}
          initialValue={formData.TvIcmMst?.SALE_FINANCIER?.toString()}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
          title="Type of Loan"
          name="SALE_FIN_TYPE"
          handleInputChange={handleinput}
          option={lonetype}
          initialValue={formData.TvIcmMst?.SALE_FIN_TYPE?.toString()}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Finance DO Amount"
          name="FIN_DO_AMT"
          value={formData.TvIcmDtl?.FIN_DO_AMT}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Finance PF Charges"
          name="FIN_PF_CHRG"
          value={formData.TvIcmDtl?.FIN_PF_CHRG}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Net Finance Amount"
          name="NET_FIN_AMT"
          value={formData.TvIcmDtl?.NET_FIN_AMT}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
          type="text"
          title="Finance DO Number"
          name="SALE_FIN_DONO"
          value={formData.TvIcmMst?.SALE_FIN_DONO}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      {/* <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
          title="Designation"
          name="SALE_EXEC_DESG"
          handleInputChange={handleinput}
          option={designation}
          initialValue={formData.TvIcmMst?.SALE_EXEC_DESG}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div> */}
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
          title="DSE Name"
          redlabel="*"
          name="SALE_EXEC_NAME"
          handleInputChange={handleinput}
          option={Dse}
          initialValue={formData.TvIcmMst?.SALE_EXEC_NAME}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      {/* <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Eselect
          title="Documents Updated in DMS"
          name="DMS_DOC"
          handleInputChange={handleinput}
          option={Yn}
          initialValue={formData.TvIcmMst?.DMS_DOC}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <EButton
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"outline"}
          onClick={handleModalOkNot1}
        >
          Upload SS
        </EButton>
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <EButton
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"outline"}
          onClick={handleModalOkNot}
        >
          Upload Documents
        </EButton>
      </div>
      
      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-[1600px] h-[420px] p-4">
          <DialogHeader>
            Transfer Documents
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 bg-slate-300 pt-4 gap-4 justify-items-center content-center">
                {[0, 1, 2].map((index) => {
                  // Assigning title based on index
                  const title =
                    index === 0
                      ? "RC Upload"
                      : index === 1
                      ? "Insurance Upload"
                      : index === 2
                      ? "Driving Liscence"
                      : "";

                  return (
                    <div key={index} className="w-full h-full">
                      
                      <h3 className="text-center font-semibold mb-2">
                        {title}
                      </h3>
                      <div className="h-64 dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex items-center justify-center">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={index}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          AltText={title} // Using title for AltText
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isModalVisible1} onOpenChange={handleModalOk1}>
        <DialogContent className="w-[400px] h-[420px] p-4">
          <DialogHeader>
            DMS Upload ScreenShot
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-1 bg-slate-300 pt-4 gap-4 justify-items-center content-center">
                {[3].map((index) => {
                  // Assigning title based on index
                  const title =
                    index === 3
                      ? "Upload ScreenShot"
                      : "";

                  return (
                    <div key={index} className="w-full h-full">
                      
                      <h3 className="text-center font-semibold mb-2">
                        {title}
                      </h3>
                      <div className="h-64 dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex items-center justify-center">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={index}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          AltText={title} 
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog> */}
    </div>
  );
};

export default Customerform;
