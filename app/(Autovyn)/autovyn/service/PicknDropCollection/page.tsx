"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import { useSearchParams } from "next/navigation";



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

interface PurchaseReq {
  Req_Date: string | null;
  Time: string | null;
  Veh_Req: string | null;
  Customer_Name: string | null;
  Customer_Mob: string | null;
  Performa_Inv: string | null;
  Bill_No: string | null;
  Inv_Amt: string | null;
  Driver_Name: string | null;
  Driver_Mob: string | null;
  Mode_Payment: string | null;
  Amount_Paid: string | null;
  Short_Access: string | null;
  Created_By: string | null;
  Location: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const search = searchParams.get("Tran_id");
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

  const initialPurchaseReq: PurchaseReq = {
    Req_Date: getCurrentDate(),
    Time: new Date().toLocaleTimeString("en-US", { hour12: false }).slice(0, 5),
    Veh_Req: null,
    Customer_Name: null,
    Customer_Mob: null,
    Performa_Inv: null,
    Bill_No: null,
    Inv_Amt: null,
    Driver_Name: null,
    Driver_Mob: null,
    Amount_Paid: null,
    Mode_Payment: null,
    Short_Access: null,
    Created_By: user?.name,
    Location: user?.branch,
  };
  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [PaymentMode, setPaymentMode] = useState([]);
  const [errors, setErrors] = useState({});
  const handleInputChange = (name, value) => {
    
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };

      // Calculate Short_Access based on Inv_Amt and Amount_Paid
      if (name === 'Amount_Paid') {
        const amountPaid = parseFloat(value) || 0;
        const invAmt = parseFloat(prevData.Inv_Amt) || 0;
        updatedData.Short_Access = (invAmt - amountPaid).toFixed(2);  // set the difference in Short_Access
      }
      
      return updatedData;
    });
    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "Cust_Mobile") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true,
    }));
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const SaveData = async () => {
    console.log(formData, "formData");

    const isValidMobile = validateMobile(formData.Customer_Mob);
    if (!isValidMobile) {
      showSideAlert("Invalid Customer Mobile Number", "info");
      return;
    }
    const isValidMobile1 = validateMobile(formData.Driver_Mob);
    if (!isValidMobile1) {
      showSideAlert("Invalid Driver Mobile Number", "info");
      return;
    }
    
    
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/SavePicknDrop`,
        {
          Formdata: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      )

      Swal.fire({
        icon: "success",
        title: `Data Saved Successfully`,
        text: " ...",
      });
      setFormData(initialPurchaseReq);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const FillData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FillData`,
        {
          Bill_No: formData.Bill_No,
          Loc_Code: formData.Location,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "komalnuwal");
      setFormData((prev) => ({
        ...prev,
        Veh_Req: result.data.Veh_Req,
        Customer_Name: result.data.Customer_Name,
        Customer_Mob: result.data.Customer_Mob,
        Inv_Amt: result.data.Inv_Amt,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const FillDatabyRegNo = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FillDatabyRegNo`,
        {
          Reg_No: formData.Veh_Req,
          Loc_Code: formData.Location,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "komalnuwal");
      setFormData((prev) => ({
        ...prev,
        Customer_Name: result.data.Customer_Name,
        Customer_Mob: result.data.Customer_Phone,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const PaymentModeData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PaymentMode`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "komalnuwal");
      setPaymentMode(result.data);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const PickDropViewForUpdate = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PickDropViewForUpdate`,
        {
          Tran_id: search,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "dkddkdk");
      const formattedDate = new Date(result.data.Req_date)
        .toISOString()
        .split("T")[0];
      const timeUTC = new Date(result.data.time)
        .toISOString()
        .substring(11, 16);

      setFormData((prev) => ({
        ...prev,
        Req_Date: formattedDate,
        Time: timeUTC,
        Veh_Req: result.data.Veh_Req,
        Customer_Name: result.data.Customer_Name,
        Customer_Mob: result.data.Customer_Mob,
        Performa_Inv: result.data.Performa_Inv,
        Bill_No: result.data.Bill_No,
        Inv_Amt: result.data.Inv_Amt,
        Driver_Name: result.data.Driver_Name,
        Driver_Mob: result.data.Driver_Mob,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };


  const Updatedata = async () => {
    console.log(formData, "formData");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/UpdateDataforPicknDrop`,
        {
          Formdata: formData,
          tran_id: search
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: `Data Updated Successfully`,
        text: " ...",
      });
      window.history.back()
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  useEffect(() => {
    PickDropViewForUpdate();
  }, [search]);

  useEffect(() => {
    FillData();
  }, [formData.Bill_No]);

  useEffect(() => {
    FillDatabyRegNo();
  }, [formData.Veh_Req]);

  useEffect(() => {
    PaymentModeData();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                PICK AND DROP FORM
              </h1>
              <div className="flex  flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  BACK
                </Button>

                {/* <Button variant={"save"}>Apply Purchase Request</Button> */}

                {/* <Button variant={"update"} onClick={Printdata}>
                  Print
                </Button> */}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date?.slice(0, 10)}
                type={"date"}
                title="Date"
                name={"Req_Date"}
                disabled
                className={'font-bold'}
              />
            </div>
            <div className="col-span-12  lg:col-span-1  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Time}
                type={"time"}
                title="Time"
                name={"Time"}
                disabled
                className={'font-bold'}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Bill_No}
                type={"text"}
                title="Bill No."
                name={"Bill_No"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Veh_Req}
                type={"text"}
                title="Vehicle Reg No."
                name={"Veh_Req"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Name}
                type={"text"}
                title="Customer Name"
                name={"Customer_Name"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Mob}
                type={"text"}
                title="Customer Mobile No"
                name={"Customer_Mob"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
                errorMessage={errors.Customer_Mob ? "Invalid Number" : ""}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Performa_Inv}
                type={"text"}
                title="Performa Invoice No"
                name={"Performa_Inv"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Inv_Amt}
                type={"text"}
                title="Invoice Amount"
                name={"Inv_Amt"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Driver_Name}
                type={"text"}
                title="Driver Name"
                name={"Driver_Name"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Driver_Mob}
                type={"text"}
                title="Driver MobileNo"
                name={"Driver_Mob"}
                disabled = {search}
                className={search? `font-bold`: `font-normal`}
                errorMessage={errors.Driver_Mob ? "Invalid Number" : ""}
              />
            </div>

            <div className=" w-full col-span-12">
              <MediumTitle text="PAYMENT DETAIL" />
              <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className=" text-body-color m-3" />
              </div>
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name="Mode_Payment"
                options={PaymentMode}
                handleInputChange={handleInputChange}
                title={"Mode of Payement"}
                selectedValue={formData.Mode_Payment}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Amount_Paid}
                type={"text"}
                title="Amount Paid"
                name={"Amount_Paid"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Short_Access}
                type={"text"}
                title="Short/Access"
                name={"Short_Access"}
              />
            </div>
          </div>
          <div className="flex justify-center mt-4">
            {search ? (
              <Button
                variant={"update"}
                className="px-16 my-2"
                onClick={Updatedata}
              >
                Update
              </Button>
            ) : (
              <Button
                variant={"save"}
                className="px-16 my-2"
                onClick={SaveData}
              >
                Save
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
