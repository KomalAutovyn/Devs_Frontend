"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import DataTable from "@/components/Templates/reactTable2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import Image from "next/image";
import { useToast } from "@/components/ui/use-toast";
import FileViewer from "@/components/atoms/Fileviewer";
import HashloaderComponent from "@/components/Templates/hashloader";

const page = () => {
  const user = useCurrentUser();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [FROMDATE, setCirrentdate] = useState(
    new Date().toISOString().substring(0, 10)
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [Remark, setRemark] = useState("");
  const [ApproverCodeList, setApproverCodeList] = useState([]);
  const [MissPunchData, setMissPunchData] = useState({});
  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );
  const [status, setStatus] = useState(null);
  const [check, setCheck] = useState(true);


  const formatDate = (value) => {
    if (!value) return "";
  
    let dateObj;
  
    // Case 1: already in dd/MM/yyyy or d/M/yyyy
    if (/^\d{1,2}[/-]\d{1,2}[/-]\d{4}$/.test(value)) {
      const [day, month, year] = value.split(/[/-]/);
      dateObj = new Date(+year, +month - 1, +day); // force dd/MM/yyyy
    } else {
      // Fallback: let Date parse ISO/other formats
      dateObj = new Date(value);
    }
  
    if (isNaN(dateObj)) return value;
  
    return dateObj
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .toUpperCase();
  };
  

  
  useEffect(() => {
    const ApproverCodeList = async () => {
      setApproverCodeList([]);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/mobile/GetEmployeeListNew`,
          {
            params: {
              compCode: "omll",
              GEL_EMPCODE: user?.EMPCODE,
            },
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        const formattedData = response.data?.Result?.map((employee) => ({
          value: employee.EMP_Code,
          label: employee.Emp_Name.trim(), // Assuming Emp_Name should be trimmed
        }));
        setApproverCodeList(formattedData);
      } catch (error) {
        console.error("Error fetching MP remarks list:", error);
      }
    };

    ApproverCodeList();
  }, []);

  useEffect(() => {
    employeeview();
  }, []);

  const employeeview = async () => {
    setTabledata([]);
    setIsLoading(true);
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getMispunch_Employee_new`,
        {
          params: {
            EMPCODE: status,
            Appr_Code: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data.Result);
    } catch (error) {
      setTabledata([]);

      console.error("Error occurred while making the get request:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getDotColor = (index, stat, isLastDotRed) => {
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
      Header: "Request Date",
      accessor: "Date",
      Cell: ({ value }) => formatDate(value),
      width: 20,
    },
    {
      Header: "Employee",
      accessor: "EmpName",
      width: 20,
    },
    {
      Header: "Designation",
      accessor: "EmployeeDesignation",
      width: 10,
    },
    {
      Header: "Emp. Code",
      accessor: "EmpCode",
      width: 10,
    },
    {
      Header: "In Time",
      accessor: "In1",
      width: 10,
    },
    {
      Header: "Out Time",
      accessor: "Out1",
      width: 10,
    },
    {
      Header: "Reason",
      accessor: "Mipunch_Reason",
      width: 10,
    },
    {
      Header: "Remark",
      accessor: "MI_Remark",
      width: 10,
    },
    { Header: "Special Remark", accessor: "Spl_Remark", width: 10 },
    {
      Header: "Head Name",
      accessor: "head_remark_by",
      width: 10,
    },
    {
      Header: "Head Remark",
      accessor: "head_remark",
      width: 10,
    },
  ];

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };

  // const handleclick = async () => {
  //   setTabledata([]);
  //   await fetchData();
  // };

  const handleRowDoubleClick = (rowData: MissPunchData) => {
    setMissPunchData({});
    setIsDialogOpen(true);
    setMissPunchData(rowData);
  };

  const approver = async () => {
    if (Remark == "") {
      toast({
        title: "Please Enter Remark",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/ApproveAttendance_New`,
        {
          params: {
            Comp_Code: "omll",
            EMPCODE: MissPunchData.EmpCode,
            Appr_Code: user?.EMPCODE,
            ApproveOrRej: "1",
            Utd: MissPunchData.Utd,
            Remark: Remark,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Successfully  Approved.",
        variant: "default",
      });
      setRemark("");
      setIsDialogOpen(false);
      setIsLoading(false);
      employeeview();
      setsellectedrowdata([]);
      setCheck(false);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const reject = async () => {
    if (Remark == "") {
      toast({
        title: "Please Enter Remark",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);

      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/ApproveAttendance_New`,
        {
          params: {
            Comp_Code: "omll",
            EMPCODE: MissPunchData.EmpCode,
            Appr_Code: user?.EMPCODE,
            ApproveOrRej: "0",
            Utd: MissPunchData.Utd,
            Remark: Remark,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Successfully  Rejected.",
        variant: "default",
      });
      setIsLoading(false);
      setRemark("");
      employeeview();
      setIsDialogOpen(false);
      setsellectedrowdata([]);
      setCheck(false);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
  };

  const handleInputChange = (name: string, value: any) => {
    setRemark(value);
  };

  return (
    <div className="">
      <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
      <div className="flex items-center justify-start  px-2 md:col-span-3  ">
          <div className="">
            <FaUsers size={34} className="" title="Payroll" />
          </div>
          <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
            MISPUNCH  APPROVER GRID
          </h1>
          <div className="flex ms-auto">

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
      </div>

      <div className="grid grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
        <div className="col-span-12 md:col-span-3 sm:col-span-6">
          <SelectSearch
            title={"EMPCOde "}
            options={ApproverCodeList}
            name={"status"}
            selectedValue={status}
            handleInputChange={handleselectchange}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button variant={"save"} className="mt-6" onClick={employeeview}>
            show data
          </Button>
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="p-2">
          <DataTable
            onRowDoubleClick={handleRowDoubleClick}
            setsellectedrowdata={setsellectedrowdata}
            columns={columns}
            data={tabledata}
            handleapprove={approver}
            handlereject={reject}
            check={check}
            selectValue="UTD"
            height="350px"
            texta="Approve"
            textr="Reject"
            showRejectButton={true}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-xl lg:h-[550px] md:h-[600px] p-5">
            <DialogHeader>
              <div>
                <div className="flex space-x-2 ">
                  {[1, 2, 3].map((dot, index) => (
                    <span
                      key={index}
                      className={`w-4 h-4 rounded-full ${getDotColor(index, MissPunchData.stat, MissPunchData.Man_Rej)}`}
                    />
                  ))}
                </div>
              </div>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 gap-1"  style={{ maxHeight: "550px", overflowY: "scroll" }}>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Date </span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.Date}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left"> Employee Code </span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.EmpCode}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left"> Employee Name</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.EmpName}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Designation</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.EmployeeDesignation}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left font-bold">In Time</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.In1}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left font-bold">Out Time</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.Out1}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left">Misspunch Reason</span>
                    <span className="w-1/12 text-center  ">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.Mipunch_Reason}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left ">Misspunch Remark</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.MI_Remark}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left f">Head Remark By</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.head_remark_by}</span>
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left f">Head Remark</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.head_remark}</span>
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left f">Spl_Remark</span>
                    <span className="w-1/12 text-center">:</span>
                    <span className="w-2/3 text-left">{MissPunchData.Spl_Remark}</span>
                  </div>
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 flex">
                    <span className="w-1/3 text-left f"> </span>
                    <span className="w-1/12 text-center"></span>
                    <span className="w-2/3 text-left">{""}</span>
                  </div>
                  {/* <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Date :{"   " + MissPunchData.Date}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Employee Code :{"   " + MissPunchData.EmpCode}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Employee Name :{"   " + MissPunchData.EmpName}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Employee Designation:
                    {"   " + MissPunchData.EmployeeDesignation}
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start font-bold">
                    In Time:
                    {"   " + MissPunchData.In1}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start font-bold">
                    Out Time:
                    {"   " + MissPunchData.Out1}
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Misspunch Reason:
                    {"   " + MissPunchData.Mipunch_Reason}
                  </div>

                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Misspunch Remark:
                    {"   " + MissPunchData.MI_Remark}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Head Remark By:
                    {"   " + MissPunchData.head_remark_by}
                  </div>
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start ">
                    Head Remark:
                    {"   " + MissPunchData.head_remark}
                  </div> */}
                  {MissPunchData.fileIn ? (
                    <div className="col-span-6 xl:col-span-6 md:col-span-6 text-start text-save">
                      In:
                      <Image
                        src={MissPunchData.fileIn ? MissPunchData.fileIn : ""}
                        width={100}
                        height={50}
                        className="overflow-hidden"
                      ></Image>
                      <FileViewer fileLink={MissPunchData.fileIn ? MissPunchData.fileIn : ""} celldata={MissPunchData.fileIn ? MissPunchData.fileIn : ""} />

                    </div>
                  ) : (
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start text-save">
                      In:
                    </div>
                  )}
                  {MissPunchData.fileOut ? (
                    <div className="col-span-6 xl:col-span-6 md:col-span-6 text-start text-exit">
                      Out:
                      <Image
                        src={MissPunchData.fileOut ? MissPunchData.fileOut : ""}
                        width={100}
                        height={50}
                        className="overflow-hidden"
                      ></Image>
                      <FileViewer fileLink={MissPunchData.fileOut ? MissPunchData.fileOut : ""} />
                    </div>

                  ) : (
                    <div className="col-span-12 xl:col-span-6 md:col-span-6 text-start text-exit">
                      Out:
                    </div>
                  )}
                  <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                    <div className="p-1">
                      <Ainput
                        type={"text"}
                        title={"Remark"}
                        name={"MP_Remark"}
                        handleInputChange={handleInputChange}
                        value={Remark}
                      />
                    </div>
                  </div>
                  {!MissPunchData.status_khud_ka && (
                    <div className="col-span-12 xl:col-span-12 md:col-span-12 flex">
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center mr-8">
                        <Button onClick={approver} variant={"update"}>
                          APPROVE
                        </Button>
                      </div>
                      <div className="col-span-12 xl:col-span-6 md:col-span-6 items-center">
                        <Button onClick={reject} variant={"print"}>
                          REJECT
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

    </div>
  );
};

export default page;
