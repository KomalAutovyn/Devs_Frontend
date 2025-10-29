"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import SmallTitle from "@/components/atoms/smallTitle";
import IcmFixTable from "./icmFixTable";
import XsTitle from "@/components/atoms/xsTitle";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useTheme } from "next-themes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import DynamicTable from "@/components/atoms/DynamicTable";
import SelectSearch from "@/components/atoms/Select";
import IcmFixTableForLedg from "./icmFixTableForLedg";
import LedgBalance from "./ledgBal";

const columns = [
  { Header: "Receipt No", accessor: "rcp_no" },
  {
    Header: "Receipt Date",
    accessor: (row) => {
      const date = new Date(row.Acnt_Date);
      return date.toISOString().split("T")[0];
    },
  },
  {
    Header: "Amount",
    accessor: "Post_Amt",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
  { Header: "Instrument No.", accessor: "Chq_No" },
  {
    Header: "Inst. Date",
    accessor: (row) => {
      if (row.Chq_Date) {
        const date = new Date(row.Chq_Date);
        return date.toISOString().split("T")[0];
      }
      return "";
    },
  },
  {
    Header: "Clearing Date",
    accessor: (row) => {
      if (row.Bank_Date) {
        const date = new Date(row.Bank_Date);
        return date.toISOString().split("T")[0];
      }
      return "";
    },
  },
];

const OtherDetails = ({ DropDownData, UTD }) => {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<number>(0);

  const handleChange1 = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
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
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [isLoading, setIsLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [tableDatan, setTableDatan] = useState([]);
  const [tableData1, setTableData1] = useState([]);
  const [tableData2, setTableData2] = useState([]);
  const [Branchs, setBranchs] = useState([]);
  const [showLedgBal, setShowLedgBal] = useState(""); // State to store ledger balance
  const [showLedgCode, setShowLedgCode] = useState(""); // State to store ledger balance
  const [showInput, setShowInput] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  function getCurrentDate(monthsBack = 0, daysBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    today.setDate(today.getDate() - daysBack);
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
  const OneDayBackDate = getCurrentDate(1, 0);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: OneDayBackDate,
    DATE_TO: currentDate,
    Status: "",
    branch: "",
    Image: "",
    DRIVE: "pending",
    ACCOUNTNO: "",
    BALANCE: 0,
    TimeStamp: "",
  });

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.BhatiaInv,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.ExchVeh,
        [name]: value,
      },
      BHATIAEW: {
        ...prevData.BHATIAEW,
        [name]: value,
      },
      BHATIAEW: {
        ...prevData.BHATIAEW,
        [name]: value,
      },
    }));
  };

  const router = useRouter();

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate?.split("T")[0];
    return datePart;
  };

  const constraints = {
    Prty_Name_1: { type: "Select" },
    Party_Trf_Amt_1: { type: "number" },
    Party_Rem_1: { type: "text" },
  };
  const columnsShow = ["Customer Ledger A/C", "Trf Amount", "Remark (If Any)"];
  const columns = ["Prty_Name_1", "Party_Trf_Amt_1", "Party_Rem_1"];

  const constraintsn = {
    Prty_Name_1: { type: "text" },
    Party_Trf_Amt_1: { type: "number" },
    Party_Rem_1: { type: "text" },
  };
  const columnsShown = ["Customer Ledger A/C", "Trf Amount", "Remark (If Any)"];
  const columnsn = ["Prty_Name_1", "Party_Trf_Amt_1", "Party_Rem_1"];

  const constraints1 = {
    Item_No: { type: "Select" },
    Item_Name: { type: "text" },
    Item_Rate: { type: "number" },
    Qty: { type: "number" },
    Amount: { type: "number" },
  };
  const columnsShow1 = [
    "Item Number",
    "Item Desc.",
    "Item Rate",
    "Qty",
    "Amount",
  ];
  const columns1 = ["Item_No", "Item_Name", "Item_Rate", "Qty", "Amount"];
  const a = {};
  a["Item_No"] = DropDownData?.NonMgaItemList;

  const constraints2 = {
    DSE1: { type: "Select" },
    Spot_Desig1: { type: "text" },
    Spot_Scheme1: { type: "Select" },
    Spot_Inc1: { type: "number" },
    IncDrCr1: { type: "Select" },
  };
  const columnsShow2 = [
    "Employee Name",
    "Designation",
    "Scheme",
    "Incentive",
    "Dr/Cr",
  ];
  const columns2 = [
    "DSE1",
    "Spot_Desig1",
    "Spot_Scheme1",
    "Spot_Inc1",
    "IncDrCr1",
  ];
  const b = {};

  b["DSE1"] = DropDownData?.EmpCodeData;

  b["Spot_Scheme1"] = [
    { value: "1", label: "New Vehicle" },
    { value: "2", label: "Exchange" },
    { value: "3", label: "MGA" },
    { value: "4", label: "Coating" },
    { value: "5", label: "Extended Warranty" },
  ];
  b["IncDrCr1"] = [
    { value: "1", label: "Dr" },
    { value: "2", label: "Cr" },
  ];

  const data = async () => {
    console.log(formData, "akaaka");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/FindMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result, "uaaahhu");
      setBranchs(result.data.data.branch[0]);
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  useEffect(() => {
    data();
  }, []);

  const formatTableData = (data) => {
    return data.map((row, index) => {
      let newRow = {};
      Object.keys(row).forEach((key) => {
        // Extract the base name (everything before the last underscore)
        const baseName = key.replace(/_\d+$/, ""); // Removes existing _X
        newRow[`${baseName}_${index + 1}`] = row[key]; // Append new index
      });
      return newRow;
    });
  };

  const formatTableData1 = (data) => {
    return data.map((row, index) => {
      let newRow = {};
      Object.keys(row).forEach((key) => {
        // Extract the base name by removing the trailing number
        const baseName = key.replace(/\d+$/, ""); // Removes existing number at the end
        newRow[`${baseName}${index + 1}`] = row[key]; // Append new index
      });
      return newRow;
    });
  };

  const formatAndSendTableData = async () => {
    const formattedData = formatTableData(tableData); // for ledgers
    console.log(formattedData, 'formattedData')
    console.log(formattedData, "Formatted Table Data");

    const allEmpty = formattedData.every(
      (obj) => Object.keys(obj).length === 0
    );

    if (!formattedData || formattedData.length === 0 || allEmpty) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Fill at least one row",
      });
      return; // Stop execution
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/UpdateLedgReceipt`,
        {
          tableData: formattedData, // Sending formatted data
          Cust_Id: formData?.IcmMst?.Cust_Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("APIaaaa:", response.data);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: `${response.data.message}`,
      });
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  const UpdateBranch = async () => {
    console.log(formData?.IcmMst?.Loc_Code, "formData?.Loc_Code");
    if (!formData?.IcmMst?.Loc_Code) {
      Swal.fire({
        icon: "info",
        title: "Error",
        text: "Please Select Delivery Branch.",
      });
      return;
    }

    if (!formData?.IcmMst?.Del_CustId) {
      Swal.fire({
        icon: "info",
        title: "Error",
        text: "Please Enter Delivery Customer Id",
      });
      return;
    }
    console.log(formData?.IcmMst?.Loc_Code, "formData?.Loc_Code");
    // Send formatted data to API
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/UpdateBranch`,
        {
          Loc_Code: formData?.IcmMst?.Loc_Code,
          Cust_Id: formData?.IcmMst?.Cust_Id,
          Del_CustId: formData?.IcmMst?.Del_CustId,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", response.data);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: `${response.data.Message}`,
      });
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  const ledgBalData = async () => {
    if (!formData?.IcmMst?.Cust_Id) {
      Swal.fire({
        icon: "info",
        title: "Error",
        text: "Please Enter Customer Id",
      });
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/ShowLedgBal`,
        {
          Cust_Id: formData?.IcmMst?.Cust_Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", response.data);
      setShowLedgBal(response.data.LedgBal);
      setShowInput(true); // Show input field after fetching data
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  const ShowLedgStatment = async () => {
    if (!formData?.IcmMst?.Cust_Id) {
      Swal.fire({
        icon: "info",
        title: "Error",
        text: "Please Enter Customer Id",
      });
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/ShowLedgCode`,
        {
          Cust_Id: formData?.IcmMst?.Cust_Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", response.data);
      setShowLedgCode(response.data.LedgBal);
    } catch (error) {
      console.error("Error sending data:", error);
    }
    setIsDialogOpen(true);
  };

  useEffect(() => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      NonMga: [...tableData1], // Ensures NonMga gets the latest tableData1 values
    }));
  }, [tableData1]);

  useEffect(() => {
    const formattedData1 = formatTableData1(tableData2); // for spot Incentive
    setFormData((prevFormData) => ({
      ...prevFormData,
      Spot_Inc: [...formattedData1], // Ensures NonMga gets the latest tableData1 values
    }));
  }, [tableData2]);

  const SetIcmData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/SetIcmData`,
        {
          UTD: UTD,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log(result.data, "API Response");

      if (result.data.success) {
        setFormData((prevData) => {
          const updatedData = {
            ...prevData,
            Spot_Inc: result.data.SpotInc
              ? { ...prevData.Spot_Inc, ...result.data.SpotInc }
              : { ...prevData.Spot_Inc },
          };

          const nmDtlArray = Array.isArray(result.data.NmDtl)
            ? result.data.NmDtl
            : [result.data.NmDtl]; // Ensure it's an array

          const formattedNmDtl = nmDtlArray.map((item) => ({
            Item_No: item?.Item_No || "",
            Item_Name: item?.Item_Name || "",
            Item_Rate: item?.Item_Rate || 0,
            Qty: item?.Qty || 0,
            Amount: item?.Amount || 0,
          }));

          setTableData1(formattedNmDtl);

          // Set `SpotInc` data correctly
          const updatedSpotIncData = result.data?.SpotInc
            ? Array.from({ length: 5 }, (_, index) => ({
              DSE1: result.data?.SpotInc?.[`DSE${index + 1}`] || "",
              Spot_Desig1: result.data?.SpotInc?.[`Spot_Desig${index + 1}`] || "",
              Spot_Scheme1: result.data?.SpotInc?.[`Spot_Scheme${index + 1}`] || "",
              Spot_Inc1: result.data?.SpotInc?.[`Spot_Inc${index + 1}`] || "",
              IncDrCr1: result.data?.SpotInc?.[`IncDrCr${index + 1}`] || "",
            }))
            : [];

          setTableData2(updatedSpotIncData);

          // Set `NmDtl` data correctly
          const updatedNmDtlData = Array.isArray(result.data?.NmDtl)
            ? result.data?.NmDtl.map((item) => ({
              Item_No: item?.Item_No || "",
              Item_Name: item?.Item_Name || "",
              Item_Rate: item?.Item_Rate || 0,
              Qty: item?.Qty || 0,
              Amount: item?.Amount || 0,
            }))
            : [];

          setTableData1(updatedNmDtlData);

          setTableData([
            {
              Prty_Name_1: updatedData.IcmMst?.Prty_Name_1 || "",
              Party_Trf_Amt_1: updatedData.IcmMst?.Party_Trf_Amt_1 || "",
              Party_Rem_1: updatedData.IcmMst?.Party_Rem_1 || "",
            },
            {
              Prty_Name_1: updatedData.IcmMst?.Prty_Name_2 || "",
              Party_Trf_Amt_1: updatedData.IcmMst?.Party_Trf_Amt_2 || "",
              Party_Rem_1: updatedData.IcmMst?.Party_Rem_2 || "",
            },
            {
              Prty_Name_1: updatedData.IcmMst?.Prty_Name_3 || "",
              Party_Trf_Amt_1: updatedData.IcmMst?.Party_Trf_Amt_3 || "",
              Party_Rem_1: updatedData.IcmMst?.Party_Rem_3 || "",
            },
          ]);

          return updatedData;
        });
      } else {
        console.log("No Data Found");
      }
    } catch (error) {
      console.error("Error fetching ICM data:", error);
    }
  };

  useEffect(() => {
    if (UTD) {
      SetIcmData();
      data()
    }
  }, [UTD]);


  useEffect(() => {
    const totalTransferAmount = tableData.reduce(
      (sum, item) => sum + (parseFloat(item.Party_Trf_Amt_1) || 0),
      0
    );

    setFormData((prevData) => ({
      ...prevData,
      IcmMst: {
        ...prevData.IcmMst,
        Bank_Rcpt: totalTransferAmount,
      },
    }));
  }, [tableData, setFormData]);

  return (
    <>
      <div className="grid grid-cols-12 gap-x-2 max-h-[500px] overflow-y-auto">
        <div className="lg:col-span-4 md:col-span-6 col-span-12 p-2">
          <div className="relative border border-dark dark:border-white rounded">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Invoice Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 p-3 pt-4">
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Einput
                  type="date"
                  title="Created Date"
                  name="INV_Date"
                  value={formData.IcmMst?.INV_Date}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  className="text-right"
                  title="ICM Seq No."
                  name="INV_No"
                  value={formData.IcmMst?.INV_No}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-12 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="ICM GatePass Seq. No."
                  name="GP_Seq"
                  value={formData.IcmMst?.GP_Seq}
                  handleInputChange={handleinput}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8 md:col-span-6 col-span-12 p-2">
          <div className="relative border border-dark dark:border-white rounded mt-1">
            <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Payout & Policy Details
            </div>
            <div className="grid grid-cols-12 gap-x-2 p-3">
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="Finance Payout"
                  name="Fin_Payout"
                  value={formData.IcmMst?.Fin_Payout}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="DSE Payout"
                  name="DSE_Payout"
                  value={formData.IcmMst?.DSE_Payout}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="EW Policy No."
                  name="EW_PolicyNo"
                  value={formData.IcmDtl?.EW_PolicyNo}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="MI Policy No."
                  name="MI_PolicyNo"
                  value={formData.IcmDtl?.MI_PolicyNo}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="CCP Policy No."
                  name="GST_PERCT"
                  value={formData.IcmDtl?.GST_PERCT}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  title="EW Contract No."
                  name="GST_PERCT"
                  value={formData.IcmDtl?.GST_PERCT}
                  handleInputChange={handleinput}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-12 md:col-span-12 col-span-12">
          <SmallTitle text={"Change Delivery Branch"} />
          <hr />
          <div className="grid grid-cols-12 gap-x-2  ">
            <div className="lg:col-span-5 md:col-span-6 col-span-12">
              <Einput
                type="number"
                title="Delivery Customer ID"
                name="Del_CustId"
                value={formData.IcmMst?.Del_CustId}
                handleInputChange={handleinput}
                className="h-9"
              />
            </div>
            {/* <div className="lg:col-span-1 md:col-span-6 col-span-12">
              <EButton
                className="lg:mt-6 md:mt-6 mt-2 ml-1 mr-1 hover:cursor-pointer h-9"
                variant={"save"}
              >
                +
              </EButton>
            </div> */}
            <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <SelectSearch
                options={Branchs}
                name="Loc_Code"
                title="Delivery Branch"
                selectedValue={formData?.IcmMst?.Loc_Code?.toString()}
                handleInputChange={handleinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <EButton
                className="lg:mt-6 md:mt-6 mt-2 ml-1 mr-1 hover:cursor-pointer h-9"
                variant={"save"}
                onClick={UpdateBranch}
              >
                Submit
              </EButton>
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              {!showInput ? (
                <EButton
                  className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 text-sm hover:cursor-pointer w-full"
                  variant={"save"}
                  onClick={ledgBalData}
                >
                  Ledger Balance
                </EButton>
              ) : (
                <Einput
                  type="number"
                  name="LedgerBalance"
                  value={showLedgBal}
                  handleInputChange={handleinput}
                  className="h-9 w-full"
                />
              )}
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              <EButton
                className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 text-sm hover:cursor-pointer w-full"
                variant={"save"}
                onClick={ShowLedgStatment}
              >
                Zoom Ledger Account
              </EButton>
            </div>
          </div>
        </div>

        <div className="lg:col-span-12 md:col-span-12 col-span-12 max-h-80 overflow-y-auto shadow-md border-[1px] px-2 mt-2">
          <SmallTitle text={"Receipt from Other Ledger"} />
          <hr />
          <div className="grid grid-cols-12 gap-x-2 mt-2 ">
            <div className="lg:col-span-10 md:col-span-6 col-span-12">
              <IcmFixTableForLedg
                columns={columns}
                columnsShow={columnsShow}
                tableData={tableData}
                setTableData={setTableData}
                constraints={constraints}
                rows={3}
                UTD={UTD}
              />
            </div>


            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              <EButton
                className=" hover:cursor-pointer w-full"
                variant={"save"}
                onClick={formatAndSendTableData}
              >
                SUBMIT
              </EButton>
              <XsTitle text={"Financial Posting in Unpost mode"} />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-2 mt-2 ">
            <div className="lg:col-span-10 md:col-span-6 col-span-12">
              <IcmFixTable
                columns={columnsn}
                columnsShow={columnsShown}
                tableData={tableDatan}
                setTableData={setTableDatan}
                constraints={constraintsn}
                rows={3}
                showSr={false}
              />
            </div>
            {/* <div className="lg:col-span-10 md:col-span-6 col-span-12">
              <table className="w-full border-collapse border border-gray-300 shadow-sm overflow-hidden">
                <tbody className="divide-y divide-gray-200">
                  {services.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 p-0">
                        <div className="w-full h-7 flex">
                          <input
                            type="text"
                            name={`customerLedger-${index}`}
                            value={row.input1}
                            onChange={(e) =>
                              handleChange(index, "input1", e.target.value)
                            }
                            className="w-full h-full px-2 text-sm bg-white border-none outline-none"
                            placeholder="Customer Ledger A/C"
                          />
                        </div>
                      </td>
                      <td className="border border-gray-300 p-0">
                        <div className="w-full h-7 flex">
                          <input
                            type="number"
                            name={`trfAmount-${index}`}
                            value={row.input1}
                            onChange={(e) =>
                              handleChange(index, "input1", e.target.value)
                            }
                            className="w-full h-full px-2 text-sm bg-white border-none outline-none"
                            placeholder="Trf Amount"
                          />
                        </div>
                      </td>
                      <td className="border border-gray-300 p-0">
                        <div className="w-full h-7 flex">
                          <input
                            type="text"
                            name={`remark-${index}`}
                            value={row.input2}
                            onChange={(e) =>
                              handleChange(index, "input2", e.target.value)
                            }
                            className="w-full h-full px-2 text-sm bg-white border-none outline-none"
                            placeholder="Remark (If Any)"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div> */}

            <div className="lg:col-span-2 md:col-span-6 col-span-12 w-full">
              <XsTitle text={"No Financial Posting will be Done"} />
            </div>
          </div>
        </div>
        <div className="col-span-12 mb-2 bg-white dark:bg-input mt-2 p-2">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between", // Ensures tabs stay left, button goes right
              width: "100%", // Ensures full width usage
            }}
            className="w-full"
          >
            {/* Tabs stay on the left */}
            <Tabs
              value={activeTab}
              onChange={handleChange1}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                minHeight: 36,
                flexGrow: 1, // Allows tabs to take available space
              }}
            >
              <Tab
                label={
                  <span
                    style={{
                      color:
                        activeTab === 0
                          ? theme === "dark"
                            ? "#0000FF"
                            : "#0000FF"
                          : theme === "dark"
                            ? "white"
                            : "black",
                    }}
                    className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                  >
                    Non-MGA Item List
                  </span>
                }
                sx={{
                  minHeight: 36,
                  padding: "6px 12px",
                }}
              />

              <Tab
                label={
                  <span
                    style={{
                      color:
                        activeTab === 1
                          ? theme === "dark"
                            ? "#0000FF"
                            : "#0000FF"
                          : theme === "dark"
                            ? "white"
                            : "black",
                    }}
                    className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                  >
                    Spot Incentive
                  </span>
                }
                sx={{ minHeight: 36, padding: "6px 12px" }}
              />
            </Tabs>
          </Box>
        </div>

        <div className="col-span-12 lg:h-[410px] h-full">
          <SwitchTransition>
            <CSSTransition key={activeTab} timeout={300} classNames="slide-up">
              <div>
                {activeTab === 0 && (
                  <>
                    <DynamicTable
                      columns={columns1}
                      columnsShow={columnsShow1}
                      tableData={tableData1}
                      setTableData={setTableData1}
                      constraints={constraints1}
                      DropDownOp={a}
                    />
                  </>
                )}
                {activeTab === 1 && (
                  <IcmFixTable
                    columns={columns2}
                    columnsShow={columnsShow2}
                    tableData={tableData2}
                    setTableData={setTableData2}
                    constraints={constraints2}
                    rows={5}
                    DropDownOp={b}
                  />
                )}
              </div>
            </CSSTransition>
          </SwitchTransition>
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-lg bg-off dark:bg-input">
            <DialogHeader>
              <DialogTitle>Ledger Accounts</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-1 gap-4">
                  <LedgBalance Dates={dates} LedgCode={showLedgCode} />
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};
export default OtherDetails;

{
  /* <div className="lg:col-span-1 md:col-span-6 col-span-12 w-full">
              <EButton
                className="flex flex-col justify-center items-center w-10 h-28 gap-0 text-xs"
                variant={"save"}
              >
                <span>S</span>
                <span>U</span>
                <span>B</span>
                <span>M</span>
                <span>I</span>
                <span>T</span>
              </EButton>
            </div> */
}
