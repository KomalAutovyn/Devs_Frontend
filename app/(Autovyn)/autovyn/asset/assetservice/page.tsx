"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Ainput from "@/components/atoms/Input";
import FileViewer from "../_FileViewer";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";

const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

  interface ProductIssue {
    UTD: number | null;
    EmpDue_Date: string | null;
    EmpName: string | null;
    Location: string | null;
    Description: string | null;
    Document: string | null;
    Category: string | null;
    SubCategory: string | null;
    New_Description: string | null;
    Reason: string | null;
    Asset_Product: string | null;
    AssetName: string | null;
    Service_Date: string | null;
    Service_Type: string | null;
    Service_TypeName: string | null;
    Service_Status: string | null;
    Priority: string | null;
    PriorityName: string | null;
    Part_Amount: string | null;
    Labour_Amount: string | null;
    NextDue_Date: string | null;
    Created_By: string | null;
  }
  const initialProductIssue: ProductIssue = {
    UTD: null,
    EmpDue_Date: null,
    EmpName: null,
    Location: null,
    Description: null,
    Document: null,
    Category: null,
    SubCategory: null,
    New_Description: null,
    Reason: null,
    Asset_Product: null,
    Asset_Name: null,
    Service_Date: null,
    Service_Type: null,
    Service_TypeName: null,
    Service_Status: null,
    Priority: null,
    PriorityName: null,
    Part_Amount: null,
    Labour_Amount: null,
    NextDue_Date: null,
    Created_By: user?.name,
  };

  const [selectedRow, setSelectedRow] =
    useState<ProductIssue>(initialProductIssue);
  const [tabledata, setTabledata] = useState([]);
  const [Branch, setBranch] = useState([]);
  const [status, setStatus] = useState("2");
  const columns1 = [
    { Header: "Srno", accessor: "UTD" },
    { Header: "Employee Name", accessor: "EmpName" },
    { Header: "Asset Name", accessor: "AssetName" },
    { Header: "Description", accessor: "Description" },
    { Header: "Reason", accessor: "Reason" },
    { Header: "Service Type", accessor: "Service_TypeName" },
    { Header: "Priority Level", accessor: "PriorityName" },
    {
      Header: "Employee Due Date",
      accessor: "EmpDue_Date",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
  ];

  const IssueOption = [
    { label: "Service Pending", value: "2" },
    { label: "Service Done", value: "1" },
  ];

  const StatusOption = [
    { label: "Repairable", value: "Repairable" },
    { label: "Not Repairable", value: "Not Repairable" },
    { label: "Dispose", value: "Dispose" },
  ];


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

  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
    return currentDate.toISOString().split("T")[0];
  }

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || getDateOneMonthAgo(),
    DATE_TO: dateRange.to || currentDate,
    Location: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [filter, setFilter] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const router = useRouter();

  const doubleclicked1 = async (row) => {
    console.log(row, "alal");
    setSelectedRow(initialProductIssue);
    setSelectedRow(row);
    setIsDialogOpen(true);
  };

  useEffect(() => {
    showdata();
  }, []);

  const showdata = async () => {
    setsellectedrowdata([]);
    setTabledata([]);
    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else {
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/ServiceView`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.Location,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setTabledata(result.data.Result);
        const data = filterData(result?.data.Result, status);

        setFilter(filterData(result?.data.Result, status));
        console.log(data, ".data");
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };

  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBranch(result.data.branch);
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const addservice = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AddService`,
        {
          selectedRow,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            user: user?.id
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: `Service Added Successfully`,
      });
      await showdata();
      setIsDialogOpen(false);

      // Call the showdata function after the Swal confirmation

      setSelectedRow(initialProductIssue);
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    branchapi();
  }, []);

  const Inputchange = (name, value) => {
    setSelectedRow((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  function filterData(dataArray, status) {
    console.log(dataArray, "dataarray");
    if (status == "1") {
      return dataArray.filter((item) => item.Flag === "1");
    } else if (status == "2") {
      return dataArray.filter((item) => item.Flag === null);
    }
  }

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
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
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setSelectedRow((prev) => ({
        ...prev,
        Document: result.data,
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

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <AiOutlineAudit size={34} className="" title="Payroll" />
                <div>ASSET SERVICE</div>
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title={"Location"}
              options={Branch}
              name="Location"
              isSelectAll
              selectedValue={dates.Location?.toString()}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 sm:col-span-12">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 sm:col-span-12 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={filter}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked1}
              remark={remark}
              handleRemark={handleRemark}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center ">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[670px] bg-off dark:bg-dark">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg gap-3 h-full p-4">
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>
                      <span className="font-bold text-base">
                        EMPLOYEE NAME:
                      </span>{" "}
                      <span className="text-sm">
                        {selectedRow.EmpName?.toUpperCase()}
                      </span>
                    </p>
                    <p>
                      <span className="font-bold text-base">REASON:</span>{" "}
                      <span className="text-sm">
                        {selectedRow.Reason?.toUpperCase()}
                      </span>
                    </p>
                    <p>
                      <span className="font-bold text-base">SERVICE TYPE:</span>{" "}
                      <span className="text-sm">
                        {selectedRow.Service_TypeName?.toUpperCase()}
                      </span>
                    </p>
                    <p>
                      <span className="font-bold text-base">
                        EMPLOYEE DUE DATE:
                      </span>{" "}
                      <span className="text-sm">
                        {selectedRow.EmpDue_Date?.toUpperCase()}
                      </span>
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>
                      <span className="font-bold text-base">ASSET NAME:</span>{" "}
                      <span className="text-sm">
                        {selectedRow.AssetName?.toUpperCase()}
                      </span>
                    </p>

                    <p>
                      <span className="font-bold text-base">DESCRIPTION:</span>{" "}
                      <span className="text-sm">
                        {selectedRow.Description?.toUpperCase()}
                      </span>
                    </p>
                    <p>
                      <span className="font-bold text-base">
                        PRIORITY LEVEL:
                      </span>{" "}
                      <span className="text-sm">
                        {selectedRow.PriorityName?.toUpperCase()}
                      </span>
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-12 xl:col-span-12"></div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Service Date"
                      type="date"
                      name="Service_Date"
                      value={selectedRow?.Service_Date}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Part Amount"
                      type="text"
                      name="Part_Amount"
                      value={selectedRow?.Part_Amount}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Labour Amount"
                      type="text"
                      name="Labour_Amount"
                      value={selectedRow?.Labour_Amount}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-4 xl:col-span-6">
                    <Ainput
                      title="Next Due Date"
                      type="date"
                      name="NextDue_Date"
                      value={selectedRow?.NextDue_Date}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-12 xl:col-span-6">
                    <SelectSearch
                      title={"Service Status"}
                      options={StatusOption}
                      name={"Service_Status"}
                      selectedValue={selectedRow?.Service_Status}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-12 xl:col-span-6">
                    <Ainput
                      title="Description"
                      type="text"
                      name="New_Description"
                      value={selectedRow?.New_Description}
                      handleInputChange={Inputchange}
                    />
                  </div>
                  {status == "2" && (
                    <>
                      <div className="lg:col-span-6 md:col-span-6 col-span-12">
                        <label className="flex  uppercase text-xs font-bold mb-1">
                          Upload Document
                        </label>
                        <input
                          type="file"
                          title="upload Policy"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Button
                          variant={"outline"}
                          onClick={() => updatedataimage(1)}
                          className="mx-auto text-xs mt-5 w-full"
                        >
                          Upload
                        </Button>
                      </div>
                    </>
                  )}

                  {selectedRow?.Document && (
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${selectedRow?.Document}`}
                      />
                    </div>
                  )}
                  {status == "2" && (
                    <div className="col-span-12 flex justify-center items-center mt-5">
                      <Button variant={"save"} onClick={addservice}>
                        Save Service
                      </Button>
                    </div>
                  )}
                  <div className="col-span-12 md:col-span-12 xl:col-span-12 m-4"></div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Approver2;
