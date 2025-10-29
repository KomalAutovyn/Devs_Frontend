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
import TableComponent from "@/components/atoms/DynamicTable";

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

  const [Datatable, setDatatable] = useState([]);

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
  const [formData, setFormData] = useState({
    Date: currentDate,
    Order_No: "",
    Br_Code: String(user?.branch),
  });

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    branch();
    getmaxno();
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
      setBranchdata(response.data.Result.Branch);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const getmaxno = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/maxorderno`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const a = response.data.Result;
      setFormData((prev) => ({
        ...prev,
        Order_No: a,
      }));
      console.log(response, "Data saved successfully.");
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const generate = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/generatestock`,
        {
          formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "Data fatch successfully.");
      if (response.data.Status == false) {
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: `${response.data.Message}`,
        });
        setDatatable([]);
      } else {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: `${response.data.Message}`,
        });
        const modifiedData = response.data.Result.map((item) => ({
          ...item,
          Remark: "",
        }));
        setDatatable(modifiedData);
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const save = async () => {
    if (Datatable.length == 0) {
      showSideAlert("There is No Data For Save", "warning");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/savesuggestive`,
        {
          Datatable,
          Create_By: user.name,
          Br_Code: formData.Br_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "Data fatch successfully.");
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Suggestive Order Save successfully.",
      });
      setDatatable([]);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const refresh = () => {};

  const onDoubleClicked = (row) => {
    console.log("hhhhh");
  };

  const columnsShow2 = [
    "Part No",
    "Desc",
    "Min Stock Qty",
    "Stock Qty",
    "Order Qty",
    "Remark",
  ];

  const columns2 = [
    "Part_No",
    "Descr",
    "Min_Stock_Qty",
    "Stock_Qty",
    "Order_Qty",
    "Remark",
  ];

  const constraints2 = {
    Part_No: { type: "TEXT", disabled: true },
    Descr: { type: "TEXT", disabled: true },
    Min_Stock_Qty: { type: "TEXT", disabled: true },
    Stock_Qty: { type: "TEXT", disabled: true },
    Order_Qty: { type: "TEXT", disabled: true },
    Remark: { type: "TEXT" },
  };

  const a = user?.multi;
  const selectedValues = a.split(",");
  const filteredBranchData = branchdata?.filter((option) =>
    selectedValues.includes(option.value)
  );

  return (
    <>
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 flex items-center gap-2 font-semibold text-base lg:text-xl text-pretty uppercase">
            <FaTools className="text-gray-700 dark:text-white" />
            Part Suggestive Order
          </div>

          <div>
            <Button className="mr-1" variant={"update"} onClick={save}>
              save
            </Button>
            <Button
              className="mr-1"
              variant={"print"}
              onClick={() => {
                history.back();
              }}
            >
              back
            </Button>
            {/*
      <Button className="mr-1" variant={"print"} onClick={() => { console.log(Datatable,"data") }}>
        check
      </Button>
      */}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2 p-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
        <div className="lg:col-span-3 md:col-span-3 col-span-12">
          <Ainput
            title="Order No."
            type="text"
            handleInputChange={handleInputChange}
            name="Order_No"
            disabled
            value={`Order/${formData.Order_No}`}
          ></Ainput>
        </div>
        <div className="lg:col-span-3 md:col-span-3 col-span-12">
          <Ainput
            title="Date"
            type="date"
            name="Date"
            disabled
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
            //    disabled={true}
            initialValue={formData.Br_Code}
            handleInputChange={handleInputChange}
          ></Eselect>
        </div>
        <div className="lg:col-span-3 md:col-span-3 col-span-12 lg:mt-6 md:mt-6 mt-2">
          <Button variant={"save"} onClick={generate}>
            Suggestive Order
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 p-2 mt-1 gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
        <div className="col-span-12">
          {/* <DataTable data={Datatable} editableColumn="Remark"  onRowDoubleClick={onDoubleClicked} columns={columns1}> </DataTable> */}

          <TableComponent
            columns={columns2}
            tableData={Datatable}
            setTableData={setDatatable}
            constraints={constraints2}
            columnsShow={columnsShow2}
          />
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
