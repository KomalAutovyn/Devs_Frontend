"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import React, { useState } from "react";
const columns = [
  { Header: "POLICY_NO", accessor: "POLICY_NO" },
  { Header: "Registration_No", accessor: "Registration_No" },
  { Header: "Chassis_No", accessor: "Chassis_No" },
  { Header: "Customer_Name", accessor: "Customer_Name" },
  { Header: "Mobile_No", accessor: "Mobile_No" },
  { Header: "Email_Id", accessor: "Email_Id" },
  { Header: "City", accessor: "City" },
  { Header: "Policy_Date", accessor: "Policy_Date" },
  { Header: "Model", accessor: "Model" },
  {
    Header: "AMOUNT",
    accessor: "TRANSACTION_AMOUNT",
    align: "right",
  },
  { Header: "Insurance_Company", accessor: "Insurance_Company" },
];
const Data = [
  {
    POLICY_NO: "POL001",
    Registration_No: "REG001",
    Chassis_No: "CHS001",
    Customer_Name: "John Doe",
    Mobile_No: "1234567890",
    Email_Id: "john.doe@example.com",
    City: "New York",
    Model: "Baleno Xyz",
    Policy_Date: "2024-04-01", // Date format: YYYY-MM-DD
    TRANSACTION_AMOUNT: 5000,
    Insurance_Company: "ABC Insurance",
  },
];
const Insurance = () => {
  const user = useCurrentUser();
  const { toast } = useToast();

  const [uploadedFile, setUploadedFile] = useState(null);

  const handletableclick = (row) => {
    console.log(row);
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setUploadedFile(file);
  };

  const handleImport = async () => {
    try {
      const formData = new FormData();
      formData.append("excel", uploadedFile, uploadedFile.name);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/savedinsurance`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      console.log(response);

      if (response.status == 200) {
        toast({
          title: "Insurance Imported Successfully",
          variant: "default",
        });
      }

      console.log("File uploaded successfully:", response.data);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };
  return (
    <main className="grid grid-cols-12 w-full">
      <section className="py-1 bg-blueGray-50 lg:col-span-12 col-span-12">
        <div className="w-full  px-1 mt-1 ">
          <div className="relative flex dark:bg-primary dark:bg-opacity-10 flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-100 border-0">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-between py-1">
                <MediumTitle text={"Insurance Import"} />
              </div>
            </div>
            <div className="flex-auto px-1 py-6  pt-0">
              <SmallTitle text={"Please Prepare Excel In Below  Formate"} />
              <DataTable
                columns={columns}
                data={Data}
                onRowDoubleClick={handletableclick}
                title={""}
              />
              <MediumTitle text={"Upload Excel"} />
              <div className="flex gap-x-3">
                <div className="w-3/4 p-1">
                  <input
                    type="file"
                    className="flex h-9 w-full  rounded-md dark:bg-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    onChange={handleFileChange}
                  />
                </div>
                <Button
                  variant={"update"}
                  onClick={handleImport}
                  className="mt-1"
                >
                  Import Excel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}; //

export default Insurance;
