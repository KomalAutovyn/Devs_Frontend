"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
import SelectSearch from "@/components/atoms/Select";
import { useToast } from "@/components/ui/use-toast";
interface ModelOpen {
  Tran_Id: number;
  POLICY_NO: string;
  Registration_No: string;
  Chassis_No: string;
  Customer_Name: string;
  Mobile_No: string;
  Email_Id: string;
  City: string;
  Policy_Date: string;
  Due_Date: string;
  TRANSACTION_AMOUNT: number;
  Insurance_Company: string;
  Export_Type: number | null;
  Policy_Status: string | null;
  ValidFrom: string;
  ValidTo: string;
  Feedback: string;
  MarktoDse: string;
  contactdate: string;
  Renewal_Date: string;
  pymtmode: string;
  amountpaid: string;
  pymt_date: string;
  Renewal_by: string;
  Model: string;
  UTR: string;
  Contact_Mode: string;
}

const columns = [
  { Header: "SrNo", accessor: "Tran_Id" },
  { Header: "Due Date", accessor: "Due_Date" },
  { Header: "Remaining Days", accessor: "DaysRemaining" },
  { Header: "POLICY NO", accessor: "POLICY_NO" },
  { Header: "Registration No", accessor: "Registration_No" },
  { Header: "Chassis No", accessor: "Chassis_No" },
  { Header: "Customer Name", accessor: "Customer_Name" },
  { Header: "Mobile No", accessor: "Mobile_No" },
  { Header: "Email Id", accessor: "Email_Id" },
  { Header: "City", accessor: "City" },
  { Header: "Policy Date", accessor: "Policy_Date" },
  { Header: "TRANSACTION AMOUNT", accessor: "TRANSACTION_AMOUNT" },
  { Header: "Insurance Company", accessor: "Insurance_Company" },
  { Header: "Status", accessor: "Policy_Status" },
];
const option = [
  { value: 0, label: "Pending" },
  { value: 1, label: "Self" },
  { value: 2, label: "Other" },
];
const contactmode = [
  { value: 0, label: "Phone Call" },
  { value: 1, label: "Message" },
  { value: 2, label: "Email" },
];

