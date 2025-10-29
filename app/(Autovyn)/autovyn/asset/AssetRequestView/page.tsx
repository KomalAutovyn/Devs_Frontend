"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import DataTable1 from "./approvertable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import FileViewer from "../_FileViewer";
import { useDateRange } from "@/app/hooks/use-date-range";

const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "Srno", accessor: "tran_id" },
    { Header: "PR Number", accessor: "PrNumber" },
    {
      Header: "Request Date",
      accessor: "Req_Date",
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

    { Header: "Request Raiser", accessor: "Request_Raiser" },
    { Header: "Request Type", accessor: "Request_Type_Name" },
    { Header: "Department", accessor: "DepartmentName" },
    { Header: "Employee Name", accessor: "EmployeeName" },
    { Header: "Location", accessor: "Location" },
    { Header: "Asset Category", accessor: "CategoryName" },
    { Header: "Number of Items", accessor: "Total_Items" },
    { Header: "Total Amount", accessor: "Total_Price" },
  ];

  const columns2 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Product Code", accessor: "Product_Code" },
    { Header: "Subcategory", accessor: "SubCategory" },
    { Header: "Description", accessor: "Item_Description" },
    { Header: "Quantity", accessor: "Quantity" },
    { Header: "Unit Price", accessor: "Unit_Price" },
    { Header: "Total Price", accessor: "Total_Price" },
    { Header: "Available", accessor: "Available" },
    { Header: "Status", accessor: "status" },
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
  const [popupdata, setPopupdata] = useState([]);

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || getDateOneMonthAgo(),
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 0,
  });

  interface PurchaseRequest {
    Quotation1: string | null;
    Quotation2: string | null;
    Quotation3: string | null;
  }
  const initialPurchaseRequest: PurchaseRequest = {
    Quotation1: null,
    Quotation2: null,
    Quotation3: null,
  };

  const [selectedRow, setSelectedRow] = useState<PurchaseRequest>(
    initialPurchaseRequest
  );
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [selectedrowdata1, setsellectedrowdata1] = useState([]);
  const [branch, setBranch] = useState([]);
  const [check, setCheck] = useState(true);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const router = useRouter();
  const doubleclicked = async (row) => {
    console.log(row, "row");
    // setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetRequestdtlView`,
        {
          UTD: row.tran_id,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      //   setIsClicked(false);
      setPopupdata(result.data);
      console.log(result, "result");
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
    setIsDialogOpen(true);
    setsellectedrowdata1([]);
  };

  const doubleclicked1 = async () => { };

  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };
  useEffect(() => {
    api();
    showdata();
  }, []);

  const showdata = async () => {
    setsellectedrowdata([]);

    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else {
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseRequestView`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        console.log(result.data.Result);
        setTabledata(result.data.Result);
        // const data = filterData(result?.data.Result, status);

        // setFilter(filterData(result?.data.Result, status));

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

  const UpdateIsapproval = async (approverIds, status) => {
    setsellectedrowdata([]);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/IsApproval`,
        {
          UTD: approverIds,
          status: status,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
    } catch (err) {
      console.log(err);
    }
  };

  const Approver = async () => {
    // console.log(selectedrowdata1, "selectedrowdata1");
    const Status = selectedrowdata1.filter((row) => row.rowData.status != null);
    if (Status.length > 0) {
      toast({
        title: `Cannot Add Quotation`,
        variant: "destructive",
      });
      return;
    }
    if (!selectedrowdata1 || selectedrowdata1.length === 0) {
      toast({
        title: `Please select one or more items`,
        variant: "destructive",
      });
      return; // Stop further execution if no items are selected
    }
    setIsDialogOpen1(true);
    // const approverIds = selectedrowdata1.map((row) => row.id).join(",");
    // await UpdateIsapproval(approverIds, "1");
    // toast({
    //   title: `Approval Request Raised Successfully`,
    //   variant: "default",
    // });
    // setIsDialogOpen(false);
  };

  const AddQuotations = async () => {
    const approverIds = selectedrowdata1.map((row) => row.id).join(",");
    setsellectedrowdata([]);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/IsQuotation`,
        {
          UTD: approverIds,
          selectedRow: selectedRow,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
    } catch (err) {
      console.log(err);
    }
    toast({
      title: `Approval Request Raised Successfully`,
      variant: "default",
    });
    setIsDialogOpen(false);
    setIsDialogOpen1(false);
    setSelectedRow([]);
  };

  const IssueAsset = async () => {
    const Status = selectedrowdata1.filter((row) => row.rowData.status != null);
    if (Status.length > 0) {
      toast({
        title: `Cannot Issue`,
        variant: "destructive",
      });
      return;
    }

    if (!selectedrowdata1 || selectedrowdata1.length === 0) {
      toast({
        title: `Please select one or more items`,
        variant: "destructive",
      });
      return; // Stop further execution if no items are selected
    }
    for (const row of selectedrowdata1) {
      const availableValue = row.rowData.Available;
      if (
        availableValue === 0 ||
        availableValue === null ||
        availableValue === ""
      ) {
        toast({
          title: `Cannot Issue Unavailable Item`,
          variant: "destructive",
        });
        return;
      }
    }
    const approverIds = selectedrowdata1.map((row) => row.id).join(",");
    await UpdateIsapproval(approverIds, "2");
    toast({
      title: `Send Successfully`,
      variant: "default",
    });
    router.push(
      `/autovyn/asset/assetissue/DirectAssetIssue?IssueUTD=${approverIds}&AssetRequestUTD=${selectedrowdata1[0].rowData.AssetRequestUTD}`
    );
  };

  const handleFileChange = (event, quotationNumber) => {
    const file = event.target.files[0];
    setSelectedRow((prevData) => ({
      ...prevData,
      [`Quotation${quotationNumber}`]: file,
    }));
  };

  const updatedataimage = async (status) => {
    const fileKey = `Quotation${status}`;
    const selectedFile = selectedRow[fileKey];

    if (!selectedFile) {
      toast({
        title: `Select an Image for Quotation ${status} to Upload`,
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("name", user?.name);
      formdata1.append("Image", selectedFile);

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
        [`Quotation${status}`]: result.data,
      }));

      toast({
        title: `Document Uploaded Successfully for Quotation ${status}`,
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
                <FaUsers size={34} className="" title="Payroll" />
                <div>PURCHASE REQUEST VIEW</div>
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                BACK
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-6 lg:col-span-3 sm:col-span-12">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          {/* <div className="md:col-span-3">
            <SelectSearch
              title={"status"}
              options={Status}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div> */}
          <div className="md:col-span-6 lg:col-span-2 sm:col-span-12 mt-6">
            <Button onClick={showdata} variant={"save"} className="w-full">
              Show
            </Button>
          </div>
          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              remark={remark}
              handleRemark={handleRemark}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl xs:h-[600px]">
              <DialogHeader>
                <DialogTitle>Order Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <DataTable1
                    columns={columns2}
                    check={check}
                    selectValue="UTD"
                    data={popupdata}
                    setsellectedrowdata={setsellectedrowdata1}
                    height="400px"
                    onRowDoubleClick={doubleclicked1}
                    ApprovalRequest={Approver}
                    AssignAsset={IssueAsset}
                  />
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <div className="col-span-12 mt-2 items-center ">
            <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
              <DialogContent className="w-full max-w-screen-md xs:h-[500px] bg-off dark:bg-dark">
                <DialogHeader>
                  <DialogTitle>Details</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-12 text-lg gap-3 h-full p-4">
                      <div className="lg:col-span-6 md:col-span-6 col-span-12">
                        <label className="flex  uppercase text-xs font-bold mb-1">
                          Quotation1
                        </label>
                        <input
                          type="file"
                          title="upload Policy"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event, 1)}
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

                      {selectedRow?.Quotation1 && (
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${selectedRow?.Quotation1}`}
                          />
                        </div>
                      )}

                      <div className="lg:col-span-6 md:col-span-6 col-span-12">
                        <label className="flex  uppercase text-xs font-bold mb-1">
                          Quotation2
                        </label>
                        <input
                          type="file"
                          title="upload Policy"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event, 2)}
                          className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Button
                          variant={"outline"}
                          onClick={() => updatedataimage(2)}
                          className="mx-auto text-xs mt-5 w-full"
                        >
                          Upload
                        </Button>
                      </div>

                      {selectedRow?.Quotation2 && (
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${selectedRow?.Quotation2}`}
                          />
                        </div>
                      )}

                      <div className="lg:col-span-6 md:col-span-6 col-span-12">
                        <label className="flex  uppercase text-xs font-bold mb-1">
                          Quotation3
                        </label>
                        <input
                          type="file"
                          title="upload Policy"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event, 3)}
                          className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Button
                          variant={"outline"}
                          onClick={() => updatedataimage(3)}
                          className="mx-auto text-xs mt-5 w-full"
                        >
                          Upload
                        </Button>
                      </div>

                      {selectedRow?.Quotation3 && (
                        <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${selectedRow?.Quotation3}`}
                          />
                        </div>
                      )}
                      <div className="lg:col-span-12 md:col-span-12 col-span-12 flex justify-center mt-6">
                        <Button
                          variant={"save"}
                          onClick={AddQuotations}
                          className="px-12"
                        >
                          Approval Request Raised
                        </Button>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
