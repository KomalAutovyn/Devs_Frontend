"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import MediumTitle from "@/components/atoms/MediumTitle";
import Acheckbox from "@/components/atoms/Checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import LedgerTable from "@/components/Templates/LedgerTable";
import SmallTitle from "@/components/atoms/smallTitle";
 
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Einput from "@/components/atoms/Einput";

const VoucherTag = () => {
  const { formData, setFormData } = useFormData();
  const [Branch, setBranch] = useState([]);
  const user = useCurrentUser();

  const handleEmpChange = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/findMasters`,
      {
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    // console.log(response.data);
    setBranch(response.data.AllBranches);
  };

  useEffect(() => {
    handleEmpChange();
  }, []);

  const columns = [
    { Header: "Branch Name", width: 10, align: "center" },
    { Header: "Budgeted Amount", width: 10, align: "center" },
  ];
  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  const [branchData, setBranchData] = useState(Branch.map(branch => ({ ...branch, budgetedAmount: '' })));

  const handleInputChange1 = (index, value) => {
    // Check if the index is valid
    if (index >= 0 && index < branchData.length) {
      const updatedBranchData = [...branchData];
      updatedBranchData[index] = { ...updatedBranchData[index], budgetedAmount: value };
      setBranchData(updatedBranchData);
    }
  };
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Voucher Tag List" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-4 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="vinNumber"
              value={formData.vinNumber}
              handleInputChange={handleInputChange}
              label="VIN Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="chassisNumber"
              value={formData.chassisNumber}
              handleInputChange={handleInputChange}
              label="Chassis Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="engineNumber"
              value={formData.engineNumber}
              handleInputChange={handleInputChange}
              label="Engine Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="registrationNumber"
              value={formData.registrationNumber}
              handleInputChange={handleInputChange}
              label="Registration Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="insurancePolicyNumber"
              value={formData.insurancePolicyNumber}
              handleInputChange={handleInputChange}
              label="Insurance Policy Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="insuranceRequestId"
              value={formData.insuranceRequestId}
              handleInputChange={handleInputChange}
              label="Insurance Request ID"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="extendedWarrantyNumber"
              value={formData.extendedWarrantyNumber}
              handleInputChange={handleInputChange}
              label="Extended Warranty (EW) Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="fastagNumber"
              value={formData.fastagNumber}
              handleInputChange={handleInputChange}
              label="Fastag Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="nexaCardNumber"
              value={formData.nexaCardNumber}
              handleInputChange={handleInputChange}
              label="Nexa Card Number"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="autoCardNumber"
              value={formData.autoCardNumber}
              handleInputChange={handleInputChange}
              label="Auto Card Number"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="flex justify-center ">
          <div className="overflow-y-auto max-h-96 w-full ">
            <table className="min-w-full border-collapse border border-gray-200 shadow-lg">
              <thead>
                <tr className="bg-white dark:bg-dark">
                  <th className="py-2 px-4 border-b border-gray-300 text-left">
                    BRANCH NAME
                  </th>
                  <th className="py-2 px-4 border-b border-gray-300 text-left">
                    BUDGETED AMOUNT
                  </th>
                </tr>
              </thead>
              <tbody>
                {Branch.map((branch, index) => (
                  <tr key={index} className="bg-gray-50">
                    <td className="py-2 px-4 border-b border-body-color">
                      {branch.Godw_Name}
                    </td>
                    <td className="py-2 px-4 border-b border-body-color">
                    <Einput
                  type="number"
                  value={branch.budgetedAmount}
                  onChange={e => handleInputChange1(index, e.target.value)}
                  className="w-full px-2 py-1 rounded focus:outline-none focus:ring focus:border-blue-300"
                />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoucherTag;
