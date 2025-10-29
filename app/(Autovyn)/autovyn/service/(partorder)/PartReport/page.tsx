"use client";

import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { RxCross1 } from "react-icons/rx";
import { useEffect, useState } from "react";
import { BsCurrencyRupee } from "react-icons/bs";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Checkbox } from "antd";
import Swal from "sweetalert2";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import DataTable from "@/components/Templates/reactTable";
import { FaTools } from "react-icons/fa";

const columns1 = [
  // { Header: "Sr No", accessor: "srno" },
  { Header: "Part No", accessor: "Part_No" },
  { Header: "Desc", accessor: "Descr" },
  { Header: "Min Stock Qty", accessor: "Min_Stock_Qty" },
  { Header: "Stock Qty", accessor: "Stock_Qty" },
  { Header: "Order Qty", accessor: "Order_Qty" },
  { Header: "Remark", accessor: "Remark" },
];

function showSideAlert(message: any, type: any) {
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

const Page = () => {
  const user = useCurrentUser();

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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [branchdata, setBranchdata] = useState([]);
  const [TableData, setTableData] = useState([]);
  const [formData, setFormData] = useState({
    Date: currentDate,
    Order_No: "",
    Br_Code: String(user?.branch),
  });
  const [flag, setFlag] = useState(true);

  const branchs = user?.multi;
  const brancharray = branchdata;
  const branchArray = branchs.split(",");

  const branchMap = Object.fromEntries(
    brancharray.map((branch) => [branch.value, branch.label])
  );

  const filteredColumns = [];
  filteredColumns.push({ Header: "Part No", accessor: "part_no" });
  filteredColumns.push({ Header: "Desc", accessor: "descr" });

  const firstDataObject = TableData[0] || {
    part_no: "part-1",
    descr: "Sample Part",
  };
  const keys = Object.keys(firstDataObject);

  branchArray.forEach((branch) => {
    const branchNumber = branch; // e.g., '1'
    const branchLabel = branchMap[branchNumber];

    const minStockHeader = `Min Stock Qty (${branchLabel})`;
    const stockHeader = `Stock Qty (${branchLabel})`;

    if (keys.includes(`Min_Stock_Qty_${branchNumber}`)) {
      filteredColumns.push({
        Header: minStockHeader,
        accessor: `Min_Stock_Qty_${branchNumber}`,
      });
    }
    if (keys.includes(`stock_qty_${branchNumber}`)) {
      filteredColumns.push({
        Header: stockHeader,
        accessor: `stock_qty_${branchNumber}`,
      });
    }
  });

  filteredColumns.push({ Header: "Total Order Qty", accessor: "total" });

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    branch();
  }, []);

  const branch = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/branch`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "Data saved successfully.");
      console.log(response.data.Result.Branch, "Data saved successfully.");
      setBranchdata(response.data.Result.Branch);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const getdata = async () => {
    setTableData([]);
    setFlag(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/getreport`,
        {
          Br_Code: formData.Br_Code,
          date: formData.Date,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "Data fatch successfully.");
      setTableData(response.data.Result);
      if (response.data.Result.length == 0) {
        Swal.fire({
          icon: "info",
          title: "Info!",
          text: "There is no data for this date.",
        });
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const getdataall = async () => {
    setFlag(false);
    setTableData([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/getreportall`,
        {
          Br_Code: user?.multi,
          date: formData.Date,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "Data fatch successfully.");
      setTableData(response.data.Result);
      if (response.data.Result.length == 0) {
        Swal.fire({
          icon: "info",
          title: "Info!",
          text: "There is no data for this date.",
        });
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const refresh = () => {};

  const onDoubleClicked = (row) => {
    console.log("hhhhh");
  };
  const a = user?.multi;
  const selectedValues = a.split(",");
  const filteredBranchData = branchdata.filter((option) =>
    selectedValues.includes(option.value)
  );
  return (
    <>
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="px-1 flex items-center gap-2 font-semibold text-base lg:text-xl text-pretty uppercase">
      <FaTools className="text-gray-700 dark:text-white" />
      Part Suggestive Report
    </div>
    <div>
      <Button
        className="mr-1"
        variant={"print"}
        onClick={() => {
          history.back();
        }}
      >
        back
      </Button>
    </div>
  </div>
</div>
      <div className="grid grid-cols-12  p-2  gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
        <div className="lg:col-span-3 md:col-span-3 col-span-12">
          <Ainput
            title="Date"
            type="date"
            name="Date"
            value={formData.Date}
            handleInputChange={handleInputChange}
          ></Ainput>
        </div>
        <div className="lg:col-span-3 md:col-span-3 col-span-12">
          <Eselect
            h={"9"}
            title="Branch"
            option={filteredBranchData}
            name="Br_Code"
            initialValue={formData.Br_Code}
            handleInputChange={handleInputChange}
          ></Eselect>
        </div>
        <div className="lg:col-span-3 md:col-span-3 col-span-12 lg:mt-6 md:mt-6 mt-2">
          <Button variant={"save"} onClick={getdata}>
            Show Report
          </Button>
        </div>
        <div className="lg:col-span-3 lg:text-end md:text-end md:col-span-3 col-span-12 lg:mt-6 md:mt-6 mt-2">
          <Button variant={"save"} onClick={getdataall}>
            All Branch Report
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 p-2 mt-1 gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
        <div className="col-span-12">
          {flag == true && (
            <DataTable
              data={TableData}
              onRowDoubleClick={onDoubleClicked}
              columns={columns1}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            >
              {" "}
            </DataTable>
          )}
          {flag == false && (
            <DataTable
              data={TableData}
              onRowDoubleClick={onDoubleClicked}
              columns={filteredColumns}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            >
              {" "}
            </DataTable>
          )}
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex ">
              {" "}
              <DialogTitle>Please Fill the OTP</DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription></DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default Page;
