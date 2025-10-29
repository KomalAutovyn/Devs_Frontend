"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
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
import DataTable1 from "./_approverTable";
import { reportWebVitals } from "next/dist/build/templates/pages";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";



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


const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

  const [tabledata, setTabledata] = useState([]);
  const [Branch, setBranch] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [selectAsset, setSelectAsset] = useState([]);
  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [IssuedAsset, setIssuedAsset] = useState([]);

  interface ProductIssue {
    tran_id: number | null;
    Req_Date: string | null;
    EmpName: string | null;
    CategoryName: string | null;
    Category: string | null;
    Location: string | null;
    Issued_Asset: string | null;
    IssuedDate: string | null;
    Revoke_Reason: string | null;
    RevokeDate: string | null;
    Revoke_DateTo: string | null;
    SubCategoryName: string | null;
    SubCategory: string | null;
    Available: number | null;
    Description: string | null;
    Reason: string | null;
    isReturnable: string | null;
    Returnable: string | null;
    srm: string | null;
    Created_By: string | null;
  }
  const initialProductIssue: ProductIssue = {
    tran_id: null,
    Req_Date: null,
    EmpName: null,
    CategoryName: null,
    Category: null,
    Location: null,
    Issued_Asset: null,
    IssuedDate: null,
    Revoke_Reason: null,
    RevokeDate: null,
    Revoke_DateTo: null,
    SubCategoryName: null,
    SubCategory: null,
    Available: null,
    Description: null,
    Reason: null,
    isReturnable: null,
    Returnable: null,
    srm: null,
    Created_By: user?.name,
  };

  const columns1 = [
    {
      Header: "Request Id",
      accessor: "tran_id",
      width: 10,
    },
    {
      Header: "Date",
      accessor: "Req_Date",
      width: 10,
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
    {
      Header: "Employee/Department",
      accessor: "EmpName",
      width: 10,
    },
    {
      Header: "Type of Asset",
      accessor: "SubCategoryName",
      width: 10,
    },
    {
      Header: "Available",
      accessor: "Available",
      width: 10,
      align: "right",
    },
    {
      Header: "Requested Quantity",
      accessor: "Quantity",
      width: 10,
      align: "right",
    },
    {
      Header: "Approved Quantity",
      accessor: "Appr1_Qty",
      width: 10,
      align: "right",
    },
    {
      Header: "Description",
      accessor: "Description",
      width: 10,
    },
    {
      Header: "Reason",
      accessor: "Reason",
      width: 10,
    },
    {
      Header: "Returnable",
      accessor: "isReturnable",
      width: 10,
    },
  ];

  const columns2 = [
    {
      Header: "SRNO",
      accessor: "UTD",
      width: 10,
    },
    {
      Header: "Asset NAME",
      accessor: "Name",
      width: 10,
    },
    {
      Header: "Quantity",
      accessor: "Qty",
      width: 10,
    },
    {
      Header: "Serial No",
      accessor: "Serial_No",
      width: 10,
    },
    {
      Header: "Model",
      accessor: "Model",
      width: 10,
    },
    {
      Header: "Description",
      accessor: "Description",
      width: 10,
    },
    {
      Header: "Issue Qty",
      accessor: "issue_qty",
      Cell: ({ row }) => (
        <input
          id={`issue-qty-input-${row.index}`} // Give each input a unique ID for focus management
          type="number"
          value={row.original.issue_qty} // Show 1 if flag is 1
          onChange={(e) => handleInputChangeforasset(e.target.value, row.index)}
          onFocus={() => setFocusedIndex(row.index)} // Keep track of the focused input
          style={{ width: "100%" }}
          disabled={row.original.flag} // Disable input if flag is 1
          className="flex h-6 w-full rounded dark:bg-input bg-white px-3 py-0.5 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
        />
      ),
    },
  ];

  const handleInputChangeforasset = (value, rowIndex) => {
    const updatedData = [...IssuedAsset];
    updatedData[rowIndex].issue_qty = value
    setIssuedAsset(updatedData);
    const total = updatedData.reduce(
      (acc, row) => acc + (parseInt(row.issue_qty, 10) || 0),
      0
    );
    setTotalIssueQty(total);
    setFocusedIndex(rowIndex);
  };
  useEffect(() => {
    if (focusedIndex !== null) {
      const input = document.getElementById(`issue-qty-input-${focusedIndex}`);
      if (input) {
        input.focus();
      }
    }
  }, [IssuedAsset, focusedIndex]);

  const IssueOption = [
    { label: "Pending", value: "2" },
    { label: "Issued", value: "1" },
    { label: "Revoked", value: "3" },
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
  const [filter, setFilter] = useState([]);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [assetDetails, setAssetDetails] = useState(null);

  const [selectedRowIds, setselectedRowIds] = useState([]);
  const [selectedRow, setSelectedRow] =
    useState<ProductIssue>(initialProductIssue);

  const [SubCategory, setSubCategory] = useState([])
  const [check, setCheck] = useState(true);
  const [status, setStatus] = useState("2");
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const doubleclicked1 = async (row) => {
    setAssetDetails(null);
    setSelectedRow(initialProductIssue);
    setSelectedRow(row);
    await IssuedAssetApi(row);
    setIsDialogOpen(true);
    console.log(status, "status");
  };

  const Inputchange = (name, value) => {
    setSelectedRow((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const IssuedAssetApi = async (row) => {
    console.log(row, 'rowdata')
    console.log(status, 'status')
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/IssuedAsset`,
        {
          SubCategory: row.SubCategory,
          Location: user?.branch,
          Issued_Asset: row.Issued_Asset,
          status: status,
          tran_id: row.tran_id
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "result.data");
      setIssuedAsset(result.data.Result);
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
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
          `${process.env.NEXT_PUBLIC_URL}/Asset/StockManagerView`,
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
        setFilter(filterData(result?.data.Result, status));
        setSubCategory(result.data.subcategory)
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };

  const Updatedata = async () => {

    if (!selectedRow.IssuedDate) {
      showSideAlert("Please Select Issued Date", "info");
      return
    }

    if (!selectedRow.Returnable) {
      showSideAlert("Please Select Returnable", "info");
      return
    }
    if (selectedrowdata?.length == '0') {
      showSideAlert("Please Select The Asset", "info");
      return
    }
    try {
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/UpdateAssetIssue`,
        { selectedRow, selectedrowdata, Status: status },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            name: user?.name
          },
        }
      );
      setIsClicked(false);
      setIsDialogOpen(false);
      setSelectedRow(initialProductIssue);
      await showdata();
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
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

  useEffect(() => {
    branchapi();
  }, []);

  function filterData(dataArray, status) {
    if (status == "1") {
      return dataArray.filter((item) => item.Issued_Asset != null && item.Revoked_Asset === null);
    } else if (status == "2") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Issued_Asset === null);
    }
    else if (status == "3") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Issued_Asset !== null && item.Revoked_Asset !== null);
    }
  }

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                <AiOutlineAudit size={34} className=""  />
                <div>STOCK MANAGER VIEW</div>
              </div>
              <Button
                variant={"print"}
                onClick={() => window.history.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-3">
            <SelectSearch
              title={"Location"}
              options={Branch}
              name="Location"
              isSelectAll
              selectedValue={dates.Location?.toString()}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-3">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className="md:col-span-2 mt-5">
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
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-lg  bg-off dark:bg-input ">
            <DialogHeader>
              <DialogTitle>Assets</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="col-span-12 xl:col-span-12">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                      <SelectSearch
                        title="Change SubCategory"
                        options={SubCategory}
                        name="SubCategory"
                        selectedValue={selectedRow.SubCategory}
                        handleInputChange={Inputchange}
                      />
                    </div>
                    <div className="col-span-3">
                      <Button onClick={() => IssuedAssetApi(selectedRow)} variant={"save"} className="mt-6">
                        Show
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <DataTable1
                    columns={columns2}
                    check={check}
                    selectValue="UTD"
                    data={IssuedAsset}
                    setsellectedrowdata={setsellectedrowdata}
                    selectedRowIds={selectedRowIds}
                    height="400px"
                    texta="Issue The Selected Asset"
                    textab="Revoke The Selected Asset"
                    selectedRow={selectedRow}
                    // onRowDoubleClick={doubleclicked}
                    handleapprove={Updatedata}
                    Inputchange={Inputchange}
                    status={status}
                  />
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
