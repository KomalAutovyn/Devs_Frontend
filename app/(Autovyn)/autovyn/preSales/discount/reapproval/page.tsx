"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useSearchParams } from 'next/navigation'
import { useRouter } from "next/navigation";
import FileViewer from "@/components/atoms/Fileviewer";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";
const Modelyear: { value: string; label: string }[] = [
  { value: '2023', label: "2023" },
  { value: '2024', label: "2024" },
  { value: '2025', label: "2025" },
];
const yesNo: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];
const rto: { value: number; label: string }[] = [
  { value: 0, label: "Permanent" },
  { value: 1, label: "Temporary" },
];
const yesNo1: { value: string; label: string }[] = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
];
const status: { value: number; label: string }[] = [
  { value: 1, label: "Approved" },
  { value: 2, label: "Rejected" },
];
const Approval_Type: { value: string; label: string }[] = [
  { value: 'NOT REQUIRED', label: "NOT REQUIRED" },
  { value: 'RO', label: "RO" },
  { value: 'AUDITOR', label: "AUDITOR" },
  { value: 'REFERENCE', label: "REFERENCE" },
];
const Customer_Type: { value: string; label: string }[] = [
  { value: 'CSD', label: "CSD" },
  { value: 'Individual', label: "Individual" },
  { value: 'MSIL', label: "MSIL" },
];
const registration: { value: string; label: string }[] = [
  { value: "Rto In-House", label: "Rto In-House" },
  { value: "Rto Self", label: "Rto Self" },
];

const RemarkOptionofmd = [
  { label: "Nil Discount", value: "Nil Discount" },
  { label: "Only Buffer", value: "Only Buffer" },
  { label: "Within Cartel Limit", value: "Within Cartel Limit" },
  { label: "Above Cartel Limit", value: "Above Cartel Limit" },
]
const RemarkOption = [
  { label: "Nil Discount", value: "Nil Discount" },
  { label: "Only Buffer", value: "Only Buffer" },
  { label: "Within Cartel Limit", value: "Within Cartel Limit" },
  { label: "Old model", value: "Old model" },
  { label: "2023 Model", value: "2023 Model" },
  { label: "Bulk Deal", value: "Bulk Deal" },
  { label: "Price Protection Scheme", value: "Price Protection Scheme" },
  { label: "MD Reference", value: "MD Reference" },
  { label: "Out of Zone", value: "Out of Zone" },
  { label: "Other", value: "Other" },
]

interface DiseAprvlState {
  amount2: number | null;
  tran_id?: number;
  Mob: string | null;
  Pan_No: string | null;
  Cust_Name: string | null;
  modl_name: string | null;
  Veh_Clr_Name: string | null;
  Delv_Date?: string | null;
  Loan: string | null;
  MGA_Amt?: number | null;
  Insurance: string | null;
  RTO_Chrg: string | null;
  Loyalty_Card: string | null;
  Car_Exch: string | null;
  FastTeg: string | null;
  empname: string | null;
  RM: string | null;
  Consumer?: number | null;
  Corporate?: number | null;
  Exch?: number | null;
  Aprvl_Offer?: number | null;
  Dise_Amt?: number | null;
  Aprvl_By?: string | null;
  Status?: string | null;
  Remark?: string | null;
  Curr_Date?: string | null;
  location?: string | null;
  Approved_amt?: number | null;
  aprvl_by2?: string | null;
  dual_apr?: string | null;
  Modl_Group_Name?: number | null;
  wa_link?: string | null;
  apr2_apr?: number | null;
  export_type?: number | null;
  remark_dse?: string | null;
  booking_id?: string | null;
  UTD?: string | null;
  isapp1?: string | null;
  is_gd?: string | null;
  EW?: number | null;
  CCP?: number | null;
  Fuel_Type?: string | null;
  Var_Cd?: string | null;
  waiting?: number | null;
  reapp_remark?: string | null;
  reapp_emp?: string | null;
  Created_by?: string | null;
}
const yesNoforinsu: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
  { value: 2, label: "Preferred Insurance" },
];

