"use client";
import { cn } from "@/lib/utils";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import SelectSearch from "@/components/atoms/Select";
import { useToast } from "@/components/ui/use-toast";
import AinputDate from "@/components/atoms/dateInput";
import FileViewer from "@/components/atoms/Fileviewer";
type CardProps = React.ComponentProps<typeof Card>;
export default function CardDemo({ className, ...props }: CardProps) {
  const user = useCurrentUser();
  const [clicked, setClicked] = useState(false);
  const { toast } = useToast();
  const [tabledata1, setTabledata1] = useState([]);
  const [varient, setvarient] = useState([]);
  const pymt = [
    { value: "CASH", label: "CASH" },
    { value: "CHEQUE", label: "CHEQUE" },
    { value: "CREDIT CARD", label: "CREDIT CARD" },
    { value: "NEFT/RTGS", label: "NEFT/RTGS" },
    { value: "UPI", label: "UPI" },
  ];

  const initialData = {
    Dise_Amt: null,
    Bill_No: null,
    Customer_Name: null,
    Mobile_No: null,
    Mode_OF_Payement: null,
    Model_Variant: null,
    Location: user?.branch,
    Created_By: user?.name,
    srm: user?.EMPCODE,
  };
  const [data, setData] = useState(initialData);
  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? "0" + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? "0" + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();
  const [other, setOther] = useState({
    Valid_From: firstDayOfCurrentMonth,
    Valid_Upto: LastDayOfCurrentMonth,
  });
  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/PreData`,
        {
          empcode: user?.EMPCODE,
          Valid_From: other.Valid_From,
          Valid_Upto: other.Valid_Upto,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setvarient(response.data.varient);
      setTabledata1(response.data.result);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const handleInputChange = (name, value) => {
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleInputChange1 = (name, value) => {
    setOther((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const columns1 = [
    {
      Header: "Date",
      accessor: "Request", // accessor matches the key in your data
    },
    {
      Header: "Bill No",
      accessor: "Bill_No", // accessor matches the key in your data
    },
    {
      Header: "Customer Name",
      accessor: "Customer_Name",
    },
    {
      Header: "Mobile No",
      accessor: "Mobile_No",
    },
    {
      Header: "Mode of Payment",
      accessor: "Mode_OF_Payement",
    },
    {
      Header: "Model Variant",
      accessor: "Model_Variant_Name",
    },
    {
      Header: "Amount",
      accessor: "Dise_Amt",
    },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-0.5  ${
            row.original.Appr_1_Stat == 1
              ? "border-save"
              : row.original.Appr_1_Stat == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-0.5  ${
            row.original.Appr_2_Stat == 1
              ? "border-save"
              : row.original.Appr_2_Stat == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
  ];
  const handleTableClick = (row) => {
    if (row.Appr_1_Stat) {
      toast({
        title: "Cannot Update This Entry",
        variant: "destructive",
      });
      return;
    }
    setData((prevData) => ({
      ...prevData,
      Customer_Name: row.Customer_Name,
      Bill_No: row.Bill_No,
      Created_By: user?.name,
      Model_Variant: row.Model_Variant,
      Mode_OF_Payement: row.Mode_OF_Payement,
      Dise_Amt: row.Dise_Amt,
      tran_id: row.tran_id,
      Mobile_No: row.Mobile_No,
      Document: row.Document,
    }));
  };
  const handleSave = async () => {
    if (data.Customer_Name == null || data.Customer_Name == "") {
      toast({
        title: "Enter Customer Name ",
        variant: "destructive",
      });
    } else if (
      data.Mobile_No == null ||
      data.Mobile_No == "" ||
      data.Mobile_No.length > 10
    ) {
      toast({
        title: "Enter Mobile No ",
        variant: "destructive",
      });
    } else if (data.Dise_Amt == null || data.Dise_Amt == "") {
      toast({
        title: "Enter Amount",
        variant: "destructive",
      });
    } else {
      setClicked(true);
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker`,
          data,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setData(initialData);
        document.getElementById("imageInput").value = "";
        await fetchData();

        toast({
          title: "Request Raised Successfully",
          variant: "default",
        });
        setClicked(false);
      } catch (err) {
        toast({
          title: "Failed to Raise Request ",
          description: err?.response?.data?.Message || "Something went wrong.",
          variant: "destructive",
        });
        setClicked(false);
        setData(initialData);
        console.log(err);
      }
    }
  };
  const handleUpdate = async () => {
    if (data.Customer_Name == null || data.Customer_Name == "") {
      toast({
        title: "Enter Customer Name ",
        variant: "destructive",
      });
    } else if (
      data.Mobile_No == null ||
      data.Mobile_No == "" ||
      data.Mobile_No.length > 10
    ) {
      toast({
        title: "Enter Mobile No ",
        variant: "destructive",
      });
    } else if (data.Dise_Amt == null || data.Dise_Amt == "") {
      toast({
        title: "Enter Amount",
        variant: "destructive",
      });
    } else {
      setClicked(true);

      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/Update`,
          data,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setData(initialData);
        document.getElementById("imageInput").value = "";

        await fetchData();
        toast({
          title: "Request Updated Successfully",
          variant: "default",
        });
        setClicked(false);
      } catch (err) {
        toast({
          title:  "Failed to Update Request ",
          variant: "destructive",
        });
        setData(initialData);
        setClicked(false);

        await fetchData();
        console.log(err);
      }
    }
  };
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    const formdata2 = new FormData();
    formdata2.append("name", user?.name);
    formdata2.append("Image", file);
    try {
      const imageResult = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Payment_Tracker/uploadeddocument`,
        formdata2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setData((prev) => ({
        ...prev,
        Document: imageResult.data,
      }));
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <main className="grid grid-cols-12 w-full gap-2 mt-5">
      <div className="col-span-12 xl:col-span-4 h-full">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
          <div className="grid grid-cols-12 gap-0 p-1 rounded-md">
              <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2">
                <div className="p-1">
                   <FaClipboardCheck size={30} className="" title="Presale" />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 w-full ">
            <div className="col-span-12 xl:col-span-10 md:col-span-10 md:gap-2">
              <div className="p-1">
                <SmallTitle text={`Payment Tracker`} />
              </div>
            </div>
            <div className="col-span-12 xl:col-span-2 md:col-span-2 md:gap-2">
              <div className="p-1">
                {/* <Switch className="mt-2" onClick={handleclick} /> */}
              </div>
            </div>
            <div className="col-span-12 xl:col-span-12 md:col-span-12 md:gap-2">
              <hr className="bg-body-color" />
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <Ainput
                  value={data.Customer_Name}
                  handleInputChange={handleInputChange}
                  title="Customer Name"
                  name={"Customer_Name"}
                  type="text"
                  redlabel="*"
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <Ainput
                  value={data.Mobile_No}
                  handleInputChange={handleInputChange}
                  title="Mobile No"
                  name={"Mobile_No"}
                  type="number"
                  redlabel="*"
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <SelectSearch
                  selectedValue={data.Model_Variant}
                  options={varient}
                  title="Model Variant"
                  name={"Model_Variant"}
                  handleInputChange={handleInputChange}
                  redlabel="*"
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <Ainput
                  value={data.Bill_No}
                  handleInputChange={handleInputChange}
                  title="Bill No (Optional)"
                  name={"Bill_No"}
                  type="text"
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <SelectSearch
                  selectedValue={data.Mode_OF_Payement}
                  options={pymt}
                  title="Mode Of Payment (optional)"
                  name={"Mode_OF_Payement"}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="p-1">
                <Ainput
                  handleInputChange={handleInputChange}
                  value={data.Dise_Amt}
                  title="Amount"
                  name={"Dise_Amt"}
                  type="number"
                  redlabel="*"
                />
              </div>
            </div>
            <div className="col-span-12  md:gap-2">
              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <label className="flex  uppercase text-xs font-bold mb-1">
                  Upload Document
                </label>
                <input
                  type="file"
                  title="upload Policy"
                  id="imageInput"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
            </div>

            {data?.Document && (
              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <FileViewer
                  fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${data?.Document}`}
                />
              </div>
            )}
            <div className="col-span-12 md:gap-2">
              <div className="col-span-12 md:col-span-6 md:gap-2 flex">
                <div className="p-1 w-full mt-2">
                  <Button
                    variant={data.tran_id ? "update" : "save"}
                    className="w-full uppercase"
                    onClick={data.tran_id ? handleUpdate : handleSave}
                    disabled={clicked}
                  >
                    {data.tran_id ? "Update" : "Save"}
                  </Button>
                </div>
              </div>
            </div>

            <div className="py-1"></div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8 h-full">
        <div className="justify-center p-1 ">
          <Card className={cn("w-full", className)} {...props}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="grid grid-cols-12 gap-0 p-1 rounded-md">
              <div className="col-span-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="p-1 flex gap-x-4">
                     <FaClipboardCheck size={30} className="" title="Presale" />
                    <SmallTitle text={"My Requests"} />
                  </div>
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    back
                  </Button>
                </div>
                <div className="col-span-12 xl:col-span-6 md:col-span-6 md:gap-2 flex"></div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full ">
              <div className="col-span-12 xl:col-span-12 flex gap-x-2">
                <div className="grid grid-cols-12 gap-2 p-1 rounded  w-full ">
                  <div className="col-span-6 lg:col-span-2">
                    <Ainput
                      title="Date From"
                      type="date"
                      name="Valid_From"
                      value={other.Valid_From}
                      handleInputChange={handleInputChange1}
                    />
                  </div>
                  <div className="col-span-6 lg:col-span-2">
                    <Ainput
                      title="Date Upto"
                      type="date"
                      name="Valid_Upto"
                      value={other.Valid_Upto}
                      handleInputChange={handleInputChange1}
                    />
                  </div>
                  <div className="col-span-6 lg:col-span-2">
                    <Button
                      variant={"outline"}
                      className="w-full uppercase mt-6"
                      onClick={fetchData}
                    >
                      show
                    </Button>
                  </div>
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 -mt-0 md:-mt-11">
                <DataTable
                  columns={columns1}
                  data={tabledata1}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
