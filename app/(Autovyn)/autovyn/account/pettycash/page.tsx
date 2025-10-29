"use client";

import React, { useState, useEffect } from "react";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { FaRupeeSign, FaUsers } from "react-icons/fa";
import SelectSearch from "@/components/atoms/Select";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { cn } from "@/lib/utils";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ATextArea from "@/components/atoms/textArea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AinputDate from "@/components/atoms/dateInput";
import { MdAccountCircle } from "react-icons/md";
import HashloaderComponent from "@/components/Templates/hashloader";

type UserDetails = {
  utd: number | null;
  Purpose: string | null;
  Remark: string | null;
  Req_Amount: number | 0;
  status: number | null;
};
function PettyCash() {
  const [allData, setAllData] = useState([]);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isloading, setisloading] = useState(false);
  const user = useCurrentUser();
  const [rowData, setRowData] = useState(null);
  const [userData, setUserdata] = useState<UserDetails>({
    utd: null,
    Comp_Code: "ompl",
    username: user?.name,
    Loc_Code: user?.branch,
    EmpCode: user?.EMPCODE,
    Requested_Date: "",
    Req_Amount: "",
    Purpose: "",
    Remark: "",
    status: null,
  });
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

  const [form, setForm] = useState({
    Comp_Code: "ompl",
    username: user?.name,
    Loc_Code: user?.branch,
    EmpCode: user?.EMPCODE,
    Status: "",
    Requested_Date: new Date().toISOString().split("T")[0],
    Req_Amount: "",
    Purpose: "",
    Remark: "",
    GEL_EMPCODE: user?.EMPCODE,
  });

  const handleRowDoubleClick = (row) => {
    console.log(row);
    setAPROVERAMOUNT({ ...APROVERAMOUNT, utd: row.utd });
    setRemarkValue({ ...remarkValue, utd: row.utd });
    setUserdata(row);
    setRowData(row);
    setIsDialogOpen(true);
  };

  const [APROVERAMOUNT, setAPROVERAMOUNT] = useState<APPROVER_AMOUNT>({
    utd: null,
    APPROVER_AMOUNT: null,
  });

  const [remarkValue, setRemarkValue] = useState({
    REMARK: "",
  });

  const handleAmountChange = (e) => {
    setAPROVERAMOUNT({ ...APROVERAMOUNT, APPROVER_AMOUNT: e.target.value });
  };

  const handleUpdateAmount = async () => {
    try {
      // Check if the status is "pending"
      if (userData.STATUS === "Pending") {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashEmpAmt`,
          {
            Comp_Code: "ompl",
            utd: APROVERAMOUNT.utd,
            Req_Amount: APROVERAMOUNT.APPROVER_AMOUNT,
            GEL_EMPCODE: user?.EMPCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        showSideAlert("Amount is updated", "success");
        setIsDialogOpen(false);
        setAPROVERAMOUNT("");
        fetchData();
      } else {
        // Notify the user if the status is not "pending"
        showSideAlert(
          "Amount can only be updated when the status is 'pending'.",
          "Oops..."
        );
        return;
      }
    } catch (error) {
      console.error("Error updating petty cash amount:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashView`,
        {
          Comp_Code: "ompl",
          empcode: user?.EMPCODE,
          GEL_EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      setAllData(response.data.Result);
      console.log(response.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
      setAllData([]);
    }
  };

  const handleInputChange = (name: any, value: any) => {
    setForm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleInputChange1 = (name: any, value: any) => {};

  const insertFormData = async () => {

    if(!form?.Req_Amount){
      
      Swal.fire({
        icon: "info",
        title: "Please Fill Requested Amount",
      });
      return
    }
    if(!form?.Purpose){
      
      Swal.fire({
        icon: "info",
        title: "Please Fill Purpose",
      });
      return
    }
    if(!form?.Remark){
      
      Swal.fire({
        icon: "info",
        title: "Please Fill Remark",
      });
      return
    }
    try {
      setisloading(true)
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/insertData`,
        form,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Data saved successfully",
      });
      setisloading(false)
      setForm({
        Comp_Code: "ompl",
        username: user?.name,
        Loc_Code: user?.branch,
        EmpCode: "OM0533",
        Status: "",
        Requested_Date: new Date().toISOString().split("T")[0],
        Req_Amount: "",
        Purpose: "",
        Remark: "",
        GEL_EMPCODE: user?.EMPCODE,
      });
      await fetchData();
    } catch (error) {
      setisloading(false)
      console.error("Error inserting data:", error);
    }finally{
      setisloading(false)
    }
  };

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const columns = [
    { Header: "S. No.", accessor: "utd" },
    {
      Header: "Request Date",
      accessor: "Requested_Date",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "Amount", accessor: "Req_Amount" },

    { Header: "Status", accessor: "STATUS" },
  ];

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-4">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MdAccountCircle size={34} />
                  <MediumTitle text="PETTYCASH RAISER" />
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="save" onClick={insertFormData}>
                    Save
                  </Button>
                  <Button variant="print" onClick={() => window.history.back()}>
                    Back
                  </Button>
                </div>
              </div>
            </div>

            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2">
              <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1"></div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 items-center justify-center my-2">
                <div className="p-1">
                  <Ainput
                    title="Date"
                    type="date"
                    name="Requested_Date"
                    value={form.Requested_Date}
                    handleInputChange={handleInputChange1}
                    disabled
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <div className="p-1">
                  <Ainput
                    title="Req Amount"
                    type="number"
                    name="Req_Amount"
                    value={form.Req_Amount}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <div className="p-1">
                  <ATextArea
                    title="Purpose"
                    type="text"
                    name="Purpose"
                    value={form.Purpose}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <div className="p-1">
                  <Ainput
                    title="Remark"
                    type="text"
                    name="Remark"
                    value={form.Remark}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="py-24"></div>
              <div className="p-4"></div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-8">
        <div className="justify-center p-4 ">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-start ">
                <MdAccountCircle size={34} className="" />
                <div className="p-1">
                  <MediumTitle text={`PETTYCASH Requests`} />
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  data={allData}
                  setsellectedrowdata={setsellectedrowdata}
                  height="350px"
                  columns={columns}
                  selectValue={"utd"}
                  onRowDoubleClick={handleRowDoubleClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
                <div className="py-9"></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full  max-w-screen-md xs:h-[400px]">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg gap-4 h-full p-4">
                  {/* S. No. and Requested Amount */}
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p className="pb-4">S. No.: {userData.utd}</p>
                    <p className="pb-4">
                      Requested Amount: {userData.Req_Amount}
                    </p>
                  </div>

                  {/* Remark and Purpose */}
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p className="pb-4">Remark: {userData.Remark}</p>
                    <p className="pb-4">Purpose: {userData.Purpose}</p>
                  </div>

                  {/* Status */}
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p className="pb-4">Status: {userData.STATUS}</p>
                  </div>

                  {/* Updated Amount and Update button */}
                  <div className="col-span-12 mt-4 flex items-center">
                    <div className="w-1/2 pr-2 ml-4">
                      <input
                        title="Updated Amount"
                        onChange={handleAmountChange}
                        value={APROVERAMOUNT.APPROVER_AMOUNT || ""}
                        type="number"
                        name="APPROVER_AMOUNT"
                        className="border-0 px-1.5 py-1.5 dark:bg-primary dark:bg-opacity-10 rounded text-sm shadow focus:outline-none focus:ring w-full transition-all duration-150"
                      />
                    </div>
                    <div className="w-1/2 pl-4">
                      <button
                        onClick={handleUpdateAmount}
                        style={{
                          backgroundColor: "green",
                          color: "white",
                          padding: "4px 16px",
                          borderRadius: "4px",
                          border: "none",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <HashloaderComponent isLoading={isloading} />
    </main>
  );
}

export default PettyCash;