const Discount = () => {
  const user = useCurrentUser();
  const searchParams = useSearchParams()
  const search = searchParams.get('JKNJKBBJHHVHVHGVVGHVGHVHVGHVGHVGGHGGVVVVGGVHVHJVJVHGVGCFGCFGJHBHJBJHYTFTFGCCHGVHGVHGVGHVHGCCTFTYFTYUUGYGYGYUYUGYUVVVVVYHGVHVYHGVYVYHVYHVGHVHVGHHVGHVGTCGHCTGCTGCTGTGVYHHGVUHYJGYHJVTGFTYFYTFYYFYFYFFVFTFFYYGYGYUHGVYGVHYGVYYUFTYFTYFFTYTYFFTYFFTYGVGHGHCCTGCTGTFTYTGFTFTYFYGHTGCDRFRDDTFTTFTTRDTRDRTDTDRTDRTDRTDDRDRTRDTRRRRDTRRGRRDDRRDRDDRYYDYT')
  const old = searchParams.get('status')
  const Router = useRouter()
  const [disabled, setdisabled] = useState(false)


  const intialDise: DiseAprvlState = {
    Mob: null,
    amount2: null,
    Pan_No: null,
    Cust_Name: null,
    modl_name: null,
    Veh_Clr_Name: null,
    Loan: null,
    Insurance: null,
    RTO_Chrg: null,
    Loyalty_Card: null,
    Car_Exch: null,
    FastTeg: null,
    empname: null,
    RM: null,
    Consumer: null,
    Corporate: null,
    Exch: null,
    Aprvl_Offer: null,
    Dise_Amt: null,
    Aprvl_By: null,
    Status: null,
    Remark: null,
    Curr_Date: null,
    location: null,
    Approved_amt: null,
    aprvl_by2: null,
    dual_apr: null,
    Modl_Group_Name: null,
    wa_link: null,
    apr2_apr: null,
    export_type: null,
    remark_dse: null,
    booking_id: null,
    UTD: null,
    isapp1: null,
    is_gd: null,
    EW: null,
    CCP: null,
    Fuel_Type: null,
    Var_Cd: null,
    waiting: null,
    Created_by: user?.name,
    reapp_emp: null,
    reapp_remark: null,
  }
  const [diseAprvlState, setDiseAprvlState] = useState<DiseAprvlState>(intialDise);
  const [Branchoption, setBranchOption] = useState([]);
  const [coloroption, setcoloroption] = useState([]);
  const [ModelGroupOption, setModelGroupOption] = useState([]);
  const [Loanoption, setLoanoption] = useState([]);
  const [Insurance, setInsurance] = useState([]);
  const [Financer, setFinancer] = useState([]);
  const [checkDoc, setCheckDoc] = useState([]);


  const [variant, setVariant] = useState([]);
  useEffect(() => {
    apiformodelgroupcolorbranch();
    disedata()
  }, []);

  useEffect(() => {
    modelvariant();
  }, [diseAprvlState.modl_group]);
  const modelvariant = async () => {
    if (diseAprvlState.modl_group) {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/findvarient`,
        {
          Misc_Code: diseAprvlState.modl_group,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setVariant(result.data);
    }
    return;
  };
  const disedata = async () => {
    setDiseAprvlState(intialDise)
    const tran_id = search
    const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/discount/findone`, { tran_id: tran_id, branch: user?.branch }, {
      headers: {
        compcode: user?.Comp_Code,name:user?.name,
      },
    })
    console.log(result, "skssk")
    setDiseAprvlState(result.data.result)
    setDiseAprvlState((prev) => ({
      ...prev,
      Curr_Date: new Date().toISOString().split("T")[0],
      reapp_emp: user?.EMPCODE,
      reapp_remark: old != 'null' ? 'Offer Laps' : null
    }));
    setCheckDoc(result.data.checkDoc || []);
  }

  const handleInputChange = (name, value) => {
    setDiseAprvlState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const apiformodelgroupcolorbranch = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/discount/disc7`,
      {
        multi_loc: user?.branch,
        username: user?.name,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setBranchOption(result.data.branch);
    setcoloroption(result.data.color);
    setModelGroupOption(result.data.model_group);
    setLoanoption(result.data.Loantype);
    setFinancer(result.data.Financer)
    setInsurance(result.data.Insurance)
  };
  const [dates, setDates] = useState({
    Image: null,
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };

  const shouldDisableUpload = checkDoc?.some(
    (doc) => doc.SOURCE?.toUpperCase() === 'BOOKING'
  );
  const updatedataimage = async () => {
    if (!dates.Image) {
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("Image", dates.Image);
      formdata1.append("SRNo", '13');
      formdata1.append("branch", user?.branch);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Trans_ID", diseAprvlState?.booking_id);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setDiseAprvlState((prev) => ({
        ...prev,
        document: result.data,
      }));
    } catch (error) {

      console.error("Error fetching data:", error);
    }
  };

  const update = async () => {
    if (diseAprvlState?.reapp_remark == null || diseAprvlState?.reapp_remark == '') {
      Swal.fire({
        icon: "info",
        title: "Enter Reapproval Remark",
        text: "",
      });
      return;
    }
    setdisabled(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/reapproval`, diseAprvlState,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      console.log(result);
      Swal.fire({
        icon: "success",
        title: "Send For Reapproval",
        text: "",
      })
      setdisabled(false)

      Router.push(`/autovyn/account/discount/booking`)

      setDiseAprvlState(intialDise)

    } catch (err) {
      console.log(err)
      setdisabled(false)

    }

  };

  useEffect(() => {
    // Convert string values to numbers and calculate the sum
    const totalAmt =
      parseFloat(diseAprvlState.Cartel || 0) +
      parseFloat(diseAprvlState.Buffer || 0) +
      parseFloat(diseAprvlState.MGA || 0) +
      parseFloat(diseAprvlState.Exchange_Support || 0) +
      parseFloat(diseAprvlState.discount || 0)
    // If totalAmt is not a valid number, set it to 0
    const finalAmt = isNaN(totalAmt) ? 0 : totalAmt;
    // Update Dise_Amt in the state with the calculated sum or 0
    setDiseAprvlState(prevState => ({
      ...prevState,
      Dise_Amt: finalAmt.toString()
    }));

  }, [diseAprvlState.Cartel, diseAprvlState.Buffer, diseAprvlState.MGA, diseAprvlState.Exchange_Support, diseAprvlState.discount]);


  return (
    <div className="grid grid-cols-12 gap-0  ">
      <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-1 bg-white dark:bg-dark px-4  ">
      <h1 className=" font-bold flex gap-x-2 text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
          <FaClipboardCheck size={30} className="" title="Presale" />
          Discount ReApproval
        </h1>
        <div className="flex  flex-wrap gap-x-2">
          <Button variant={"update"} onClick={update} disabled={disabled}>
            Send for  Reapproval
          </Button>
          <Button variant={"print"} onClick={() => window.history.back()}>
            Back
          </Button>

        </div>
      </div>
      <div className="col-span-12  flex  dark:bg-primary dark:bg-opacity-10 shadow p-1">
        <div className="w-full grid grid-cols-12 gap-2 ml-2 mr-2 ">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              readOnly={true}
              value={diseAprvlState?.booking_id}
              name="booking_id"
              type="text"
              handleInputChange={handleInputChange}
              title="Booking Id"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              readOnly={true}
              value={diseAprvlState?.Pan_No}
              type="text"
              name="Pan_No"
              handleInputChange={handleInputChange}
              title="Pan Number"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              readOnly={true}
              selectedValue={diseAprvlState?.location}
              title={"Branch"}
              name={"location"}
              options={Branchoption}
              handleInputChange={handleInputChange}
              disabled

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput

              value={diseAprvlState?.Cust_Name}
              name="Cust_Name"
              type="text"
              handleInputChange={handleInputChange}
              title="Customer Name"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              readOnly={true}
              value={diseAprvlState?.Mob}
              name="Mob"
              type="text"
              handleInputChange={handleInputChange}
              title="Mobile Number"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Model Group"}
              name={"modl_group"}
              selectedValue={diseAprvlState.modl_group?.toString()}
              options={ModelGroupOption}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Model Varient"}
              name={"Modl_Var"}
              selectedValue={diseAprvlState.Modl_Var?.toString()}
              options={variant}
              handleInputChange={handleInputChange}
            />

          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"vehicle color"}
              name={"Veh_Clr"}
              selectedValue={diseAprvlState.Veh_Clr?.toString()}
              options={coloroption}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              readOnly={true}
              handleInputChange={handleInputChange}
              title="Variant code"
              name="Var_Cd"
              value={diseAprvlState?.Var_Cd}
              type="text"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              name="Fuel_Type"
              type="text"
              value={diseAprvlState?.Fuel_Type}
              handleInputChange={handleInputChange}
              title="Fuel Type"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Date"
              name="Curr_Date"
              type="date"
              value={diseAprvlState?.Curr_Date}

            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2 shadow  my-2">
        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              title={"Loan Type"}
              name={"Loan"}
              selectedValue={diseAprvlState.Loan?.toString()}
              options={Loanoption}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.9') && (
              <Ainput
                handleInputChange={handleInputChange}
                title="Loan Amount"
                value={diseAprvlState.Loan_Amount}
                name="Loan_Amount"
                type="number"
              />
            )}
          </div>
          {user?.Deal.includes('1.1.10') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
              <SelectSearch
                title={"Financer Name"}
                name={"Bank_Name"}
                selectedValue={diseAprvlState.Bank_Name?.toString()}
                options={Financer}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              value={diseAprvlState.MGA_Amt}
              name="MGA_Amt"
              handleInputChange={handleInputChange}
              title="MGA Amount (MRP)"
              type="number"
            />
            {user?.Deal.includes('1.1.15') && (
              <Ainput
                value={diseAprvlState.Vas}
                name="Vas"
                handleInputChange={handleInputChange}
                title="VAS"
                type="number"
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Insurance}
              options={yesNoforinsu}
              title={"Insurance (MI)"}
              name={"Insurance"}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.12') && (
              <SelectSearch
                selectedValue={diseAprvlState.Insurance_Company?.toString()}
                title={"Insurance Company"}
                name={"Insurance_Company"}
                options={Insurance}
                handleInputChange={handleInputChange}
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.RTO_Chrg}
              title={"RTO"}
              options={rto}
              name={"RTO_Chrg"}
              handleInputChange={handleInputChange}
            />
            <SelectSearch
              selectedValue={diseAprvlState.registration}
              title={"registration Type"}
              options={registration}
              name={"registration"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.EW}
              options={yesNo}
              title={"EW"}
              name={"EW"}
              handleInputChange={handleInputChange}
            />
            <SelectSearch
              selectedValue={diseAprvlState.CCP}
              options={yesNo}
              title={"CCP"}
              name={"CCP"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Loyalty_Card}
              options={yesNo}
              title={"Loyalty Card"}
              name={"Loyalty_Card"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.FastTeg}
              options={yesNo}
              title={"Fast Tag"}
              name={"FastTeg"}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Car_Exch}
              options={yesNo}
              title={"Old Car Exchnage"}
              name={"Car_Exch"}
              handleInputChange={handleInputChange}
            />
            {user?.Deal.includes('1.1.13') && (
              <Ainput
                handleInputChange={handleInputChange}
                title="Old Car Margin"
                value={diseAprvlState.Oldvalue}
                name="Oldvalue"
                type="number"
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.waiting}
              title={"On waiting"}
              name={"waiting"}
              options={yesNo}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex ">
            <AinputDate
              value={diseAprvlState.Delv_Date}
              name="Delv_Date"
              type="date"
              handleInputChange={handleInputChange}
              title="Expected Bill Date"
            />
            {user?.Deal.includes('1.1.15') && (

              <SelectSearch
                selectedValue={diseAprvlState.Stock_booking}
                title={"Stock booking"}
                name={"Stock_booking"}
                options={yesNo1}
                handleInputChange={handleInputChange}
              />
            )}
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 gap-2 flex">
            <Ainput
              value={diseAprvlState.Vehicle_Ageing}
              name="Vehicle_Ageing"
              type="number"
              handleInputChange={handleInputChange}
              title="Vehicle Ageing"
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2 shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            {user?.Deal.includes('1.1.15') && (
              <SelectSearch
                selectedValue={diseAprvlState.Year}
                title={"Model Year"}
                name={"Year"}
                options={Modelyear}
                handleInputChange={handleInputChange}
              />
            )}
            <Ainput
              handleInputChange={handleInputChange}
              title="Consumer offer"
              value={diseAprvlState?.Consumer}
              name="Consumer"
              type="number"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Corporate Offer"
              value={diseAprvlState?.Corporate}
              name="Corporate"
              type="number"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Exchange Offer"
              value={diseAprvlState?.Exch}
              name="Exch"
              type="number"

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Mssf Offer"
              value={diseAprvlState.mssfoffer}
              name="mssfoffer"
              type="number"
            />
          </div>
        </div>
      </div>

      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          {(user?.Deal.includes('1.1.1') || user?.Deal.includes('1.1.2')) && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              {user?.Deal.includes('1.1.1') && (
                <Ainput
                  value={diseAprvlState.Cartel}
                  name="Cartel"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Cartel"
                />
              )}
              {user?.Deal.includes('1.1.2') && (

                <Ainput
                  value={diseAprvlState.Buffer}
                  name="Buffer"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Buffer"
                />
              )}
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.discount}
              name="discount"
              type="number"
              handleInputChange={handleInputChange}
              title="Additional Discount Required"
            />
          </div>
          {(user?.Deal.includes('1.1.3') || user?.Deal.includes('1.1.4')) && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              {user?.Deal.includes('1.1.3') && (
                <Ainput
                  value={diseAprvlState.MGA}
                  name="MGA"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="MGA Discount"
                />
              )}
              {user?.Deal.includes('1.1.4') && (
                <Ainput
                  value={diseAprvlState.Exchange_Support}
                  name="Exchange_Support"
                  type="number"
                  handleInputChange={handleInputChange}
                  title="Exchange Support"
                />

              )}
            </div>
          )}

          {user?.Deal.includes('1.1.5') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.Dise_Amt}
                name="Dise_Amt"
                type="number"
                handleInputChange={handleInputChange}
                title={'Total Discount Amount'}
                disabled
              />
            </div>
          )}
          {user?.Deal.includes('1.1.6') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.Customer_Type}
                title={"Customer Type"}
                name={"Customer_Type"}
                options={Customer_Type}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          {user?.Deal.includes('1.1.7') && (
            <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.Approval_Type}
                title={"Approval Type"}
                name={"Approval_Type"}
                options={Approval_Type}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.remark_dse}
              title={"Remark"}
              name={"remark_dse"}
              options={RemarkOption}
              handleInputChange={handleInputChange}
            />
          </div>
          {diseAprvlState.remark_dse === 'Other' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.remark_dse_other}
                handleInputChange={handleInputChange}
                title="Enter The  Reason"
                name="remark_dse_other"
                type="text"
              />
            </div>
          )}
          {diseAprvlState.remark_dse === 'Out of Zone' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <Ainput
                value={diseAprvlState.remark_dse_other}
                handleInputChange={handleInputChange}
                title="Enter The City Name"
                name="remark_dse_other"
                type="text"
              />
            </div>
          )}
          {diseAprvlState.remark_dse === 'MD Reference' && (
            <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
              <SelectSearch
                selectedValue={diseAprvlState.remark_dse_other}
                title={"Mention The Reason"}
                name={"remark_dse_other"}
                options={RemarkOptionofmd}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">


          <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
            <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
              {user?.Deal.includes('1.1.8') && (
                <>
                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <label className="flex  uppercase text-xs font-bold mb-1">
                      co dealer /Compititor Dealer quotation
                    </label>
                    {/* <input
                type="file"
                accept="image/*"
                capture="environment"  // 'user' for front camera, 'environment' for rear camera
                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                onChange={(event) => handleFileChange(event)}
              /> */}
                    <input
                      type="file"
                      title="upload Policy"
                      name="uploadDoc"
                      onChange={(event) => handleFileChange(event)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-6 col-span-12">
                    <Button
                      variant={"outline"}
                      onClick={() => updatedataimage(1)}
                      disabled={shouldDisableUpload} // Disable if document exists
                      className="mx-auto text-xs mt-5 w-full"
                    >
                      Upload Document
                    </Button>
                  </div>
                  {diseAprvlState?.document && (
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-6">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${diseAprvlState?.document}`}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 flex">
            <Ainput
              value={diseAprvlState?.reapp_remark}
              handleInputChange={handleInputChange}
              disabled={old != 'null'}
              title="Reapproval Remark"
              name="reapp_remark"
              type="text"
              redlabel="****"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discount;
