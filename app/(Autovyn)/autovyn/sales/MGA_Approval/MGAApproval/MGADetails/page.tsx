"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useReactToPrint } from "react-to-print";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";

interface PurchaseReq {
  Req_Date: string | null;
  Cust_Id: string | null;
  EmpCode: string | null;
  VIN: string | null;
  Invoice_No: string | null;
  Created_By: string | null;
  srm: string | null;
  Location: string | null;
  MGAIssuedDMS: string | null;
  Cust_Name: string | null;
  Cust_Mobile: string | null;
  MGAPromisedAmt: string | null;
  Cust_Status: string | null;
  MGARequestedAmt: string | null;
  MGADiff: string | null;
  Ledg_Bal: string | null;
  ICM_Short_Access: string | null;
  Remark: string | null;
}

const PurchaseOrder = () => {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const compcode = searchParams.get("compcode");
  const aprcode = searchParams.get("aprcode");
  const UTD = searchParams.get("UTD");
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
    Cust_Id: null,
    EmpCode: null,
    srm: null,
    VIN: null,
    Invoice_No: null,
    MGAIssuedDMS: null,
    Cust_Status: null,
    Cust_Name: null,
    Cust_Mobile: null,
    Location: null,
    Created_By: null,
    MGAPromisedAmt: null,
    MGARequestedAmt: null,
    MGADiff: null,
    Ledg_Bal: null,
    ICM_Short_Access: null,
    Remark: null,
  };
  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [popupdata, setPopupdata] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [check, setCheck] = useState(true);
  const [remark, setRemark] = useState(null);
  const [aprdata, setaprdata] = useState([]);

  const handleInputChange = (name, value) => {
    if (name === "Remark") {
      setRemark(value);
    } else {
      setFormData((prevState) => {
        const updatedForm = {
          ...prevState,
          [name]: value,
        };

        // Ensure the values for MGAIssuedDMS, MGAPromisedAmt, and MGARequestedAmt are valid

        return updatedForm;
      });
    }
  };

  const CustomerDtl = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/CustomerDetailsForApprover`,
        {
          UTD: UTD,
          Appr_Code: aprcode,
        },
        {
          headers: {
            compcode: compcode,
          },
        }
      );

      const customerData = result.data.CustomerData;

      // Extract values for the calculation
      const MGAIssuedDMS = parseFloat(customerData.MGAIssuedDMS) || 0;
      const MGARequestedAmt = parseFloat(customerData.MGARequestedAmt) || 0;
      const MGAPromisedAmt = parseFloat(customerData.MGAPromisedAmt) || 0;

      // Calculate the difference: (promisedAmount - issuedAmount) - requestedAmount
      const finalDiff = MGAPromisedAmt - MGAIssuedDMS - MGARequestedAmt;
      console.log(finalDiff, "finalDiff in CustomerDtl");

      // Set formData with the calculated MGADiff
      setFormData((prev) => ({
        ...prev,
        ...customerData,
        MGADiff: finalDiff.toFixed(2), // Set MGADiff with the calculated value
      }));

      setPopupdata(result.data.CustomerDataDtl);

      if (result.data.Approve.length > 0) {
        setaprdata(result.data.Approve);
      }
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  useEffect(() => {
    CustomerDtl();
  }, [UTD]);

  const approver = async () => {
    if (aprdata.length == 0) {
      Swal.fire({
        icon: "info",
        title: `Cannot Approve`,
        text: " ...",
      });
      return;
    }
    const confirmed = await Swal.fire({
      icon: "warning",
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button

      const tran_id = [
        {
          id: aprdata.UTD,
          rowData: aprdata[0],
        },
      ];
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/MGAApproval/approveby2MGA`,
          {
            tran_id: tran_id,
            Appr_Code: aprcode,
            Remark: remark,
            open: true,
          },
          {
            headers: {
              compcode: compcode,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `Approved Successfully`,
          text: " ...",
        }).then(() => window.location.reload());
      } catch (err) {
        console.log(err, "jj");
        toast({
          title: `cannot Approve`,
          variant: "destructive",
        });
      }
      setIsClicked(false);
    }
  };

  const reject = async () => {
    if (aprdata.length == 0) {
      Swal.fire({
        icon: "info",
        title: `Cannot Reject`,
        text: " ...",
      });
      return;
    }
    const confirmed = await Swal.fire({
      icon: "warning",
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button

      const tran_id = [
        {
          id: aprdata.UTD,
          rowData: aprdata[0],
        },
      ];
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/MGAApproval/rejectby2forMGA`,
          {
            tran_id: tran_id,
            Appr_Code: aprcode,
            Remark: remark,
            open: true,
          },
          {
            headers: {
              compcode: compcode,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `Rejected Successfully`,
          text: " ...",
        }).then(() => window.location.reload());
      } catch (err) {
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
      }
      setIsClicked(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-6 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex items-center gap-2">
                <FaTag size={20} className="" title="Customer" />
                <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                  CUSTOMER DETAILS
                </h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-3 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date}
                type={"date"}
                title="Request Date"
                disabled
                name={"Req_Date"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-3 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Id}
                type={"text"}
                title="Customer Id"
                name={"Cust_Id"}
                disabled
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Name}
                type={"text"}
                title="Customer Name"
                disabled
                name={"Cust_Name"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.VIN}
                type={"text"}
                title="VIN"
                disabled
                name={"VIN"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Invoice_No}
                type={"text"}
                title="Invoice No"
                disabled
                name={"Invoice_No"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Mobile}
                type={"text"}
                title="Customer MobileNo"
                disabled
                name={"Cust_Mobile"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGAIssuedDMS}
                type={"text"}
                title="Issued MGA Amount"
                disabled
                name={"MGAIssuedDMS"}
                className="font-semibold"
              />
            </div>
          </div>

          <div className="">
            <MediumTitle text="MGA DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>

          <div className="grid grid-cols-12 w-full h-64 text-xs lg:text-sm items-start overflow-auto px-2">
            <table className="col-span-12 table-auto w-full uppercase text-xs font-bold shadow rounded-lg">
              <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                <tr className="border-b border-body-color">
                  <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                    SRNo
                  </th>
                  <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                    Customer Id
                  </th>
                  <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                    MGA Description
                  </th>
                  <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                    Quantity
                  </th>
                  <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                {popupdata &&
                  popupdata.map((vendor, index) => (
                    <tr key={index} className="hover:bg-grey cursor-pointer">
                      <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                        {vendor.UTD}
                      </td>
                      <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                        {vendor.Cust_Id}
                      </td>
                      <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                        {vendor.MGA_Description}
                      </td>
                      <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                        {vendor.Quantity}
                      </td>
                      <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                        {vendor.Amount}
                      </td>
                    </tr>
                  ))}

                {/* Total Amount Row */}
                <tr className="border-t-2 border-body-color">
                  <td className="border text-right px-2 py-2" colSpan="4">
                    Total Amount
                  </td>
                  <td className="border text-right px-2 py-2">
                    {/* Calculate the sum of amounts */}
                    {popupdata &&
                      popupdata
                        .reduce(
                          (acc, vendor) => acc + parseFloat(vendor.Amount || 0),
                          0
                        )
                        .toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-6 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-3 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl flex items-center gap-2">
                <FaTag size={20} className="text-xl" />
                MGA APPROVAL FORM
              </h1>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGAPromisedAmt}
                type={"text"}
                title="MGA Promised Amount"
                disabled
                name={"MGAPromisedAmt"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGAIssuedDMS}
                type={"text"}
                disabled
                title="MGA Issued Amount"
                name={"MGAIssuedDMS"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGARequestedAmt}
                type={"text"}
                title="MGA Request Amount"
                disabled
                name={"MGARequestedAmt"}
                className="font-semibold"
              />
            </div>
            <div className="col-span-12 lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGADiff}
                type={"text"}
                title="Difference"
                disabled
                className="font-semibold"
                name={"MGADiff"}
              />
            </div>
          </div>

          {/* CUSTOMER APPROVAL STATUS */}
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <label className="w-[600px] text-lg font-semibold ml-2">
                CUSTOMER APPROVAL STATUS
              </label>
            </div>
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Status?.toUpperCase()}
                type={"text"}
                disabled
                name={"Cust_Status"}
                className="font-semibold"
              />
            </div>
          </div>

          {/* LEDGER BALANCE */}
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <label className="w-96 text-lg font-semibold ml-2">
                LEDGER BALANCE
              </label>
            </div>
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Ledg_Bal}
                type={"text"}
                disabled
                className="font-semibold"
                name={"Ledg_Bal"}
              />
            </div>
          </div>

          {/* ICM(SHORT/ACCESS) */}
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <label className="w-96 text-lg font-semibold ml-2">
                ICM(SHORT/ACCESS)
              </label>
            </div>
            <div className="col-span-12 lg:col-span-6 flex items-center">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.ICM_Short_Access}
                type={"text"}
                disabled
                className="font-semibold"
                name={"ICM_Short_Access"}
              />
            </div>
          </div>

          {/* REMARK */}
          <div className="grid grid-cols-12 px-2 pb-2">
            <div className="col-span-12 lg:col-span-12 flex items-center">
              <Ainput
                handleInputChange={handleInputChange}
                value={remark}
                type={"text"}
                title="Remark"
                name={"Remark"}
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="grid grid-cols-12 px-2 pb-2 mt-4 gap-2">
            <div className="col-span-12 lg:col-span-6 flex items-center ">
              <Button variant={"update"} className="w-full" onClick={approver}>
                Approve
              </Button>
            </div>

            <div className="col-span-12 lg:col-span-6 flex items-center ">
              <Button variant={"print"} className="w-full" onClick={reject}>
                Reject
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
