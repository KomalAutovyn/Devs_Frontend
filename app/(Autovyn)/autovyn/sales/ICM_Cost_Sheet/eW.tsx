"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import { useRouter } from "next/navigation";
import Eselect from "@/components/atoms/Eselect";
import SelectSearch from "@/components/atoms/Select";
import { useReactToPrint } from "react-to-print";
import PrintForEW from "./printforew";

const EW = ({ DropDownData, UTD }) => {
  const { formData, setFormData } = useFormData();
  const [Branch, setBranch] = useState([]);
  const [MstData, setMstData] = useState([]);
  const [apiStateCode, setApiStateCode] = useState(null);
  const [printTriggerForEW, setprintTriggerForEW] = useState(false);
  const user = useCurrentUser();
  const handleinput = (name, value) => {
    console.log(formData.IcmMst?.Stat_Code, 'formData.IcmMst?.Stat_Code')
    console.log(apiStateCode, 'apiStateCode')
    let cgst = 0, sgst = 0, igst = 0, totalPrice = 0;

    if (name === "EW_Basic") {
      const basicPrice = parseFloat(value) || 0; // Convert to number

      if (formData.IcmMst?.Stat_Code == apiStateCode) {
        cgst = (9 / 100) * basicPrice;
        sgst = (9 / 100) * basicPrice;
        igst = 0;
      } else {
        igst = (18 / 100) * basicPrice;
        cgst = 0;
        sgst = 0;
      }

      totalPrice = basicPrice + cgst + sgst + igst;
    }

    setFormData((prevData) => ({
      ...prevData,
      BHATIAEW: {
        ...prevData.BHATIAEW,
        [name]: value,
        EW_CGST: cgst.toFixed(2),
        EW_SGST: sgst.toFixed(2),
        EW_IGST: igst.toFixed(2),
        EW_Amt: totalPrice.toFixed(2),
      },
    }));
  };


  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  const BhatiaEWData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/BhatiaEWData`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "AAAAAA");
      setApiStateCode(result.data.LocData?.State_Code);
      setFormData((prev) => ({
        ...prev,
        BHATIAEW: {
          ...prev.BHATIAEW,
          EW_Prefix: result.data.LocData?.SALE_INV_PREFIX,
          EW_No: result.data.Result?.MAXEWNO,
        }
      }))
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    if (formData.BHATIAEW?.EW_Branch) {
      BhatiaEWData();
    }
  }, [formData.BHATIAEW?.EW_Branch]);

  useEffect(() => {
    api();
  }, []);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]; // Get current date (YYYY-MM-DD)
    const validUptoDate = new Date();
    validUptoDate.setFullYear(validUptoDate.getFullYear() + 5); // Add 5 years
    const formattedValidUpto = validUptoDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD

    setFormData((prevData) => ({
      ...prevData,
      BHATIAEW: {
        ...prevData.BHATIAEW,
        EW_Dated: today,  // Set current date
        EW_Valid_Upto: formattedValidUpto, // Set date 5 years later
      },
    }));
  }, []);


  const PrintData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/PrintEWData`,
        {
          UTD: UTD,
          multi_loc: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );
      console.log(result.data, "alaaa");
      setprintTriggerForEW(true);
      setMstData(result.data.Result)
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  const componentRefSALEINVOCIE = useRef();
  const PrintSaleInvoice = useReactToPrint({
    content: () => componentRefSALEINVOCIE.current,
    onAfterPrint: () => setprintTriggerForEW(false),
  });

  useEffect(() => {
    if (printTriggerForEW) {
      PrintSaleInvoice();
    }
  }, [printTriggerForEW]);

  return (
    <>
      <div>
        {/* Extended Warranty Information Section */}
        <div className="relative border border-dark dark:border-white rounded mt-4">
          <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
            Extended Warranty Information
          </div>
          <div className="grid grid-cols-12 gap-2 p-3 pt-4">
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <SelectSearch
                title="Branch Name"
                options={Branch}
                name="EW_Branch"
                selectedValue={formData.BHATIAEW?.EW_Branch}
                handleInputChange={handleinput}
                className={"h-7 -mt-3"}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="text"
                title="EW Type"
                name="EW_Type"
                value={formData.BHATIAEW?.EW_Type}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Einput
                type="text"
                title="EW Contract No."
                name="EW_Prefix"
                value={formData.BHATIAEW?.EW_Prefix}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-4">
              <Einput
                type="text"
                title=""
                name="EW_No"
                value={formData.BHATIAEW?.EW_No}
                handleInputChange={handleinput}
              />
            </div>
            <div className="col-span-12 lg:col-span-4 md:col-span-6 sm:col-span-6">
              <Einput
                type="date"
                title="Date"
                name="EW_Dated"
                value={formData.BHATIAEW?.EW_Dated}
                handleInputChange={handleinput}
              />
            </div>
            <div className="col-span-12 lg:col-span-4 md:col-span-6 sm:col-span-6">
              <Einput
                type="date"
                title="Valid Upto"
                name="EW_Valid_Upto"
                value={formData.BHATIAEW?.EW_Valid_Upto}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Km's"
                name="EW_KMS"
                value={formData.BHATIAEW?.EW_KMS}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="relative border border-dark dark:border-white rounded mt-4">
          <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
            Pricing Details
          </div>
          <div className="grid grid-cols-12 gap-2 p-3 pt-4">
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Basic Price"
                name="EW_Basic"
                value={formData.BHATIAEW?.EW_Basic}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="CGST"
                name="EW_CGST"
                value={formData.BHATIAEW?.EW_CGST}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="SGST"
                name="EW_SGST"
                value={formData.BHATIAEW?.EW_SGST}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="IGST"
                name="EW_IGST"
                value={formData.BHATIAEW?.EW_IGST}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Total Price"
                name="EW_Amt"
                value={formData.BHATIAEW?.EW_Amt}
                handleInputChange={handleinput}
                disabled
                className="font-bold"
              />
            </div>
          </div>
        </div>

        {/* Actions Section */}
        <div className="relative  ">
          <div className="grid grid-cols-12 gap-2 p-3">
            <div className="lg:col-span-8 md:col-span-6 col-span-12 mt-1">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
                variant={"save"}
                onClick={PrintData}
              >
                Print Extended Warranty Contract Document
              </EButton>
            </div>
          </div>
        </div>

        {/* Hidden Print Section */}
        <div className="hidden print:block" ref={componentRefSALEINVOCIE}>
          <PrintForEW data1={MstData} />
        </div>
      </div>
    </>
  );
};

export default EW;