const HR = () => {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [empoption, setEmpoption] = useState([]);
  const [INST_DATE, setInstDate] = useState({
    UTD: null,
    INST_DATE: null,
  });
  const [pymtmode, setPymtmode] = useState([]);

  const [modelempdata, setModelempdata] = useState<ModelOpen>({
    UTD: 0,
    EMPCODE: "",
    SRNO: 0,
    REQUEST_DATE: "",
    TRAN_TYPE: "",
    REQ_AMOUNT: 0,
    SANC_AMOUNT: 0,
    TENURE_MONTH: 0,
    REPAYMENT_START_DATE: "",
    PENDING_BAL: 0,
    TOTAL_RECIEVED: 0,
    APPR_1_CODE: null,
    APPR_1_DATE: "",
    APPR_2_CODE: null,
    APPR_2_DATE: "",
    APPR_3_CODE: null,
    APPR_3_DATE: "",
    APPR_1_STATUS: 0,
    APPR_2_STATUS: 0,
    APPR_3_STATUS: 0,
    FINAL_APPRV: 0,
    REPAYMENT_DONE: 0,
    CREATED_BY: "",
    LOC_CODE: 0,
    EmpMst: {
      EMPFIRSTNAME: "",
      EMPLASTNAME: "",
    },
    BranchMst: {
      Godw_Name: "",
    },
    EMPNAME: "",
    Godw_Name: "",
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const handleTableClick = (row) => {
    console.log("handle table click", row);
    setModelempdata(row);
    setIsDialogOpen(true);
  };
  const { toast } = useToast();

  const [FROMDATE, setCirrentdate] = useState(
    new Date().toISOString().substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  useEffect(() => {
    fetchData();
    fetchempdata();
  }, []);
  const fetchData = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/insurance/viewreminderdata`,
      {
        Comp_Code: "ompl",
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setTabledata(result?.data);
  };

  const fetchempdata = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/insurance/Findallemp`,
      {
        Comp_Code: "ompl",
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setEmpoption(result?.data?.data);
    setPymtmode(result?.data?.pymtmode);
  };

  const handleInstchange = (name: string, value: string) => {
    console.log(name, value);
    setInstDate((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleInputChange = (name, value) => {
    setModelempdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateinstdata = async () => {};
  const updatedate = async () => {
    await updateinstdata();
  };
  const handleclick = async () => {
    setTabledata([]);
    await fetchData();
  };

  const handleSave = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/savefeedback`,
        {
          modelempdata: modelempdata,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (result.status === 200) {
        toast({
          title: "Feedback Saved Successfully",
          variant: "default",
        });
        setIsDialogOpen(false);
      }
    } catch (err) {
      console.log(err);
    }
    console.log(modelempdata);
  };
  return (
    <>
      <div className="grid grid-cols-12 gap-6  rounded-b">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={TODATE}
            name="TODATE"
            type={"date"}
            title={"date from"}
            handleInputChange={OneMonthagodate}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={FROMDATE}
            name="FROMDATE"
            type={"date"}
            title={"date to"}
            handleInputChange={handlecurrentdate}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button variant={"save"} className="mt-4" onClick={handleclick}>
            show data
          </Button>
        </div>
        <div className="col-span-12 ">
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={handleTableClick}
          />
        </div>
        <div className="col-span-12 ">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-w-screen-xl md:w-full xs:h-[600] w-80 mt-56 md:mt-0">
              <DialogHeader>
                <DialogTitle>
                  {modelempdata.Customer_Name}' s Details
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="w-full flex">
                    <div className="w-full">
                      <div className="p-1 ">
                        <div className="grid grid-cols-12   gap-3">
                          <div className="col-span-12 xl:col-span-6 md:col-span-6 rounded-lg items-center p-3 shadow bg-off dark:bg-primary dark:bg-opacity-10 ">
                            Transaction Id :{"   " + modelempdata.Tran_Id}
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2">
                              <SelectSearch
                                name={"Contact_Mode"}
                                selectedValue={modelempdata.Contact_Mode}
                                handleInputChange={handleInputChange}
                                options={contactmode}
                                title={"Mode Of contact"}
                              />
                              <Ainput
                                type="date"
                                handleInputChange={handleInputChange}
                                value={modelempdata.contactdate}
                                name="contactdate"
                                title="Contact Date"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2">
                              {/* <SelectSearch
                                handleInputChange={handleInputChange}
                                selectedValue={modelempdata.MarktoDse}
                                options={empoption}
                                name="dse"
                                title="mark to Dse"
                              /> */}
                              <SelectSearch
                                handleInputChange={handleInputChange}
                                selectedValue={modelempdata.Policy_Status}
                                options={option}
                                name="Policy_Status"
                                title="Policy Status"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                value={modelempdata.Feedback}
                                type="text"
                                name="Feedback"
                                title="Feedback"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2 ">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="date"
                                name="Renewal_Date"
                                title="Renewal Date"
                                value={modelempdata.Renewal_Date}
                              />
                              <SelectSearch
                                handleInputChange={handleInputChange}
                                selectedValue={modelempdata.pymtmode}
                                options={pymtmode}
                                name="pymtmode"
                                title="Mode of Payment"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2 ">
                              <SelectSearch
                                handleInputChange={handleInputChange}
                                selectedValue={modelempdata.Renewal_by}
                                options={option}
                                name="Renewal_by"
                                title="Renewal by"
                              />
                              <Ainput
                                handleInputChange={handleInputChange}
                                value={modelempdata.UTR}
                                type="text"
                                name="UTR"
                                title="Utr/Check No"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2 ">
                              <Ainput
                                handleInputChange={handleInputChange}
                                value={modelempdata.pymt_date}
                                type="date"
                                name="pymt_date"
                                title="Payment Date"
                              />
                              <Ainput
                                handleInputChange={handleInputChange}
                                value={modelempdata.amountpaid}
                                type="number"
                                name="amountpaid"
                                title="amount paid"
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6   mt-2 text-center">
                              <Button variant={"outline"} onClick={handleSave}>
                                Save
                              </Button>
                            </div>
                          </div>
                          <div className="col-span-12 xl:col-span-6 md:col-span-6 rounded-lg items-center p-3 shadow bg-off dark:bg-primary dark:bg-opacity-10 ">
                            Customer Details
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2  gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="text"
                                name="Customer_Name"
                                title="Customer Name"
                                value={modelempdata.Customer_Name}
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2  gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="text"
                                name="Email_Id"
                                title="Customer EMail"
                                value={modelempdata.Email_Id}
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="text"
                                name="Mobile_No"
                                title="Mobile No"
                                value={modelempdata.Mobile_No}
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2  gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="text"
                                name="Insurance_Company"
                                title="Insurance Company"
                                value={modelempdata.Insurance_Company}
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2 flex gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="date"
                                name="Policy_Date"
                                title="Policy Date"
                                value={modelempdata.Policy_Date}
                              />
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="date"
                                name="Due_Date"
                                title="Due Date"
                                value={modelempdata.Due_Date}
                              />
                            </div>
                            <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center mt-2  gap-2">
                              <Ainput
                                handleInputChange={handleInputChange}
                                type="text"
                                name="Model"
                                title="Model"
                                value={modelempdata.Model}
                              />
                            </div>
                          </div>

                          <div className="py-1"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
};

export default HR;
