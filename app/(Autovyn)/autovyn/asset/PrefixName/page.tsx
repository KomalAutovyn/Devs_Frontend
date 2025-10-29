"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AiOutlineAudit } from "react-icons/ai";

interface PurchaseReq {
  Prefix_Name: string | null;
  Prefix_Code: string | null;
}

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

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const initialPurchaseReq: PurchaseReq = {
    Prefix_Name: null,
    Prefix_Code: null,
  };

  const [formDataArray, setFormDataArray] = useState<PurchaseReq[]>([
    { Prefix_Name: null, Prefix_Code: null },
    { Prefix_Name: null, Prefix_Code: null },
  ]);

  const handleInputChange = (index: number, name: string, value: string) => {
    const updatedFormData = [...formDataArray];
    updatedFormData[index] = {
      ...updatedFormData[index],
      [name]: value,
    };
    setFormDataArray(updatedFormData);
  };

  const savedata = async () => {
    console.log(formDataArray, "formdat");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/SavePrefix`,
        formDataArray,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "result.data");
      if (result.data.Status === true) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Your request is submitted successfully.",
        });
        // setFormDataArray([initialPurchaseReq]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const showprefix = async () => {
    console.log("1");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/showprefix`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.Result, "result.data.Result");
      if (result.data.Result.length > 0) {
        setFormDataArray(result.data.Result);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    showprefix();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              {/* Left side: Icon + Title */}
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl flex items-center gap-2">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                SET PREFIX NAME
              </h1>

              {/* Right side: Buttons */}
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"update"} onClick={savedata}>
                  Add Prefix
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>

          {formDataArray.map((formData, index) => (
            <div key={index} className="grid grid-cols-12 gap-2 p-2">
              <div className="col-span-12 lg:col-span-6 md:col-span-6">
                <label
                  htmlFor={`Prefix_Name_${index}`}
                  className="flex  text-xs font-bold mt-1"
                >
                  Prefix Name
                </label>
                <input
                  name="Prefix_Name"
                  type="text"
                  value={formData.Prefix_Name || ""}
                  onChange={(e) =>
                    handleInputChange(index, "Prefix_Name", e.target.value)
                  }
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="col-span-12 lg:col-span-6 md:col-span-6">
                <label
                  htmlFor={`Prefix_Code_${index}`}
                  className="flex  text-xs font-bold mt-1"
                >
                  Prefix Code
                </label>
                <input
                  name="Prefix_Code"
                  type="text"
                  value={formData.Prefix_Code || ""}
                  onChange={(e) =>
                    handleInputChange(index, "Prefix_Code", e.target.value)
                  }
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
