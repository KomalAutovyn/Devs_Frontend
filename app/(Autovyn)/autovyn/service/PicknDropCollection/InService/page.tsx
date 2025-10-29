"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Fselect from "@/components/atoms/Fselect";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState, useMemo } from "react";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import { useSearchParams } from "next/navigation";
import DataTable from "@/components/Templates/reactTable";
import { FaTools } from "react-icons/fa";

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
  Veh_Req: string | null;
  Req_Date: string | null;
  Customer_Name: string | null;
  Service_Type: string | null;
  From_Branch: string | null;
  Driver_Name: string | null;
  Vehicle_InBy: string | null;
  Cust_Mob: string | null;
  Visit_Purpose: string | null;
  Created_By: string | null;
  Location: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const Tran_id1 = searchParams.get("Tran_id1");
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
    Veh_Req: null,
    Req_Date: getCurrentDate(),
    Customer_Name: null,
    Vehicle_InBy: null,
    From_Branch: null,
    Driver_Name: null,
    Service_Type: null,
    Cust_Mob: null,
    Visit_Purpose: null,
    Created_By: user?.EMPCODE,
    Location: user?.branch,
  };
  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [branch, setBranch] = useState([]);
  const [errors, setErrors] = useState({});
  const [Driver, setDriver] = useState([]);

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    let isValid = true;
    if (!value) {
      isValid = true;
    } else if (name === "Cust_Mob") {
      isValid = !value || validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value ? !isValid : false,
    }));
  };

  const AddBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBranch(result.data.branch);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Drivername = async () => {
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
      setDriver(result.data?.DriverQueryData);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    Drivername();
    AddBranch()
  }, []);

  const PurposeOption = [
    { value: "1", label: "Service" },
    { value: "2", label: "BodyShop" },
    { value: "3", label: "Others/Enquiry" },
    { value: "4", label: "InterBranch" },
  ];

  const VehicleInByData = [
    { value: "1", label: "Customer" },
    { value: "2", label: "Pick & Drop" },
  ];

  const ServiceTypeOption = [
    { value: "1", label: "First Service" },
    { value: "2", label: "Second Service" },
    { value: "3", label: "Third Service" },
    { value: "4", label: "Paid Service" },
  ];

  const SaveData = async () => {
    const isValidMobile =
      !formData.Cust_Mob || validateMobile(formData.Cust_Mob);

    if (!isValidMobile) {
      showSideAlert("Invalid Customer Mobile Number", "info");
      return;
    }

    if (!formData.Veh_Req) {
      showSideAlert("Enter Vehicle RegNo.", "info");
      return;
    }
    if (!formData.Customer_Name) {
      showSideAlert("Enter Customer Name", "info");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/SaveInService`,
        {
          Formdata: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: `Data Saved Successfully`,
        text: " ...",
      });
      setFormData(initialPurchaseReq);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
  <div className="flex flex-col sm:flex-row items-center justify-between py-1">
    <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
      <FaTools className="text-gray-700 dark:text-white" />
      IN SERVICE FORM
    </h1>

    {/* Buttons */}
    <div className="flex flex-wrap gap-x-2">
      <Button variant={"print"} onClick={() => window.history.back()}>
        Back
      </Button>

      {/*
      <Button variant={"save"}>Apply Purchase Request</Button>
      <Button variant={"update"} onClick={Printdata}>
        Print
      </Button>
      */}
    </div>
  </div>
</div>


          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Veh_Req}
                type={"text"}
                title="Vehicle Reg No."
                name={"Veh_Req"}
              />
            </div>
            {/* <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                title="branch"
                options={branch}
                name={"Location"}
                handleInputChange={handleInputChange}
                selectedValue={formData.Location?.toString()}
              />
            </div> */}
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Name}
                type={"text"}
                title="Customer Name"
                name={"Customer_Name"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Mob}
                type={"number"}
                title="Customer Mobile"
                name={"Cust_Mob"}
                errorMessage={errors.Cust_Mob ? "Invalid Number" : ""}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name="Visit_Purpose"
                options={PurposeOption}
                handleInputChange={handleInputChange}
                title={"Purpose of Visit"}
                selectedValue={formData.Visit_Purpose}
              />
            </div>
            {formData.Visit_Purpose == "1" && (
              <div className="col-span-12 lg:col-span-3 md:col-span-6">
                <SelectSearch
                  name="Service_Type"
                  options={ServiceTypeOption}
                  handleInputChange={handleInputChange}
                  title={"Service Type"}
                  selectedValue={formData.Service_Type}
                />
              </div>
            )}
            {formData.Visit_Purpose == "4" && (
              <div className="col-span-12 lg:col-span-3 md:col-span-6">
                <SelectSearch
                  redlabel="*"
                  title={"From Branch"}
                  selectedValue={formData.From_Branch}
                  name={"From_Branch"}
                  options={branch} // Assuming `branch` is an array of branch options
                  handleInputChange={handleInputChange}
                />
              </div>
            )}
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name="Vehicle_InBy"
                options={VehicleInByData}
                handleInputChange={handleInputChange}
                title={"Vehicle In By"}
                selectedValue={formData.Vehicle_InBy}
              />
            </div>{" "}
            {formData.Vehicle_InBy == "2" && (
              <div className="col-span-12 lg:col-span-3 md:col-span-6">
                <Fselect
                  name="Driver_Name"
                  option={Driver}
                  handleInputChange={handleInputChange}
                  title={"Driver Name"}
                  initialValue={formData.Driver_Name?.toString()}
                  disabled={Tran_id1}
                  className={Tran_id1 ? "font-bold" : "font-normal"}
                />
              </div>
            )}
          </div>

          <div className=" flex justify-center">
            <Button variant={"save"} className="w-28 my-2" onClick={SaveData}>
              IN
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
