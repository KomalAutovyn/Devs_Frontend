"use client";
import AButton from "@/components/atoms/Buttton";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import ATextArea from "@/components/atoms/textArea";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import EUppercaseinput from "@/components/atoms/EUppercaseinput";

const Customertype = [
  {
    value: "Individual",
    label: "Individual",
  },
  {
    value: "Broker",
    label: "Broker",
  },
];

const Customerform = () => {
  const { formData, setFormData } = useFormData();
  const [city, setCity] = useState([]);
  const [state, setState] = useState([]);
  const [lonetype, setLonetype] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [custcode, setCustcode] = useState([]);
  const [designation, setDesignation] = useState([]);
  const [dse, setDse] = useState([]);
  const [errors, setErrors] = useState({});
  const user = useCurrentUser();

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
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
      // Check if value is empty or only contains whitespace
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
      [name]: value.trim() ? !isValid : true,  
    }));
  };

  const dropdowndata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/findMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setCity(result.data.data.SALE_CUST_CITY);
      setState(result.data.data.SALE_CUST_STATE);
      setLonetype(result.data.data.SALE_FIN_TYPE);
      setFinancer(result.data.data.SALE_FINANCIER);
      setCustcode(result.data.data.SALE_CUST_CODE[0]);
      setDesignation(result.data.data.SALE_EXEC_DESG[0]);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const dsename = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/findEmployee`,
        {
          multi_loc: user?.branch,
          EMPLOYEEDESIGNATION: formData.TvIcmMst?.SALE_EXEC_DESG,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setDse(result.data.data);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    if(formData.TvIcmMst.SALE_CUST_CODE){
    custid();
    }
  },[formData.TvIcmMst.SALE_CUST_CODE]);

  const custid = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/GetLedgerDataDMS`,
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
      setFormData((prevData) => ({
        ...prevData,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          CUST_ID: result.data.b[0][0].CUST_ID,
        },
      }));
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    dropdowndata();
  }, []);

  useEffect(() => {
    dsename();
  }, [formData.TvIcmMst.SALE_EXEC_DESG]);

  const NetFinAmt = () => {
    const finDoAmt = parseFloat(formData.TvIcmDtl?.FIN_DO_AMT || 0);
    const finPfChrg = parseFloat(formData.TvIcmDtl?.FIN_PF_CHRG || 0);
    handleinput("NET_FIN_AMT", (finDoAmt - finPfChrg).toFixed(2));
  };

  useEffect(() => {
    NetFinAmt();
  }, [formData.TvIcmDtl?.FIN_DO_AMT, formData.TvIcmDtl?.FIN_PF_CHRG]);

  return (
    <div className="grid grid-cols-12   gap-x-2 ">
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
        disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="Customer type"
          option={Customertype}
          name="SALE_CUST_TYPE"
          initialValue={formData.TvIcmMst?.SALE_CUST_TYPE == "Broker" ? "Broker" : "Individual"}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect redlabel="*"
         disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="customer name"
          option={custcode}
          name="SALE_CUST_CODE"
          initialValue={formData.TvIcmMst?.SALE_CUST_CODE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          title="mobile Number"
          name="SALE_CUST_MOB"
          value={formData.TvIcmMst?.SALE_CUST_MOB}
          handleInputChange={handleInputChange}
          errorMessage={errors.SALE_CUST_MOB ? "Invalid mobile number" : ""}
          onInput={(e) => {
            if (e.target.value.length > 10) {
              e.target.value = e.target.value.slice(0, 10);
            }
          }}
        />
      </div>
      <div className="lg:col-span-8 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="address"
          name="SALE_CUST_ADD"
          value={formData.TvIcmMst?.SALE_CUST_ADD}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="city"
          option={city}
          name="SALE_CUST_CITY"
          initialValue={formData.TvIcmMst?.SALE_CUST_CITY?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="state"
          redlabel="*"
          option={state}
          name="SALE_CUST_STATE"
          initialValue={formData.TvIcmMst?.SALE_CUST_STATE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          title=" pin code"
          name="SALE_CUST_PINCD"
          value={formData.TvIcmMst?.SALE_CUST_PINCD}
          handleInputChange={handleInputChange}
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
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="Pan Card number"
          name="SALE_CUST_PAN"
          value={formData.TvIcmMst?.SALE_CUST_PAN}
          handleInputChange={handleInputChange}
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
        disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="GST Number"
          name="SALE_CUST_GST"
          value={formData.TvIcmMst?.SALE_CUST_GST}
          handleInputChange={handleInputChange}
          errorMessage={errors.SALE_CUST_GST ? "Invalid GST number" : ""}
          onInput={(e) => {
            if (e.target.value.length > 15) {
              e.target.value = e.target.value.slice(0, 15);
            }
          }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="Financer/HYP/HP"
          option={financer}
          name="SALE_FINANCIER"
          initialValue={formData.TvIcmMst?.SALE_FINANCIER?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="Type of Loan "
          option={lonetype}
          name="SALE_FIN_TYPE"
          initialValue={formData.TvIcmMst?.SALE_FIN_TYPE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          maxLength={4}
          className="text-right"
          title="Finance DO Amount"
          name="FIN_DO_AMT"
          value={formData.TvIcmDtl?.FIN_DO_AMT}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Finance PF Charges"
          name="FIN_PF_CHRG"
          value={formData.TvIcmDtl?.FIN_PF_CHRG}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Net Finance Amount"
          name="NET_FIN_AMT"
          value={formData.TvIcmDtl?.NET_FIN_AMT}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="Finance DO Number"
          name="SALE_FIN_DONO"
          value={formData.TvIcmMst?.SALE_FIN_DONO}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="Designation"
          redlabel="*"
          option={designation}
          name="SALE_EXEC_DESG"
          initialValue={formData.TvIcmMst?.SALE_EXEC_DESG?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-6 col-span-12">
        <Eselect
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          title="DSE Name "
          redlabel="*"
          option={dse}
          name="SALE_EXEC_NAME"
          initialValue={formData.TvIcmMst?.SALE_EXEC_NAME?.toString()}
          handleInputChange={handleinput}
        />
        
      </div>
    </div>
  );
};

export default Customerform;
