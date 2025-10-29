import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "./Context/FormDataContext";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import FileViewer from "../_FileViewer";



const Page: React.FC = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const handleInputChange = (name: any, value: any) => {
    setFormData((prevState) => ({
      ...prevState,
      Vendor: {
        ...prevState.Vendor,
        [name]: value,
      },
    }));
  };

  const vendordetails = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findinvoice`,
        {
          invoice_No: formData?.Vendor?.Invoice_No,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const updatedVendorData = result.data.Result;
      setFormData((prevState) => ({
        ...prevState,
        Vendor: {
          ...prevState.Vendor,
          Vendor_Name: updatedVendorData.ledg_name,
          Vendor_Number: updatedVendorData.ledg_ph1,
          Contact_Name: updatedVendorData.Ledg_Abbr,
          Email: updatedVendorData.ledg_email,
          Phone_No: updatedVendorData.ledg_ph2,
          city: updatedVendorData.Ledg_City,
          address: updatedVendorData.Ledg_Add1,
          Vendor_Code: updatedVendorData.Ledg_Code,
          Invoice_Date: updatedVendorData.Purchase_Date,
        },
        Finance: {
          ...prevState.Finance,
          Vendor: updatedVendorData.ledg_name,
        }
      }));

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!formData?.Vendor?.Invoice_No) {
      vendordetails();
    }
  }, []);

  const HandleVendorButton = async () => {
    window.open(
      `${process.env.NEXT_PUBLIC_URL_FRONTEND}/autovyn/asset/vendorMaster`,
      "_blank"
    );
  };

  return (
    <div>
      <div className=" w-full  p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 mt-1">
        <div className="grid grid-cols-12 gap-1 p-2">
          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <Ainput
              title={"Invoice Number"}
              type={"text"}
              name="Invoice_No"
              value={formData?.Vendor?.Invoice_No}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-2 mt-6">
            <Button variant={"update"} onClick={vendordetails} className="mr-2 ml-2" size={"sm"}>
              Get Details
            </Button>
            <Button
              type="button"
              className=""
              onClick={HandleVendorButton}
              variant={"save"}
              size={"sm"}
            >
              Add Vendor
            </Button>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Vendor Name"}
              type={"text"}
              name="Vendor_Name"
              value={formData?.Vendor?.Vendor_Name}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Vendor Mobile Number"}
              type={"text"}
              name="Vendor_Number"
              value={formData?.Vendor?.Vendor_Number}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Contact Name"}
              type={"text"}
              name="Contact_Name"
              value={formData?.Vendor?.Contact_Name}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Email"}
              type={"email"}
              name="Email"
              value={formData?.Vendor?.Email}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Phone No"}
              type={"number"}
              name="Phone_No"
              value={formData?.Vendor?.Phone_No}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"City"}
              type={"text"}
              name="city"
              value={formData?.Vendor?.city}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6  lg:col-span-4">
            <Ainput
              title={"Address"}
              type={"text"}
              name="address"
              value={formData?.Vendor?.address}
              handleInputChange={handleInputChange}
            />
          </div>
          {formData?.Vendor?.Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-1">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Vendor?.Document}`}
                      />
                    </div>
                  )}
        </div>
      </div>
    </div>
  );
};
export default Page;
