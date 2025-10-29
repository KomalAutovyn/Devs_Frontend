
"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { FaUsers } from "react-icons/fa";
import SmallTitle from "@/components/atoms/smallTitle";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "@/components/Templates/reactTable";
import MediumTitle from "@/components/atoms/MediumTitle";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Image from "next/image";
import { useToast } from "@/components/ui/use-toast";
import AinputDate from "@/components/atoms/dateInput";

type MisspunchData = {
  MP_Date: Date | null;
  MP_To_Date: Date | null;
  Type: number | null;
  In_Time: string | null;
  Out_Time: number | null;
  MP_Reason: number | null;
  MP_Remark: number | null;
  Spl_Remark: string | null
};

type FormData = {
  Created_by: string;
  misspunchData: MisspunchData | null;
};
const getDotColor = (index: number, stat: number, isLastDotRed: string | null) => {

  if (stat == 4) {
    return isLastDotRed == 'Y' ? 'bg-exit' : 'bg-green'; // Last dot logic
  }
  if (index < stat - 1) {
    return 'bg-green'; // Green for all values below the current value
  }
  return 'bg-yellow'; // Yellow by default
};

const columns = [
  {
    Header: "Status",
    accessor: "stat",
    Cell: ({ row }) => (
      <div className="flex space-x-2">
        {[1, 2, 3].map((dot, index) => (
          <span
            key={index}
            className={`w-4 h-4 rounded-full ${getDotColor(index, row.original.stat, row.original.Man_Rej)}`}
          />
        ))}
      </div>
    ),
    width: 10,
  },
  {
    Header: "Misspunch Date",
    accessor: "Date",
    width: 10,
  },
  // {
  //   Header: "Return Time",
  //   accessor: "In1",
  // },
  // {
  //   Header: "Out Time",
  //   accessor: "Out1",
  // },
  {
    Header: "Reason",
    accessor: "Mipunch_Reason",
    width: 20,
  },
  { Header: "Spl Remark", accessor: "Spl_Remark" },
  { Header: "Head Name", accessor: "head_remark_by" },
  { Header: "Head Remark", accessor: "head_remark" },
  {
    Header: "Attn. Status",
    accessor: "AtnStatus",
    //  (row) => {
    //   const trimmedAtnStatus = (row.Atnstatus || "").trim();
    //   return trimmedAtnStatus;
    // },
    width: 10,
  },

];

