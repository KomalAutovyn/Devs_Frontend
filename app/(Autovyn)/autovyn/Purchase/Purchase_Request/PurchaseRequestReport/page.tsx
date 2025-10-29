"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DataTable1 from "../../../asset/AssetRequestView/approvertable";
import SelectSearch from "@/components/atoms/Select";
import { IoCart } from "react-icons/io5";

export default function page() {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const getStatusClass = (value: string) => {
    if (value === "REJECTED") return "border-2 border-exit";
    if (value === "APPROVED") return "border-2 border-green";
    if (value === "PENDING") return "border-2 border-yellow";
    return "";
  };

  const StatusCell = ({ value }: { value: string }) => {
    if (!value) return null;

    return (
      <div
        className={`px-2 py-1 rounded border-[3px] text-center align-right ${getStatusClass(
          value
        )}`}
      >
        {value}
      </div>
    );
  };

  const columns = [
    { Header: "SRNO", accessor: "tran_id" },
    { Header: "PR Number", accessor: "PrNumber" },
    {
      Header: "Request Date",
      accessor: "Req_Date",
      Cell: ({ value }) => formatDate(value),
    },
    { Header: "Request Raise", accessor: "Request_Raiser" },
    { Header: "Request Type", accessor: "Request_Type_Name" },
    { Header: "Department", accessor: "DepartmentName" },
    { Header: "Category", accessor: "CategoryName" },
    // { Header: "SubCategory", accessor: "SubCategoryName" },
    // { Header: "Description", accessor: "Description", },
    // { Header: "Quantity", accessor: "RealQuantity" },
    { Header: "Location", accessor: "Location" },
    { Header: "Number of Items", accessor: "Total_Items" },
    { Header: "Unit Price", accessor: "Total_Price" },
    { Header: "Status", accessor: "Status" },
  ];

  const columns2 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Product Code", accessor: "Product_Code" },
    { Header: "Subcategory", accessor: "SubCategory" },
    { Header: "Description", accessor: "Item_Description" },
    { Header: "Quantity", accessor: "Quantity" },
    { Header: "Unit Price", accessor: "Unit_Price" },
    { Header: "Total Price", accessor: "Total_Price" },
    { Header: "Approver1 Name", accessor: "Approver1" },
    { Header: "Status1", accessor: "Appr1Status", Cell: StatusCell },
    { Header: "Approver1 Remark", accessor: "Appr1Remark" },
    { Header: "Approver2 Name", accessor: "Approver2" },
    { Header: "Status2", accessor: "Appr2Status", Cell: StatusCell },
    { Header: "Approver2 Remark", accessor: "Appr2Remark" },
    { Header: "Approver3 Name", accessor: "Approver3" },
    { Header: "Status3", accessor: "Appr3Status", Cell: StatusCell },
    { Header: "Approver3 Remark", accessor: "Appr3Remark" },
    { Header: "Final Status", accessor: "FinalStatus", Cell: StatusCell },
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

  const [isLoading, setIsLoading] = useState(false);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [popupdata, setPopupdata] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");
  const [status, setStatus] = useState("3");
  const [filter, setFilter] = useState([]);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    status: 3,
  });

  const IssueOption = [
    { label: "All", value: "3" },
    { label: "Open", value: "1" },
    { label: "Close", value: "2" },
  ];

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    ShowData();
  }, []);

  const ShowData = async () => {
    console.log(dates, "date");
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseRequestView`,
        {
          loc_code: user?.branch,
          dateFrom: dates?.DATE_FROM,
          dateto: dates?.DATE_TO,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );
      console.log(result?.data?.Result, "PurchaseReportview");
      setTabledata(result?.data?.Result);
      setFilter(filterData(result?.data.Result, status));
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const [count, setCount] = useState<number>(0);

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
            compcode: user?.Comp_Code,
            name: user?.name,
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
  };

  function filterData(dataArray, status) {
    if (status == "1") {
      return dataArray.filter((item) => item.Status === "OPEN");
    } else if (status == "2") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Status === "CLOSE");
    }else{
        return dataArray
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
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                 <IoCart size={38} className="-mt-1" title="Purchase" />
                <div className="ml-2">All Purchase Request View</div>
              </div>
              <div className="mt-2 sm:mt-0">
                <Button
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                >
                  {" "}
                  Back{" "}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-2 lg:mt-5 mt-2 md:mt-5">
            <Button
              variant={"save"}
              className="mt-1 w-full"
              color="primary"
              onClick={ShowData}
            >
              {" "}
              show{" "}
            </Button>
          </div>
       
          <div className="col-span-12 lg:col-span-5 md:col-span-6 sm:col-span-6 font-bold px-4"></div>
          <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4">
            Total Rows :- {count}{" "}
          </div>
          <div className="col-span-12 -mt-0 md:-mt-11">
            <DataTable
              columns={columns}
              data={filter}
              onRowDoubleClick={doubleclicked}
              filterPosition="FilterData"
              numericFilterColumns={[]}
              onRowCountChange={setCount}
            />
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-[1500px] xs:h-[600px] flex flex-col p-3">
            <DialogHeader className="shrink-0">
              <DialogTitle>Order Details</DialogTitle>
              <hr className="bg-body-color" />
            </DialogHeader>

            {/* Search input bar fixed */}
            <div className="shrink-0 flex justify-end mb-2">
              <div className="w-full flex justify-end">
                <input
                  className="border-0 px-3 w-52 dark:text-white py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
                  type="text"
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Search..."
                />
              </div>
            </div>

            {/* Scrollable Table */}
            <div className="flex-grow overflow-y-auto">
              <DataTable1
                columns={columns2}
                selectValue="UTD"
                data={popupdata}
                height="100%" // Let the parent div handle scroll
                onRowDoubleClick={() => console.log("aa")}
                globalFilter={globalFilter}
                setGlobalFilter={setGlobalFilter}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
