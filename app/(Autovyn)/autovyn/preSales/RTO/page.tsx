"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useSearchParams } from "next/navigation";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import CheckBoxDesign from "@/components/atoms/CheckBoxDesigned";
import { useReactToPrint } from "react-to-print";
import QRCode from "react-qr-code";
import randomstring from "randomstring";
import { useQRCode } from "next-qrcode";
import { ToWords } from "to-words";
import { FaClipboardCheck } from "react-icons/fa";

export default function RTOENTERY() {
  const user = useCurrentUser();

  function showSideAlert(message: any, type: any) {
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

  const [formData, setFormData] = useState({
    Booking_No: null,
    Rto_Date: null,
    Invoice_No: null,
    Invoice_Date: null,
    Customer_Name: null,

    Owner_Type: null, //input
    OwnerCategory: null, //input

    Model_Name: null,
    Colour_Name: null,
    PAN_No: null,
    Aadhar_No: null,
    Cover_Note_No: null,
    Address1: null,
    Address2: null,
    Area_Name: null,
    CityName: null,
    PostalCode: null,
    StateName: null,
    Mobile_No: null,
    Email_ID: null,
    Engine_No: null,
    Frame_No: null,
    Basic_Price: null,
    Finance_Name: null,

    Finance_Address: null, //input
    Manufacutring_Date: null, //input
    Sale_Certificate_Date: null, // input
    Sales_Certificate_Amount: null, //input

    Insurance_Company_Name: null,

    Insurance_Type: null, //input
    Hypothecation: null, //input

    Policy_No: null,
    Policy_Date: null,
    Policy_Expiry_Date: null,

    IDV: null, //input
    Registration_Purpose: null, //input

    Permenant_Address1: null,
    Permenant_Address2: null,
    Permenant_AreaName: null,
    Permenant_CityName: null,
    Permenant_StateName: null,
    Permenant_PostalCode: null,

    Vehicle_Type: null, //input
    Vehicle_Class: null, //input
    Vehicle_Category: null, //input
    Permit_Type: null, //input
    Permit_Category: null, //input
    Body_Type: null, //input
    RTO_Office_List: null, //input
    Emission_Type: null,
    exp_date: null,
    INSURANCE_COMPANY_NAME: null,

    Avaliable_For_Rto: false,
    Tran_id: null,
    loc_code: user?.branch,
    CreatedBy: user?.id,
    lock_save: false,
  });

  const searchParams = useSearchParams();
  // const Tran_id = btoa(searchParams.get("Tran_id"));
  const [Tran_id, setTranId] = useState("");
  useEffect(() => {
    const encodedId = searchParams.get("Tran_id");
    if (encodedId) {
      try {
        const decodedId = atob(encodedId);
        setTranId(decodedId);
        console.log("Decoded Tran_id:", decodedId);
      } catch (error) {
        console.error("Invalid Tran_id in URL");
      }
    }
  }, [searchParams]);
  const [RegistrationPurpose, setRegistrationPurpose] = useState([]);
  const [VehicleType, setVehicleType] = useState([]);
  const [VehicleClass, setVehicleClass] = useState([]);
  const [VehicleCategory, setVehicleCategory] = useState([]);
  const [PermitType, setPermitType] = useState([]);
  const [PermitCategory, setPermitCategory] = useState([]);
  const [RTO_Office, setRTO_Office] = useState([]);
  const [BodyType, setBodyType] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const DataSave = async () => {
    // setIsLoading(true);
    console.log(formData, "formData");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/rtoapi/saveRtoData`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log(result, "result");

      // Check if response status is 200
      if (result.status == 200) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: "RTO DATA SAVED SUCCESSFULLY",
        });
      } else {
        Swal.fire("Error", "Unexpected response from the server", "error");
      }
    } catch (error) {
      Swal.fire("Error", `${error.response.data.message}`, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const [Bill_No, setBill_No] = useState(null);
  useEffect(() => {
    const findData = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/RtoApi/findData`,
          {
            Tran_id: Tran_id,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
            },
          }
        );

        console.log(result, "fffffffffff");
        if (result?.status == 200 && result.data?.data) {
          setFormData((prev) => ({
            ...prev,
            ...result.data.data,
            Sale_Certificate_Date: result.data.data.Invoice_Date,
            Sales_Certificate_Amount: result.data.data.Basic_Price,
          }));
          // setFormData(result.data.data);
          setBill_No(result.data.data.Invoice_No);
          showSideAlert("Data Fetched Successfully", "success");
        } else {
          Swal.fire("Error", "Unexpected response from the server", "error");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    if (Tran_id) {
      findData();
    } else {
      console.log("comes here");
    }
  }, [Tran_id]);

  useEffect(() => {
    RtoTypeData();
    printoutData();
  }, []);

  const RtoTypeData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/RtoApi/RtoTypeData`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log(result, "result");

      const data = result?.data?.data;
      const formatDropdownData = (items: any[]) => {
        return (
          items?.map((item: any) => ({
            label: item.label,
            value: item.value,
          })) || []
        );
      };

      setPermitCategory(formatDropdownData(data.PermitCategory));
      setRegistrationPurpose(formatDropdownData(data.RegistrationPurpose));
      setVehicleType(formatDropdownData(data.VehicleType));
      setVehicleClass(formatDropdownData(data.VehicleClass));
      setVehicleCategory(formatDropdownData(data.VehicleCategory));
      setPermitType(formatDropdownData(data.PermitType));
      setRTO_Office(formatDropdownData(data.RTOOfficeList));
    } catch (error) {
      console.error("Error fetching RTO type data:", error);
    }
  };

  const renderInfoRow = (label: any, value: any) => (
    <div className="grid grid-cols-12 text-sm md:text-base">
      <div className="col-span-4 text-gray-600 dark:text-gray-400">{label}</div>
      <div className="col-span-1 text-gray-600 dark:text-gray-400">:</div>
      <div className="col-span-7 text-gray-800 dark:text-gray-200">
        {" "}
        {value || "N/A"}{" "}
      </div>
    </div>
  );

  const cardData = [
    {
      title: "Booking Details",
      fields: ["Booking_No", "Invoice_No", "Invoice_Date", "Customer_Name"],
    },
    {
      title: "Vehicle Details",
      fields: ["Model_Name", "Colour_Name", "Engine_No", "Frame_No"],
    },
    {
      title: "Finance Details",
      fields: ["Finance_Name", "Basic_Price"],
    },
    {
      title: "Insurance Details",
      fields: [
        "Insurance_Company_Name",
        "Policy_No",
        "Policy_Date",
        "Policy_Expiry_Date",
        "Pan_No",
        "Aadhar_No",
        "Pin_Code",
      ],
    },
    {
      title: "Address Details",
      fields: [
        "Address1",
        "Address2",
        "Village",
        "CityName",
        "Pin_Code",
        "StateName",
        "Mobile_No",
        "Email_ID",
      ],
    },
    {
      title: "Permanent Address",
      fields: [
        "Address1",
        "Address2",
        "Village",
        "CityName",
        "StateName",
        "Pin_Code",
      ],
    },
  ];

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const RtoDateCheck = () => {
    if (!formData?.Rto_Date) {
      showSideAlert("Please enter an RTO date", "error");
      return;
    } else {
      handlePrint();
    }
  };

  const [PrintoutData, setPrintoutData] = useState({});
  useEffect(() => {
    if (Bill_No) {
      printoutData();
    }
  }, [Bill_No]);

  const printoutData = async () => {
    console.log(Bill_No, "bbbbbbbbbbbb");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/RtoApi/InvoiceRtoPrintOutApi`,
        {
          Bill_No: Bill_No,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result, "InvoiceRtoPrintOutApi");

      setPrintoutData(result.data.data[0]);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const [company, setCompany] = useState({});
  useEffect(() => {
    printapi();
  }, []);
  const printapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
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
      console.log(result, "printHeader");
      setCompany(result.data.company[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  function convertAmountToWords(amount: number): string {
    const ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];

    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    const numToWords = (num: number): string => {
      if (num < 20) return ones[num];
      if (num < 100)
        return (
          tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "")
        );
      if (num < 1000)
        return (
          ones[Math.floor(num / 100)] +
          " Hundred" +
          (num % 100 ? " " + numToWords(num % 100) : "")
        );
      if (num < 100000)
        return (
          numToWords(Math.floor(num / 1000)) +
          " Thousand" +
          (num % 1000 ? " " + numToWords(num % 1000) : "")
        );
      if (num < 10000000)
        return (
          numToWords(Math.floor(num / 100000)) +
          " Lakh" +
          (num % 100000 ? " " + numToWords(num % 100000) : "")
        );
      return (
        numToWords(Math.floor(num / 10000000)) +
        " Crore" +
        (num % 10000000 ? " " + numToWords(num % 10000000) : "")
      );
    };

    const amountFixed = amount.toFixed(2);
    const [rupeesStr, paiseStr] = amountFixed.split(".");
    const rupees = parseInt(rupeesStr, 10);
    const paise = parseInt(paiseStr, 10);

    let result = "";
    if (rupees > 0) {
      result += numToWords(rupees) + " Rupees";
    }
    if (paise > 0) {
      result += (rupees > 0 ? " And " : "") + numToWords(paise) + " Paise";
    }

    return result || "Zero";
  }
  return (
    <div className="p-1">
      <div className="grid grid-cols-12 py-1 ">
        <div className="col-span-12">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 gap-x-2 flex items-center font-semibold text-base lg:text-xl text-pretty uppercase">
                 <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                RTO Details
              </div>
              <div className="flex gap-2">
                <CheckBoxDesign
                  firstvalue={formData.Avaliable_For_Rto}
                  className={"w-full h-9"}
                  name={"Avaliable_For_Rto"}
                  disabled={formData.lock_save ? true : false}
                  title={"Send To Rto"}
                  handleInputChange={handleInputChange}
                />
                {!formData.lock_save && (
                  <Button variant={"save"} className="" onClick={DataSave}>
                    Save
                  </Button>
                )}
                {/* <Button
                  className="ml-1"
                  variant={"print"}
                  onClick={handlePrint}
                >
                  Invoic Rto printout
                </Button> */}
                <Button
                  variant={"print"}
                  className=""
                  onClick={() => {
                    history.back();
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:col-span-1 sm:grid-cols-1 lg:grid-cols-3 gap-4 mt-2 ">
        {cardData.map((card, index) => (
          <div key={index} className="shadow-md rounded-md overflow-hidden">
            <div className="bg-primary dark:bg-dark px-6 py-2 rounded-t">
              <h2 className="text-white font-semibold text-lg text-center">
                {card.title}
              </h2>
            </div>
            <div className="bg-white dark:bg-primary/10 p-4 space-y-2 h-full">
              {card.fields.map((field, i) =>
                renderInfoRow(field.replace(/_/g, " "), formData[field])
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-x-3 shadow-md py-2 px-1 mt-1">
        <div className="col-span-12 md:col-span-6 lg:col-span-2 ">
          <Ainput
            type={"text"}
            title="Owner Type"
            name="Owner_Type"
            value={formData?.Owner_Type}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Owner Category"
            name="OwnerCategory"
            value={formData?.OwnerCategory}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Finance Address"
            name="Finance_Address"
            value={formData?.Finance_Address}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"date"}
            title="Manufacutring Date"
            name="Manufacutring_Date"
            value={formData?.Manufacutring_Date}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"date"}
            title="Sale Certificate Date"
            name="Sale_Certificate_Date"
            value={formData?.Sale_Certificate_Date}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Sales Certificate Amount"
            name="Sales_Certificate_Amount"
            value={formData?.Sales_Certificate_Amount}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Insurance Type"
            name="Insurance_Type"
            value={formData?.Insurance_Type}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Insurance Company Name"
            name="INSURANCE_COMPANY_NAME"
            value={formData?.INSURANCE_COMPANY_NAME}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Policy No"
            name="Policy_No"
            value={formData?.Policy_No}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"date"}
            title="Policy Date"
            name="Policy_Date"
            value={formData?.Policy_Date}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"date"}
            title="Policy Expiry Date"
            name="exp_date"
            value={formData?.exp_date}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="IDV"
            name="IDV"
            value={formData?.IDV}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            type={"text"}
            title="Hypothication"
            name="Hypothication"
            value={formData?.Hypothication}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <Ainput
            // option={BodyType}
            type="text"
            title="Body Type"
            name="Body_Type"
            value={formData?.Body_Type}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={RegistrationPurpose}
            title="Registration Purpose"
            name="Registration_Purpose"
            selectedValue={formData?.Registration_Purpose}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={VehicleType}
            title="Vehicle Type"
            name="Vehicle_Type"
            selectedValue={formData?.Vehicle_Type}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={VehicleClass}
            title="Vehicle Class"
            name="Vehicle_Class"
            selectedValue={formData?.Vehicle_Class}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={VehicleCategory}
            title="Vehicle Category"
            name="Vehicle_Category"
            selectedValue={formData?.Vehicle_Category}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={PermitCategory}
            title="Permit_Category"
            name="Permit_Category"
            selectedValue={formData?.Permit_Category}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={RTO_Office}
            title="RTO Office List"
            name="RTO_Office_List"
            selectedValue={formData?.RTO_Office_List}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2">
          <SelectSearch
            options={PermitType}
            title="Permit Type"
            name="Permit_Type"
            selectedValue={formData?.Permit_Type}
            handleInputChange={handleInputChange}
          />
        </div>

        {/* <div className="col-span-12 md:col-span-6 lg:col-span-2">
                    <Ainput
                        type={"text"}
                        title="Emission Type"
                        name="Emission_Type"
                        value={formData?.Emission_Type}
                        handleInputChange={handleInputChange}
                    />
                </div> */}
      </div>
      <div className="grid grid-cols-12 gap-x-3 shadow  px-1 mt-1 py-2">
        <div className="col-span-12 md:col-span-6 lg:col-span-2 ">
          <Ainput
            type={"Date"}
            title="RTO DATE"
            name="Rto_Date"
            value={formData?.Rto_Date}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-2 mt-5 ">
          <Button className="ml-1" variant={"print"} onClick={RtoDateCheck}>
            Invoice Rto printout
          </Button>
        </div>
      </div>
      <div className="h-9 my-5"></div>

      <div className="p-4 hidden print:block" ref={componentRef}>
        <div className="grid grid-cols-12 mt-6">
          <div className="col-span-12 flex justify-center mt-16">
            <p className="uppercase font-bold text-[22px] text-center -mt-4">
              {company.Comp_Name}
            </p>
          </div>
          <div className="col-span-12 text-center text-sm">
            <p>{company?.Godw_Add1}</p>
            <p>{company?.Godw_Add2}</p>
          </div>
          <hr className="col-span-12 mt-8" />
          <div className=" col-span-12 text-xl font-bold flex justify-center mt-1">
            RETAIL/TAX INVOICE
          </div>
          <div className="col-span-7 mt-5">
            <div className="grid grid-cols-12">
              <div className="col-span-4 font-bold text-[11px]">Sold To</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 font-bold text-[11px]">
                {PrintoutData?.customer_name}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Son Of</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.Ledg_Add1}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Address</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.add1}, {PrintoutData?.add2}, {PrintoutData?.add3}
                , {PrintoutData?.add4}, {PrintoutData?.pincode}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Customer ID
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.Customer_id}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Pan No</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.PAN_No}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Financed By
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">{PrintoutData?.hypo}</div>

              <div className="col-span-4 text-[11px] font-bold">
                Customer Aadhar No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.aadhar_no}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Place of Supply
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.Place_of_Supply}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Vehicle ID</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">{PrintoutData?.vin}</div>
            </div>
          </div>

          <div className="col-span-5 mt-12">
            <div className="grid grid-cols-12 ">
              {/* <div className="col-span-12 flex justify-center">
                                <QRCode value={qrCodeLink} size={150} />
                            </div> */}

              <div className="col-span-4 text-[11px] font-bold">
                Invoice No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 font-bold text-[11px]">
                {PrintoutData?.Bill_No}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Invoice Date
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {formData?.Rto_Date
                  ? new Date(formData.Rto_Date).toLocaleDateString("en-GB")
                  : ""}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Order No.</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.ORDER_NUMBER}
              </div>

              <div className="col-span-4 text-[11px] font-bold">Order Date</div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.ORDER_DATE}
              </div>

              {/* <div className="col-span-4 text-[11px]">Key No.</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7 text-[11px]"></div> */}

              {/* <div className="col-span-4 text-[11px]">Delivery Dealer</div>
                            <div className="col-span-1">:</div>
                            <div className="col-span-7 text-[11px]"></div> */}

              <div className="col-span-4 text-[11px] font-bold">
                Customer Mobile No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.mobile}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Customer GST No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.CUST_GST_NUMBER}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Dealer GST No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.Dealer_GST_No}
              </div>

              <div className="col-span-4 text-[11px] font-bold">
                Dealer PAN No.
              </div>
              <div className="col-span-1">:</div>
              <div className="col-span-7 text-[11px]">
                {PrintoutData?.Dealer_PAN_No}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-0.5">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-t border-black">
                <th className="text-left py-1">Price</th>
                <th className="text-left py-1">Dr Amount</th>
                <th className="text-left py-1">Cr Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className=" border-black">
                <td className="py-1 text-[11px] flex">
                  1. <p className="ml-3">PRICE OF ONE</p>{" "}
                  {PrintoutData?.variant_desc}-{PrintoutData?.Item_Code}
                </td>
                <td className="text-[11px] font-bold">
                  {Number(PrintoutData?.taxable_value).toFixed(2)}
                </td>
                <td className="text-[11px]"></td>
              </tr>
              <tr className=" border-black">
                <td colSpan="3" className="">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th className="text-left font-normal text-[12px]">
                          CHASSIS NO.
                        </th>
                        <th className="text-left font-normal text-[12px]">
                          ENGINE NO.
                        </th>
                        <th className="text-left font-normal text-[12px]">
                          COLOR
                        </th>
                        <th className="text-left font-normal text-[12px]">
                          HSN
                        </th>
                        <th className="text-center font-normal text-[12px]">
                          EMISSION NORM
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="font-bold text-[12px] ">
                          {PrintoutData?.vin}
                        </td>
                        <td className="font-bold text-[12px]">
                          {PrintoutData?.engine}
                        </td>
                        <td className="font-bold text-[12px]">
                          {PrintoutData?.ECOLOR_DESC}
                        </td>
                        <td className="font-bold text-[12px]">
                          {PrintoutData?.HSN}
                        </td>
                        <td className="font-bold text-center text-[12px]"></td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
              {Number(PrintoutData?.cgs_perc) > 0 && (
                <tr>
                  <td className="text-[11px] flex">
                    2{" "}
                    <p className="ml-3">CGST @{`${PrintoutData?.cgs_perc}`}%</p>
                  </td>
                  <td className="text-[11px] ">{PrintoutData?.cgst}</td>
                  <td className="text-[11px]"></td>
                </tr>
              )}

              {Number(PrintoutData?.sgs_perc) > 0 && (
                <tr>
                  <td className="text-[11px] flex">
                    3{" "}
                    <p className="ml-3">SGST @{`${PrintoutData?.sgs_perc}`}%</p>
                  </td>
                  <td className="text-[11px]">{PrintoutData?.sgst}</td>
                  <td className="text-[11px]"></td>
                </tr>
              )}
              {Number(PrintoutData?.IGS_Perc) > 0 && (
                <tr>
                  <td className="text-[11px] flex">
                    5{" "}
                    <p className="ml-3">IGST @{`${PrintoutData?.IGS_Perc}`}%</p>
                  </td>
                  <td className="text-[11px]">{PrintoutData?.igst}</td>
                  <td className="text-[11px]"></td>
                </tr>
              )}

              {Number(PrintoutData?.CESS_Perc) > 0 && (
                <tr>
                  <td className="text-[11px] flex">
                    4{" "}
                    <p className="ml-3">
                      CESS @{`${PrintoutData?.CESS_Perc}`}%
                    </p>
                  </td>
                  <td className="text-[11px]">{PrintoutData?.cess}</td>
                  <td className="text-[11px]"></td>
                </tr>
              )}

              <tr className="">
                <td className="text-[11px] flex">
                  6 <p className="ml-3">Tax Collection at Source</p>
                </td>
                <td className="text-[11px] ">
                  {Number(PrintoutData?.TCS).toFixed(2)}
                </td>
                <td className="text-[11px]"></td>
              </tr>
              <tr className="border-t ">
                <td className="text-[11px] font-bold">
                  Sub Total Amount (Assessable Value + Tax) :
                </td>
                <td className="text-[11px] font-bold">
                  {Number(PrintoutData?.Sub_Total).toFixed(2)}
                </td>
                <td className="text-[11px] font-bold"></td>
              </tr>

              <tr className=" ">
                <td className="text-[11px] font-bold">
                  Total Round Off Amount :
                </td>
                <td className="text-[11px] font-bold flex ml-7">
                  {Number(PrintoutData?.Round_Off).toFixed(2)}
                </td>
                <td className="text-[11px] font-bold"></td>
              </tr>

              <tr className=" ">
                <td className="text-[11px] font-bold">
                  Total Invoice Amount :
                </td>
                <td className="text-[11px] font-bold flex ">
                  {Number(PrintoutData?.Inv_Amt).toFixed(2)}
                </td>
                <td className="text-[11px] font-bold"></td>
              </tr>

              <tr className=" ">
                <td className="text-[11px] font-bold">Ex-Showroom Price :</td>
                <td className="text-[11px] flex">
                  {PrintoutData?.Exshowroom
                    ? Math.round(PrintoutData?.Exshowroom)
                    : ""}
                </td>
                <td className="text-[11px] font-bold"></td>
              </tr>
              <tr className=" ">
                <td className="text-[11px] font-bold">Discounted Price :</td>
                <td className="text-[11px] font-bold flex">
                  {Number(PrintoutData?.totl_disc).toFixed(2)}
                </td>
                <td className="text-[11px] font-bold"></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className=""></div>

        <div className="grid grid-cols-12 ">
          {/* <div className="col-span-8 font-bold text-[11px] mt-2">Total Round Off Amount</div>
                    <div className="col-span-2 text-[11px] flex justify-start">{PrintoutData?.Round_Off}</div>
                    <div className="col-span-2 text-[11px] flex justify-center"></div> */}

          {/* <div className="col-span-8 font-bold text-[11px]">Total Invoice Amount</div>
                    <div className="col-span-2 font-bold text-[11px]">{PrintoutData?.Inv_Amt}</div>
                    <div className="col-span-2 font-bold text-[11px] flex justify-center"></div> */}

          {/* <div className="col-span-8 font-bold text-[11px]">Ex-Showroom Price</div>
                    <div className="col-span-2 font-bold text-[11px]"></div>
                    <div className="col-span-2 font-bold text-[11px] flex justify-center"></div> */}

          {/* <div className="col-span-8 font-bold text-[11px]">Discounted Price</div>
                    <div className="col-span-2 font-bold text-[11px]"></div>
                    <div className="col-span-2 font-bold text-[11px] flex justify-center"></div> */}

          <div className="col-span-12 flex">
            <div className="text-[11px] font-bold">Invoice Amount in words</div>
            <div className="ml-5 -mt-1">:</div>
            <div className="text-[11px] ml-5">
              {PrintoutData?.Inv_Amt
                ? convertAmountToWords(PrintoutData?.Inv_Amt)
                : ""}
            </div>
          </div>
          <div className="col-span-12 flex">
            <div className="text-[11px] font-bold">
              Loyalty Additional bonus point are awarded in customer loyalty
              account :
            </div>
            <div className="ml-5 -mt-1">:</div>
            <div className="text-[11px]  ml-5"></div>
          </div>
        </div>

        {/* <div className="my-4">
                    <div className="font-bold">Loyalty Additional bonus point are awarded in customer loyalty account :</div>
                    <div className="font-bold">Loyalty Points Redemption</div>
                </div> */}

        <div className="text-xs my-4">
          <div className="font-bold">Terms & Conditions</div>
          <ul className="list-disc pl-5">
            <li>
              The prices mentioned above are inclusive of HSRP number plate
              charges, which amount to Rs.545/-
            </li>
            <li>Discount is inclusive of GST.</li>
            <li>
              Refund if any shall be paid brought Cheque only with in 30days of
              delivery.
            </li>
            <li>Price applicable at the time of delivery.</li>
            <li>Subject to our General terms of sales.</li>
            <li>Subject to Vadodara Jurisdiction Only</li>
            <li>Goods once sold will not be changed.</li>
            <li>
              We will not undertake any responsibility towards Registration No.
              & any Penalties Levied By Government Authorities on account of
              non-Compliance of State Motor Vehicle Act Rules.
            </li>
            <li>
              If the Vehicle is to be under Hypothecation to Financing
              Organization or Bank, such payment should accompany a
              comprehensive letter and is to be directly handover to us Only.
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-12 gap-4 ">
          <div className="col-span-6 mt-12">
            <div className="text-center font-bold text-[11px]">
              Customer Name & Signature
            </div>
            <div className="text-center text-[11px]">
              {PrintoutData?.customer_name}
            </div>
          </div>
          <div className="col-span-6 text-right mt-4">
            <div className="font-bold text-[11px]">For AMAR CARS PVT. LTD.</div>
            <div className="text-[11px]">(Authorized Signatory)</div>
            <div className="text-[11px]">Created By :{user?.name}</div>
            <div className="text-[11px]">
              Created Date :{" "}
              {new Date()
                .toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: false,
                })
                .replace(",", "")}
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