const Gatepass = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [formdata, setFormData] = useState<FormData>({
    Created_by: user?.name || "",
    misspunchData: {
      MP_Date: null,
      MP_To_Date: null,
      Type: 1,
      In_Time: null,
      Out_Time: null,
      MP_Reason: null,
      MP_Remark: null,
      Spl_Remark: null
    },
  });

  const [showSpl_Remark, setShowSpl_Remark] = useState({})
  const [differenceInDays, setdifferenceInDays] = useState(0)
  const [disabledata, setdisabledata] = useState({})

  const [tabledata, setTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [MPList, setMPList] = useState([]);
  const [MissPunchData, setMissPunchData] = useState<MisspunchData>({
    MP_Date: null,
    MP_To_Date: null,
    Type: null,
    In_Time: null,
    Out_Time: null,
    MP_Reason: null,
    MP_Remark: null,
    Spl_Remark: null
  });
  const handleTableClick = (row: MisspunchData) => {
    setIsDialogOpen(true);
    setMissPunchData(row);
  };
  const [FROMDATE, setCirrentdate] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    new Date().toISOString().substring(0, 10)
  );

  useEffect(() => {
    employeeview();
  }, []);
  const type = [
    { value: 1, label: "Full day leave" },
    { value: 0, label: "Half day leave" },
  ];
  useEffect(() => {
    const getMPList = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/mobile/leaveTypes`,
          {
            empcode: user?.EMPCODE
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setMPList(response.data?.Result);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    getMPList();
  }, []);
  useEffect(() => {
    const startDate = new Date(formdata.misspunchData?.MP_Date);
    const endDate = new Date(formdata.misspunchData?.MP_To_Date);
    const differenceInTime = endDate.getTime() - startDate.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
    if (formdata.misspunchData?.MP_Date) {
      setdifferenceInDays(differenceInDays + 1);
    }
    if (differenceInDays == 0) {
      setdisabledata({ Type: false })
    } else if (!isNaN(differenceInDays)) {
      setdisabledata({ Type: true })
      setFormData((prev) => ({
        ...prev,
        misspunchData: {
          ...prev.misspunchData,
          Type: '1'
        }
      }))
    }
  }, [formdata.misspunchData?.MP_Date, formdata.misspunchData?.MP_To_Date]);

  const handleInputChange = (name: string, value: any) => {
    if (name === 'MP_Reason') {
      const data = MPList.find(dataaa => dataaa.value == value)
      setShowSpl_Remark(data ? data : {});
    }
    if (name === 'MP_Date') {
      setFormData((prevData) => ({
        ...prevData,
        misspunchData: {
          ...prevData.misspunchData,
          MP_Date: value,
          MP_To_Date: formdata.misspunchData?.MP_To_Date ? formdata.misspunchData.MP_To_Date : value,
        },
      }));
    } else {

      setFormData((prevData) => ({
        ...prevData,
        misspunchData: {
          ...prevData.misspunchData,
          [name]: value,
        },
      }));
    }

  };



  const handlecurrentdate = (name: string, value: string) => {

    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  const submitbtn = async () => {
    if (!formdata?.misspunchData?.MP_Date) {
      toast({
        title: "Please Select  MisPunch Date",
        variant: "destructive",
      });
      return;
    }
    if (formdata.misspunchData?.MP_Reason == null) {
      toast({
        title: "Please Select Leave Type",
        variant: "destructive",
      });
      return;
    } else if (formdata.misspunchData?.Spl_Remark == null || formdata.misspunchData?.Spl_Remark == '') {
      toast({
        title: "Please Enter Leave Remark",
        variant: "destructive",
      });
      return;
    }
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Apply Leave?",
      text: `${differenceInDays != 1 ? `leave applocation for date ${formdata.misspunchData.MP_Date} to ${formdata.misspunchData.MP_To_Date}` :
        `leave applocation for date ${formdata.misspunchData.MP_Date}`}`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });
    if (!confirmed.isConfirmed) {
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/AddLeave`,
        {
          MP_Date: formdata.misspunchData?.MP_Date,
          MP_To_Date: formdata.misspunchData?.MP_To_Date,
          MP_Reason: formdata.misspunchData?.MP_Reason,
          Spl_Remark: formdata.misspunchData?.Spl_Remark,
          empcode: user?.EMPCODE,
          half_full:formdata.misspunchData?.Type
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: result?.data?.Message,
        });
        await employeeview();
        setFormData({ misspunchData: { Type: 1 } });
        setdifferenceInDays(0)
        setdisabledata({ Type: false })
        setShowSpl_Remark({});
      } else {
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: result?.data?.Message ? result?.data?.Message : "Your request  Cannot be submitted.",
        });
        await employeeview();


      }
    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "error!",
        text: error?.response?.data?.Message ? error?.response?.data?.Message : "Error while submitting request please try again later",
      })
      console.error("Error occurred while making the get request:", error);
    }
  };
  const employeeview = async () => {
    setTabledata([]);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getLeaveData`,
        {
          EMPCODE: user?.EMPCODE,
          StartDate: FROMDATE,
          EndDate: TODATE
        }, {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
      );
      setTabledata(result.data.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  return (
    <main className="grid grid-cols-12 gap-2 p-2">
      <div className="col-span-12 xl:col-span-4 h-full">
        <div className="justify-center md:h-full">
          <Card className={cn("w-full h-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-between py-2 ">
                <FaUsers size={34} title="Payroll" />
                <Button variant={"save"} className="cursor-pointer" onClick={submitbtn}>
                Generate Request{" "}
                </Button>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 ">
              <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
                <div className="p-1">
                  <SmallTitle text={` REQUEST`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2 my-2">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <Ainput
                    type={"date"}
                    title={"From Date"}
                    name={"MP_Date"}
                    handleInputChange={handleInputChange}
                    value={formdata?.misspunchData?.MP_Date}
                  />
                </div>
              </div>
              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <Ainput
                    type={"date"}
                    title={"To Date"}
                    name={"MP_To_Date"}
                    handleInputChange={handleInputChange}
                    value={formdata?.misspunchData?.MP_To_Date}
                  />
                </div>
              </div>
              <p className="col-span-12 text-green font-semibold">
                You have selected ({differenceInDays}) day(s) for leave
              </p>
              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <SelectSearch
                    title="Half / Full"
                    options={type}
                    name="Type"
                    disabled={disabledata.Type}
                    selectedValue={formdata?.misspunchData?.Type ? formdata?.misspunchData?.Type?.toString() : ''}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-6 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                  <SelectSearch
                    title="Leave Reason"
                    options={MPList}
                    name="MP_Reason"
                    selectedValue={formdata?.misspunchData?.MP_Reason ? formdata?.misspunchData?.MP_Reason?.toString() : ''}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-span-12 md:gap-2">
                <Ainput
                  type={"text"}
                  title={"Enter Misspunch Remark"}
                  name={"Spl_Remark"}
                  handleInputChange={handleInputChange}
                  value={formdata?.misspunchData?.Spl_Remark}
                />

              </div>
              <div className="col-span-12 w-full bg-white dark:bg-input shadow-md rounded-lg overflow-hidden mt-5">
                <div className="px-6 py-4">
                  <h2 className="text-xl font-bold text-gray-800">{showSpl_Remark?.Misc_Name}</h2>
                  <hr className="bg-body-color my-2" />
                  <div className="flex justify-between items-center">
                    <div className="flex justify-between gap-4">
                      <h3 className="text-sm font-medium text-gray-600">Opening Balance :</h3>
                      <p className="text-sm font-semibold">{showSpl_Remark?.Op_Bal}</p>
                    </div>
                    <div className="flex justify-between gap-4">
                      <h3 className="text-sm font-medium text-gray-600">Generated Leaves :</h3>
                      <p className="text-sm font-semibold">{showSpl_Remark?.Gen_Lev}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex justify-between gap-4">
                      <h3 className="text-sm font-medium text-gray-600">Availed Leaves :</h3>
                      <p className="text-sm font-semibold">{showSpl_Remark?.Avail_Lev}</p>
                    </div>
                    <div className="flex justify-between gap-4">
                      <h3 className="text-sm font-medium text-gray-600">Closing Balance :</h3>
                      <p className="text-sm font-semibold">{showSpl_Remark?.Cl_Bal}</p>
                    </div>
                  </div>
                </div>
              </div>

            </CardContent>

          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-8 h-full">
        <div className="justify-center h-full">
          <Card className={cn("w-full h-full")}>
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 flex ">
              <div className="flex items-center justify-start py-1">
                <FaUsers size={34} title="Payroll" />
                <MediumTitle text="Your Leaves" />
              </div>
              <div className="flex ms-auto mt-2"  >
                <Button
                  variant={"print"}
                  onClick={() => {
                    history.back()
                  }}
                >
                  Back
                </Button>
              </div>

            </div>

            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-6 lg:col-span-2 md:col-span-3 sm:col-span-6 ml-3">
                <Ainput
                  value={FROMDATE}
                  name="FROMDATE"
                  type={"date"}
                  title={"Date From"}
                  handleInputChange={handlecurrentdate}
                />
              </div>
              <div className="col-span-6 lg:col-span-2 md:col-span-3 sm:col-span-6 ml-3">
                <Ainput
                  value={TODATE}
                  name="TODATE"
                  type={"date"}
                  title={"Date To "}
                  handleInputChange={OneMonthagodate}
                />
              </div>
              <div className="col-span-12 mb-2 lg:col-span-2 md:col-span-3 sm:col-span-6">
                <Button
                  variant={"save"}
                  className="mt-6 ml-3"
                  onClick={employeeview}
                >
                  Show Data
                </Button>
              </div>
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />

              </div>
            </CardContent>

          </Card>
        </div>
        <div className="col-span-12 mt-2 justify-start text-start">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full max-w-screen-md xs:h-[400px] p-5">
              <DialogHeader>
                <div>
                  <div className="flex space-x-2">
                    {[1, 2, 3].map((dot, index) => (
                      <span
                        key={index}
                        className={`w-4 h-4 rounded-full ${getDotColor(index, MissPunchData.stat, MissPunchData.Man_Rej)}`}
                      />
                    ))}
                  </div>
                </div>
                <DialogTitle>{MissPunchData.EmpName} ' s Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 gap-1 h-full">
                    {[
                      { label: "Date", value: MissPunchData.Date },
                      { label: "Employee Code", value: MissPunchData.EmpCode },
                      { label: "Employee Name", value: MissPunchData.EmpName },
                      { label: "Employee Designation", value: MissPunchData.EmployeeDesignation },
                      { label: "In Time", value: MissPunchData.In1, bold: true },
                      { label: "Out Time", value: MissPunchData.Out1, bold: true },
                      { label: "Misspunch Reason", value: MissPunchData.Mipunch_Reason },
                      { label: "Misspunch Remark", value: MissPunchData.spl_remark },
                      { label: "Head Remark By", value: MissPunchData.head_remark_by || '' },
                      { label: "Head Remark", value: MissPunchData.head_remark || '' },
                    ].map((item, index) => (
                      <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                        <span className="w-1/3 font-semibold">{item.label}</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                      </div>
                    ))}
                  </div>

                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </main>
  );
};

export default Gatepass;
