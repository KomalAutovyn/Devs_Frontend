"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
// import DataTable from "@/components/Templates/approvertable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Car, BadgeCheck, Wallet } from "lucide-react";
import { FaUsers } from "react-icons/fa";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useToast } from "@/components/ui/use-toast";
import FileViewer from "@/app/(Autovyn)/autovyn/insurance/insurance/_FileViewer";
import AinputDate from "@/components/atoms/dateInput";

type UserDetails = {
  UTD: number | null;
  EmpCode: string | null;
  CUSTOMER_NAME: string | null;
  CUSTOMER_MOBILE: number | null;
  Model_Name: string | null;
  driver_name: string | null;
  LAST_KM: number | 0;
  KM: number | 0;
  VEH_REG: number | null;
  ACT_OUT_TIME: number | null;
  OUT_TIME: number | null;
  ACT_IN_TIME: number | null;
  IN_TIME: number | null;
  InterBranch_Loc: number | null;
  From_Loc: number | null;
};

type APR_KM = {
  UTD: number | null;
  LAST_KM: number | null;
  KM: number | null;
};

function Approver2() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [check, setCheck] = useState(true);
  const [tabledata, setTabledata] = useState([]);
  const [Aprkm, setAprkm] = useState<APR_KM>({
    UTD: null,
    LAST_KM: null,
    KM: null,
  });
  const [rowData, setRowData] = useState(null);
  const [Status, setStatus] = useState(1);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [userData, setUserdata] = useState<UserDetails>({
    UTD: null,
    CUSTOMER_NAME: null,
    CUSTOMER_MOBILE: null,
    Model_Name: null,
    driver_name: null,
    LAST_KM: null,
    KM: null,
    VEH_REG: null,
    EmpCode: user?.EMPCODE,
    ACT_OUT_TIME: null,
    OUT_TIME: null,
    ACT_IN_TIME: null,
    IN_TIME: null,
    Out_Image: null,
    In_Image: null,
    InterBranch_Loc: null,
    From_Loc: null,
  });
  const [form, setForm] = useState({
    UTD: "",
    status: "3",
    EmpCode: user?.EMPCODE,
    LAST_KM: "",
    VEH_REG: "",
    date_from: getDateOneMonthAgo(),
    date_to: new Date().toISOString().split("T")[0],
  });
  const [dates, setDates] = useState({
    Image: null,
  });

  useEffect(() => {
    showdata();
  }, []);

  useEffect(() => {
    showdata();
  }, [Status]);

  const HandlePendingOutbtn = async () => {
    console.log(Status, "stattttt");
    setStatus(1);
  };

  const HandlePendingInbtn = async () => {
    console.log(Status, "stattttt");
    setStatus(2);
  };

  const HandleCompletebtn = async () => {
    console.log(Status, "stattttt");
    setStatus(3);
  };

  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
    return currentDate.toISOString().split("T")[0];
  }

  // Function to handle double-click on row
  const handleRowDoubleClick = (row) => {
    console.log(row, "row");
    setAprkm([])
    setRowData(row);
    setUserdata(row);
    setIsDialogOpen(true);
  };

  const columns1 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Department Type", accessor: "Department_Type" },
    { Header: "Gatepass Type", accessor: "GP_TYPE" },
    {
      Header: "Date",
      accessor: "REQ_NEWDATE",
      width: 10,
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string
    
        const dateObj = new Date(value);
    
        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string
    
        const day = dateObj.getUTCDate(); // Use getUTCDate to avoid time zone issues
        const month = dateObj.toLocaleString("default", { month: "long", timeZone: "UTC" }); // Use UTC
        const year = dateObj.getUTCFullYear(); // Use getUTCFullYear for consistency
        const formattedDate = `${day} ${month} ${year}`;
    
        return formattedDate;
      },
    },
    { Header: "Employee Name", accessor: "EMP_NAME" },
    { Header: "Customer Name", accessor: "CUSTOMER_NAME" },
    { Header: "Customer Mobile No.", accessor: "CUSTOMER_MOBILE" },
    { Header: "REMARK", accessor: "REMARK" },
    { Header: "Model Name", accessor: "Model_Name" },
    { Header: "Veh. Reg. No.", accessor: "VEH_REG" },
    { Header: "Last KM.", accessor: "LAST_KM" },
    { Header: "Final KM.", accessor: "KM" },
    { Header: "Driver Name", accessor: "driver_name" },
    {
      Header: "Fuel Amount",
      accessor: "Amount",
      width: 10,
    },
    {
      Header: "Fuel Quantity",
      accessor: "Quantity",
      width: 10,
    },
    {
      Header: "Request Time",
      accessor: "OUT_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Out Time",
      accessor: "ACT_OUT_TIME",
      Cell: ({ value }) => {
        if (value === null) {
          return <span>-</span>;
        }
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Return Time",
      accessor: "ACT_IN_TIME",
      Cell: ({ value }) => {
        if (value === null) {
          return <span>-</span>;
        }
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Frombranch", accessor: "From_Loc" },
    { Header: "Tobranch", accessor: "InterBranch_Loc" },
    {
      Header: "Document",
      Cell: ({ row }) => {
        const { DOCUMENT_PATH } = row.original;
        const fileLink = `https://erp.autovyn.com/backend/fetch?filePath=${DOCUMENT_PATH}`;
   
        if (!DOCUMENT_PATH) return null;
   
        const [_, forceUpdate] = React.useState(0);
        if (!window.__openModals) window.__openModals = {};
        const isOpen = window.__openModals[fileLink] || false;
   
        const toggleModal = () => {
          window.__openModals[fileLink] = !isOpen;
          forceUpdate((n) => n + 1);
        };
   
        return (
          <>
            <span
              className="text-b600 underline cursor-pointer text-sm"
              onClick={toggleModal}
            >
              View Image
            </span>
   
            {isOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
                onClick={toggleModal}
              >
                <img
                  src={fileLink}
                  alt="Full"
                  className="max-w-[80vw] max-h-[80vh] rounded shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
          </>
        );
      },
    },
    {
      Header: "Action",
      accessor: "ACTION",
      Cell: ({ row }) => {
        const { UTD, Fin_Appr } = row.original;

        if (Fin_Appr !== "1" && Status == 1) {
          return (
            <Button variant="print" onClick={() => RejectButton(UTD)}>
              Reject
            </Button>
          );
        } else {
          return null; // If conditions aren't met, render nothing
        }
      },
    },
  ];

  const RejectButton = async (utd) => {
    console.log(utd);
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });
    if (confirmed.isConfirmed) {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/RejectEntry`,
          {
            utd: utd,
            Location: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: "Rejected Successfully",
        });
        await showdata();
      } catch (error) {
        console.error("Error occurred while making the get request:", error);
      }
    }
  };

  const handleInButtonClick = async (utd, KM, last_km, VEH_REG) => {
    console.log(utd, KM, last_km, VEH_REG, "utd, KM, last_km, VEH_REG");
  
    const userLastKM = parseInt(userData.LAST_KM);
    const aprFinalKM = parseInt(Aprkm.KM);
  
    // Validation: Ensure Final KM is not less than userData.LAST_KM
    if (aprFinalKM < userLastKM) {
      toast({
        title: "Error",
        description: "Final KM cannot be less than Last KM.",
        variant: "destructive",
      });
      return;
    }
  
    // Validation: Ensure Final KM does not exceed userData.LAST_KM + 1000
    if (aprFinalKM > userLastKM + 1000) {
      toast({
        title: "Error",
        description: `Final KM cannot be more than ${userLastKM + 1000}`,
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassinout`,
        {
          empcode: user?.EMPCODE,
          TYPE: "IN",
          utd: utd,
          VEH_REG: VEH_REG,
          KM: Aprkm.KM,
          LAST_KM: last_km,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      await showdata();
      setsellectedrowdata([]);
      setIsDialogOpen(false);
      setCheck(false);
      window.location.reload();
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const handleOutButtonClick = async (utd, KM, last_km, VEH_REG) => {
    console.log(utd, KM, last_km, VEH_REG, 'utd, KM, last_km, VEH_REG');
  
    const userLastKM = parseInt(userData.LAST_KM);
    const aprLastKM = parseInt(Aprkm.LAST_KM);
  
    if (aprLastKM < userLastKM) {
      toast({
        title: "Selected Last KM cannot be less than Last KM",
        variant: "destructive",
      });
      return;
    }
  
    if (aprLastKM > userLastKM + 1000) {
      toast({
        title: `Selected Last KM cannot be more than ${userLastKM + 1000}`,
        variant: "destructive",
      });
      return;
    }
  
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassinout`,
        {
          empcode: user?.EMPCODE,
          TYPE: "OUT",
          utd: utd,
          VEH_REG: VEH_REG,
          KM: KM,
          LAST_KM: aprLastKM,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      await showdata();
      setsellectedrowdata([]);
      setIsDialogOpen(false);
      setCheck(false);
      window.location.reload();
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  
  
  function handleInputChange(name: any, value: any) {
    setForm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleInputChange1(name: any, value: any) {
    setAprkm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };

  const approver = async () => {
    try {
      const utd = selectedrowdata.map((item) => item.id);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassguardview`,
        {
          start_date: form?.date_from,
          end_date: form?.date_to,
          Loc_Code: user?.branch,
          FinalEmp_Loc: user?.FinalEmp_Loc,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "result");
      showdata();
      setsellectedrowdata([]);
      setCheck(false);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const updatedataimage = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", userData.UTD);
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      console.log(formdata1, "formdata1");
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/uploadeddocumentOutImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "result");

      setUserdata((prevData) => ({
        ...prevData,
        Out_Image: result.data.Out_Image,
        In_Image: result.data.In_Image,
      }));
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const showdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassguardview`,
        {
          start_date: form?.date_from,
          end_date: form?.date_to,
          Loc_Code: user?.branch,
          emp_code: user?.EMPCODE,
          Status: Status,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // console.log(result.data,'komalnuwal')
      // let dataaaaa;
      // if (Status == 1) {
      //   dataaaaa = result.data?.Result?.filter(
      //     (entry) => entry.ACT_OUT_TIME == null
      //   );
      // } else if (Status == 2) {
      //   dataaaaa = result.data?.Result?.filter(
      //     (entry) =>
      //       entry.ACT_OUT_TIME != null &&
      //       entry.ACT_IN_TIME == null &&
      //       entry.Fin_Appr == "1"
      //   );
      // } else if (Status == 3) {
      //   dataaaaa = result.data?.Result?.filter(
      //     (entry) =>
      //       entry.ACT_OUT_TIME != null &&
      //       entry.Fin_Appr == "1" &&
      //       entry.ACT_IN_TIME != null
      //   );
      // } else if (Status == 4) {
      //   dataaaaa = result.data.Result;
      // }
      console.log(result.data?.Result, "result.data?.Result");
      setTabledata(result.data?.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-4 ">
        <div className="flex items-center justify-between 2ap-4">
          <div className="flex items-center gap-2">
          <Car size={34} />
            <div className="font-semibold text-base lg:text-xl text-pretty uppercase">
              <MediumTitle text={`GATEPASS GUARD LISTING`} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant={Status === 1 ? "save" : "outline"}
              className=""
              onClick={HandlePendingOutbtn}
            >
              Pending Out
            </Button>
            <Button
              variant={Status === 2 ? "save" : "outline"}
              className=""
              onClick={HandlePendingInbtn}
            >
              Pending In
            </Button>
            <Button
              variant={Status === 3 ? "save" : "outline"}
              className=""
              onClick={HandleCompletebtn}
            >
              Complete
            </Button>
            <Button className="mr-1" variant={"print"} onClick={() => { history.back(); }}>
        back
      </Button>

          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-3 rounded-xl dark:bg-dark bg-off dark:bg-primary/10 p-3 w-full">
        <div className="w-full col-span-12 md:col-span-6 lg:col-span-3 relative">
          <Ainput
            type="date"
            title="Date From"
            name="date_from"
            value={form.date_from}
            handleInputChange={handleInputChange} // Ensure proper handling
          />
        </div>
        <div className="w-full col-span-12 md:col-span-6 lg:col-span-3 relative">
          <Ainput
            type="date"
            title="Date To"
            name="date_to"
            value={form.date_to}
            handleInputChange={handleInputChange} // Ensure proper handling
          />
        </div>

        <div className="w-full col-span-12 md:col-span-6 lg:col-span-3 mt-6 relative">
          <Button onClick={showdata} variant={"update"}>
            Show Data
          </Button>
        </div>
      </div>

      <div className="col-span-12">
        <DataTable
          columns={columns1}
          check={check}
          selectValue="UTD"
          data={tabledata}
          setsellectedrowdata={setsellectedrowdata}
          height="350px"
          texta="Approve"
          textr="Reject"
          onRowDoubleClick={handleRowDoubleClick}
          showRejectButton={true}
          filterPosition="FilterData"
          numericFilterColumns={[]}
          // handleapprove={approver}
        />
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[600px]  dark:bg-dark">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color dark:bg-input" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg gap-4 h-full p-4">
                  {/* Existing content */}
                  {/* Adjusted elements to align properly */}
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>S. No.: {userData.UTD}</p>
                    <p>Customer Name: {userData.CUSTOMER_NAME}</p>
                    <p>Final KM.: {userData.KM}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>Customer Mobile: {userData.CUSTOMER_MOBILE}</p>
                    <p>Veh. Reg. No.: {userData.VEH_REG}</p>
                    <p>Last KM.: {userData.LAST_KM}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>Driver Name: {userData.driver_name}</p>
                    <p>
                      Out Time:{" "}
                      {userData.ACT_OUT_TIME
                        ? userData.ACT_OUT_TIME.split("T")[1].slice(0, 5)
                        : "-"}
                    </p>
                    <p>
                      From Branch: {userData.From_Loc ? userData.From_Loc : "-"}
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>
                      Request Time:{" "}
                      {userData.OUT_TIME?.split("T")[1].slice(0, 5)}
                    </p>
                    <p>
                      Return Time:{" "}
                      {userData.ACT_IN_TIME
                        ? userData.ACT_IN_TIME.split("T")[1].slice(0, 5)
                        : "-"}
                    </p>
                    <p>
                      To Branch:{" "}
                      {userData.InterBranch_Loc
                        ? userData.InterBranch_Loc
                        : "-"}
                    </p>
                  </div>
                  {/* Existing content */}
                  {/* Adjusting input and button layouts for better alignment */}

                  <div className="lg:col-span-5 md:col-span-5 col-span-12 mt-4 flex items-center">
                    {!userData.ACT_OUT_TIME && (
                      <>
                        <div className="pr-2 ml-4">
                          <Ainput
                            title="Last KM"
                            name="LAST_KM"
                            value={Aprkm.LAST_KM}
                            handleInputChange={handleInputChange1}
                          />
                        </div>
                        <Button
                          className="mt-5"
                          variant={"outline"}
                          onClick={() =>
                            handleOutButtonClick(
                              userData.UTD,
                              userData.KM,
                              userData.LAST_KM,
                              userData.VEH_REG
                            )
                          }
                        >
                          OUT
                        </Button>
                      </>
                    )}
                    {!userData.ACT_IN_TIME && userData.ACT_OUT_TIME && (
                      <>
                        <div className="w-full pr-2 ml-4">
                          <Ainput
                            title="Final KM"
                            name="KM"
                            type="number"
                            value={Aprkm.KM}
                            handleInputChange={handleInputChange1}
                          />
                        </div>
                        <Button
                          className="mt-5"
                          variant={"outline"}
                          onClick={() =>
                            handleInButtonClick(
                              userData.UTD,
                              userData.KM,
                              userData.LAST_KM,
                              userData.VEH_REG
                            )
                          }
                        >
                          IN
                        </Button>
                      </>
                    )}
                  </div>

                  <div className="lg:col-span-12 md:col-span-12 col-span-12  flex items-center gap-2">
                    {!userData.ACT_OUT_TIME && (
                      <>
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                          <input
                            type="file"
                            title="upload Document"
                            name="uploadDoc"
                            onChange={(event) => handleFileChange(event)}
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          />
                        </div>
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                          <Button
                            variant={"outline"}
                            onClick={() => updatedataimage(1)}
                            className="mx-auto text-xs w-full"
                          >
                            Upload Document
                          </Button>
                        </div>
                        {userData?.Out_Image && (
                          <div className="lg:col-span-3 md:col-span-6 col-span-12">
                            <FileViewer fileLink={`${userData?.Out_Image}`} />
                          </div>
                        )}
                      </>
                    )}

                    {!userData.ACT_IN_TIME && userData.ACT_OUT_TIME && (
                      <>
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                          <input
                            type="file"
                            title="upload Document"
                            name="uploadDoc"
                            onChange={(event) => handleFileChange(event)}
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          />
                        </div>
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                          <Button
                            variant={"outline"}
                            onClick={() => updatedataimage(1)}
                            className="mx-auto text-xs w-full"
                          >
                            Upload Document
                          </Button>
                        </div>
                        {userData?.In_Image && (
                          <div className="lg:col-span-3 md:col-span-6 col-span-12">
                            <FileViewer fileLink={`${userData?.In_Image}`} />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                  {userData.ACT_IN_TIME && userData.ACT_OUT_TIME && (
                    <>
                      {userData?.Out_Image && (
                        <div className="lg:col-span-6 md:col-span-6 col-span-12">
                          <p>Out Image</p>
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${userData?.Out_Image}`}
                          />
                        </div>
                      )}
                      {userData?.In_Image && (
                        <div className="lg:col-span-6 md:col-span-6 col-span-12">
                          <p>In Image</p>
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${userData?.In_Image}`}
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default Approver2;
