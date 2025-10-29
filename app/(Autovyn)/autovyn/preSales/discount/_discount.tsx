"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const yesNo: { value: number; label: string }[] = [
  { value: 0, label: "No" },
  { value: 1, label: "Yes" },
];
const rto: { value: number; label: string }[] = [
  { value: 0, label: "Permanent" },
  { value: 1, label: "Temporary" },
];

const status: { value: number; label: string }[] = [
  { value: 1, label: "Approved" },
  { value: 2, label: "Rejected" },
];
const registration: { value: string; label: string }[] = [
  { value: "Rto In-House", label: "Rto In-House" },
  { value: "Rto Self", label: "Rto Self" },
];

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
  reapp_remark?: string;
  reapp_emp?: string | null;
  Created_by?: string | null;
}

const Discount = ({ backpage, rowdata, dataapi }) => {
  const user = useCurrentUser();
  const [diseAprvlState, setDiseAprvlState] = useState<DiseAprvlState>({
    Mob: null,
    amount2: null,
    Pan_No: null,
    Cust_Name: null,
    modl_name: "n",
    Veh_Clr_Name: null,
    Loan: null,
    Insurance: null,
    RTO_Chrg: null,
    Loyalty_Card: null,
    Car_Exch: null,
    FastTeg: null,
    empname: null,
    RM: "s",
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
    reapp_remark: "",
  });

  const [Loanoption, setLoanoption] = useState([]);
  const [empoptions, setEmpoptions] = useState([]);
  const [branch, setBranch] = useState([]);
  useEffect(() => {
    setDiseAprvlState(rowdata);
    apiformodelgroupcolorbranch();
  }, []);

  const handleModelChange = async (name, value) => {
    console.log(name, value);
  };

  const handleInputChange = (name, value) => {
    setDiseAprvlState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const apiformodelgroupcolorbranch = async () => {
    //api for employee and loan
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
    // console.log(result)
    setLoanoption(result.data.Loantype);
    setEmpoptions(result.data.emp);
    setBranch(result.data.branch);
  };

  const update = async () => {
    console.log(diseAprvlState);
    if (
      diseAprvlState.Approved_amt == "" ||
      diseAprvlState.Approved_amt == null
    ) {
      Swal.fire({
        icon: "info",
        title: "  Please Fill Approved Amount",
        text: "",
      });
    } else if (diseAprvlState.Remark == "" || diseAprvlState.Remark == null) {
      Swal.fire({
        icon: "info",
        title: "  Please  Fill Remark ",
        text: "",
      });
    } else {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountapproval1`,
        {
          username: user?.name,
          Tran_id: diseAprvlState.tran_id,
          status: diseAprvlState.Status,
          amount2: diseAprvlState.Approved_amt,
          remark2: diseAprvlState.Remark,
        },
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
        title: "Update Successfully",
        text: "",
      });
      backpage();
      dataapi();
    }
  };

  return (
    <div className="grid grid-cols-12 gap-0  ">
      <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-1 bg-white dark:bg-dark px-4  ">
        <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
          Discount Approval
        </h1>
        <div className="flex  flex-wrap gap-x-2">
          <Button variant={"update"} onClick={update}>
            update
          </Button>
          <Button variant={"print"} onClick={backpage}>
            back
          </Button>
        </div>
      </div>
      <div className="col-span-12  flex  dark:bg-primary dark:bg-opacity-10 shadow ">
        <div className="w-full grid grid-cols-12 gap-2 ml-2 mr-2 ">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
            <Ainput
              readOnly={true}
              value={diseAprvlState.booking_id}
              name="booking_id"
              type="text"
              handleInputChange={handleInputChange}
              title="Booking Id"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Pan_No}
              type="text"
              name="Pan_No"
              handleInputChange={handleInputChange}
              title="Pan Number"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.location}
              title={"Branch"}
              name={"location"}
              options={branch}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Cust_Name}
              name="Cust_Name"
              type="text"
              handleInputChange={handleInputChange}
              title="Customer Name"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Mob}
              name="Mob"
              type="text"
              handleInputChange={handleInputChange}
              title="Mobile Number"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              title={"Model Group"}
              type="text"
              name={"Modl_Group_Name"}
              value={diseAprvlState.Modl_Group_Name}
              handleInputChange={handleModelChange}

            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.modl_name}
              title={"Model Varient"}
              type="text"
              name={"modl_name"}
              handleInputChange={handleInputChange}

            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              title={"Color"}
              name={"Veh_Clr_Name"}
              value={diseAprvlState.Veh_Clr_Name}
              type="text"
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Variant code"
              name="Var_Cd"
              value={diseAprvlState.Var_Cd}
              type="text"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              name="Fuel_Type"
              type="text"
              value={diseAprvlState.Fuel_Type}
              handleInputChange={handleInputChange}
              title="Fuel Type"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Date"
              name="Curr_Date"
              type="date"
              value={diseAprvlState.Curr_Date}
              disabled={true}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10  shadow  my-2 pl-2 pr-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Loan Type"}
              name={"Loan"}
              selectedValue={diseAprvlState.Loan}
              options={Loanoption}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.MGA_Amt}
              name="MGA_Amt"
              handleInputChange={handleInputChange}
              title="MGA Amount"
              type="number"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Insurance}
              options={yesNo}
              title={"Insurance"}
              name={"Insurance"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.RTO_Chrg}
              title={"RTO"}
              options={rto}
              name={"RTO_Chrg"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.registration}
              title={"registration Type"}
              options={registration}
              name={"registration"}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={`${diseAprvlState.EW}`}
              options={yesNo}
              title={"EW"}
              name={"EW"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={`${diseAprvlState.CCP}`}
              options={yesNo}
              title={"CCP"}
              name={"CCP"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Loyalty_Card}
              options={yesNo}
              title={"Loyalty Card"}
              name={"Loyalty_Card"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.FastTeg}
              options={yesNo}
              title={"Fast Tag"}
              name={"FastTeg"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Car_Exch}
              options={yesNo}
              title={"Old Car Exchnage"}
              name={"Car_Exch"}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={`${diseAprvlState.waiting}`}
              title={"On waiting"}
              name={"waiting"}
              options={yesNo}
              handleInputChange={handleInputChange}
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Delv_Date}
              name="Delv_Date"
              type="date"
              handleInputChange={handleInputChange}
              title="Expected Bill Date"
              disabled={true}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2 shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Consumer offer"
              value={diseAprvlState.Consumer}
              name="Consumer"
              type="number"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Corporate Offer"
              value={diseAprvlState.Corporate}
              name="Corporate"
              type="number"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              handleInputChange={handleInputChange}
              title="Exchange Offer"
              value={diseAprvlState.Exch}
              name="Exch"
              type="number"
              disabled={true}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Dise_Amt}
              name="Dise_Amt"
              type="text"
              handleInputChange={handleInputChange}
              title="Additional Discount Required"
              disabled={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-12 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.remark_dse}
              handleInputChange={handleInputChange}
              title="Remark"
              name="remark_dse"
              type="text"
              disabled={true}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 pl-2 pr-2  shadow my-2">
        <div className="w-full grid grid-cols-12 gap-2 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              selectedValue={diseAprvlState.Status}
              title={"status"}
              name={"Status"}
              options={status}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Approved_amt}
              name="Approved_amt"
              type="number"
              handleInputChange={handleInputChange}
              title="Amount"
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={diseAprvlState.Remark}
              name="Remark"
              type="text"
              handleInputChange={handleInputChange}
              title="Remark"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discount;
