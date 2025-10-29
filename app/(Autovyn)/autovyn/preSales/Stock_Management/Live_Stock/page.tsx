"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useEffect, useState } from "react";
import { MdAdd, MdRemove } from "react-icons/md";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from "react-icons/cg";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Checkbox } from "antd";
import AinputDate from "@/components/atoms/dateInput";
import { useQRCode } from "next-qrcode";
import { useToast } from "@/components/ui/use-toast";
import FselectMulti from "@/components/atoms/Fselectmulti";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Ainput from "@/components/atoms/Input";
import { FaClipboardCheck } from "react-icons/fa";

const PrintQrPage = ({ qrCodeData }) => {
  const { Image } = useQRCode();
  return (
    <div id="print-section" className="hidden">
      <div className="grid grid-cols-12 gap-2 max-w-[794px]  text-xs">
        {qrCodeData?.map((item, index) => (
          <div
            key={index}
            className="col-span-6 flex flex-col items-center justify-between border border-separate p-2"
          >
            <div className="text-center">
              <h3 className="font-semibold mb-2 text-xs whitespace-nowrap text-ellipsis text-start broder border-b">
                Car Details
              </h3>
              {[
                { label: "VIN", value: item.All.VIN },
                { label: "Model Name", value: item.All.Modl_Name },
                { label: "Model Code", value: item.All.Modl_Code },
                { label: "Model Color", value: item.All.Modl_Clr },
              ].map((detail, idx) => (
                <div
                  key={idx}
                  className="flex justify-start mb-1 text-xs text-start"
                >
                  <span className="font-semibold w-1/4 whitespace-nowrap text-ellipsis">
                    {detail.label}
                  </span>
                  <span className="w-3/4 whitespace-nowrap text-ellipsis">
                    : {detail.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2">
              {item.All.qrCodeLink && (
                <Image
                  text={item.All.qrCodeLink}
                  options={{
                    type: "image/jpeg",
                    quality: 1,
                    errorCorrectionLevel: "M",
                    margin: 1,
                    scale: 3, // Reduce scale for a smaller QR code
                    width: 300, // Adjust width
                    color: {
                      dark: "#000",
                      light: "#FFFFFF",
                    },
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
function ModelForm() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [state, setState] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [formData, setFormData] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Physical, setPhysical] = useState([]);
  const [signlebranch, setsignlebranch] = useState([]);
  const [result, setresult] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const intialpopup = {
    Id: user?.id,
    LOC_CODE: null,
    DMS_CODE: user?.emp_dms_code,
    EMP_CODE: user?.EMPCODE,
  };
  const intialpopup1 = {
    LOC_CODE: null,
    Int_Location: null,
    Engine: null,
    Chassis: null,
  };
  const [popupdata, setPopupdata] = useState(intialpopup);
  const [popupdata1, setPopupdata1] = useState(intialpopup1);
  const columns = [
    { Header: "Outlet", accessor: "Outlet" },
    { Header: "Model_Variant", accessor: "Model_Variant" },
    { Header: "Basic_Model", accessor: "Basic_Model" },
    { Header: "Model_Code", accessor: "Model_Code" },
    { Header: "Chassis", accessor: "Chassis" },
    { Header: "Engine", accessor: "Engine" },
    {
      Header: "Invoice Amount",
      accessor: "Purc_Amt",
      Cell: ({ value }) => value || "",
    },
    { Header: "MGA", accessor: "MGA", Cell: ({ value }) => value || "" },
    { Header: "Qty hold", accessor: "Qty", Cell: ({ value }) => value || "" },
    { Header: "Color", accessor: "Color", Cell: ({ value }) => value || "" },
    {
      Header: "Color_Code",
      accessor: "Color_Code",
      Cell: ({ value }) => value || "",
    },
    {
      Header: "Current Location",
      accessor: "St",
      Cell: ({ value }) => value || "",
    },
    {
      Header: "Desp. Date",
      accessor: "Desp_Date",
      Cell: ({ value }) => formatDate(value) || "",
    },
    {
      Header: "Vintage Days",
      accessor: "Vintage_Days",
      Cell: ({ value }) => value || "",
    },
    { Header: "Type", accessor: "type", Cell: ({ value }) => value || "" },
    { Header: "Status", accessor: "Status", Cell: ({ value }) => value || "" },
    {
      Header: "Customer Name",
      accessor: "Customer_Name",
      Cell: ({ value }) => value || "",
    },
    { Header: "RM", accessor: "RM", Cell: ({ value }) => value || "" },
    { Header: "SRM", accessor: "SRM", Cell: ({ value }) => value || "" },
    {
      Header: "Allotment Date",
      accessor: "Allotment_Date",
      Cell: ({ value }) => formatDate(value) || "",
    },
    {
      Header: "Allotment Vintage",
      accessor: "Allotment_Vintage",
      Cell: ({ value }) => value || "",
    },
    {
      Header: "SMS Inv No.",
      accessor: "SMS_Inv_No",
      Cell: ({ value }) => value || "",
    },
    {
      Header: "SMS Inv Date",
      accessor: "SMS_Inv_Date",
      Cell: ({ value }) => formatDate(value) || "",
    },
    {
      Header: "DMS Inv No.",
      accessor: "DMS_Inv_No",
      Cell: ({ value }) => value || "",
    },
    {
      Header: "DMS Inv Date",
      accessor: "DMS_Inv_Date",
      Cell: ({ value }) => formatDate(value) || "",
    },
    {
      Header: "FINANCIER",
      accessor: "Financier",
      Cell: ({ value }) => value || "",
    },
  ];

  const { handleExcelDownload, isLoading } = useExcelDownload();

  const onclickExceldownload = () => {
    handleExcelDownload(columns, result);
  };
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
  const [other, setOther] = useState({
    Model_Group: null,
    Valid_From: null,
    Valid_Upto: null,
    Created_by: user?.name,
    firstDayOfCurrentMonth: firstDayOfCurrentMonth,
    LastDayOfCurrentMonth: getCurrentDate(),
    DRIVE: "ERP",
    Br_Segment: null,
    State: null,
  });

  useEffect(() => {
    findMaster();
  }, []);
  const findMaster = async () => {
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/modelGroups`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data.Physical, "physical");
      setBr_Segment(response.data.Br_Segment);
      setState(response.data.Model);
      setPhysical(response.data.Physical);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  const data = async () => {
    setIsClicked(true);
    setFormData([]);
    const Br_Segment = other?.Br_Segment.map((item) => item.value);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/liveStock`,
        {
          State: other.State,
          Valid_From: other.Valid_From,
          Valid_Upto: other.Valid_Upto,
          username: user?.name,
          branch: user?.branch,
          model_group: other.State,
          firstDayOfCurrentMonth: other.firstDayOfCurrentMonth,
          LastDayOfCurrentMonth: other.LastDayOfCurrentMonth,
          Status: other.DRIVE,
          Br_Segment: Br_Segment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setFormData(result.data.transformedData);

      console.log(result.data.result, "shivam");
      setresult(result.data.result);
      setOther((prevState) => ({
        ...prevState, // Keep the previous data
        total: result.data.total,
        transit: result.data.transit,
        erp: result.data.erp,
        sold: result.data.sold,
      }));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  //     useEffect(() => {
  //         if (other.State && other.State != '') {
  //             data()
  //         }
  //     }, [other.State])

  //     useEffect(() => {
  //         data();
  // }, []);

  // useEffect(() => {
  //   if (other.DRIVE && other.Br_Segment?.length) {
  //     data();
  //   }
  // }, [other.DRIVE, other.Br_Segment]);

  //     useEffect(() => {
  //         if (other.DRIVE && other.DRIVE != '') {
  //             data()
  //         }
  //     }, [other.DRIVE])

  useEffect(() => {
    if (other.State && other.State !== "") {
      data();
    } else if (other.DRIVE && other.DRIVE !== "") {
      data();
    } else if (other.Br_Segment && other.Br_Segment.length > 0) {
      data();
    } else if (other.DRIVE && other.Br_Segment?.length) {
      data();
    }
  }, [other.State, other.DRIVE, other.Br_Segment]);

  const [expandedGroups, setExpandedGroups] = useState([]);
  const toggleExpand = (group) => {
    if (expandedGroups.includes(group)) {
      setExpandedGroups(expandedGroups.filter((item) => item !== group));
    } else {
      setExpandedGroups([...expandedGroups, group]);
    }
  };
  const expandAll = () => {
    const allGroups = formData.map((group) => group.Model_Group);
    setExpandedGroups(allGroups);
  };

  const collapseAll = () => {
    setExpandedGroups([]);
  };
  const handleInputChange1 = (name, value) => {
    setOther((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleInputChange2 = (name, value) => {
    setPopupdata1((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const RemoveFilter = () => {
    setOther((prevState) => ({
      ...prevState, // Keep the previous data
      State: null,
      Valid_From: "",
      Valid_Upto: null,
      Created_by: user?.name, // Update specific fields
    }));
  };
  function formatDate(dateString) {
    if (!dateString) {
      return ""; // or return 'Invalid date' if you prefer a message
    }
    const date = new Date(dateString); // Convert string to Date object
    const day = String(date.getDate()).padStart(2, "0"); // Day with leading zero
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Month with leading zero
    const year = date.getFullYear(); // Year in 4 digits
    return `${day}/${month}/${year}`; // Format as dd/mm/yyyy
  }
  const toggleRowSelection = (rowId, rowData) => {
    if (selectedRows.some((row) => row.id === rowId)) {
      setSelectedRows(selectedRows.filter((row) => row.id !== rowId));
    } else {
      const data = {
        VIN: rowData.Chasmstvin, // Accessing Qr from rowData
        Chassis: rowData.Chassis, // Accessing Chassis from rowData
        Engine: rowData.Engine, // Accessing Engine from rowData
        Modl_Clr: rowData.Color, // Accessing Color from rowData
        Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
        Modl_Code: rowData.Model_Code, // Accessing Model_Code from rowData
        Location: rowData.St, // Accessing St from rowData,
        qr_id: rowData.UTDAudit,
      };
      const encrypteddata = btoa(JSON.stringify(data));
      const dynamicLink = `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GetVechileData/${encrypteddata}?compcode=${user?.Comp_Code}`;
      const All = {
        qrCodeLink: dynamicLink,
        VIN: rowData.Chasmstvin, // Accessing Qr from rowData
        Chassis: rowData.Chassis, // Accessing Chassis from rowData
        Engine: rowData.Engine, // Accessing Engine from rowData
        Modl_Clr: rowData.Color, // Accessing Color from rowData
        Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
        Int_Location: rowData.Int_Location,
        Modl_Code: rowData.Model_Code,
      };
      setSelectedRows([...selectedRows, { id: rowId, All }]);
    }
  };
  const printqr = () => {
    if (selectedRows.length > 4) {
      Swal.fire({
        icon: "warning",
        title: `4 Qr`,
        text: "Cannot Generate More then 4 Qr ",
      });
      return;
    }

    console.log("Selected Rows:", selectedRows);

    // Check if any selected row has missing or invalid Int_Location
    const missingLocationRows = selectedRows.filter((row) => {
      const loc = row.All?.Int_Location;
      return !loc || loc.toString().trim() === "";
    });

    if (missingLocationRows.length > 0) {
      const chassisList = missingLocationRows
        .map((r) => r.All?.Chassis || "Unknown")
        .join(", ");
      toast({
        title: "Missing Physical Location",
        description: `Cannot print QR for chassis with missing physical location: ${chassisList}`,
        variant: "destructive",
      });
      return;
    }
    const printSection = document.getElementById("print-section");
    // Save the current body content
    const originalContent = document.body.innerHTML;
    // Replace the body content with the print section
    document.body.innerHTML = printSection.innerHTML;
    // Trigger print
    window.print();
    // Restore the original content
    document.body.innerHTML = originalContent;
    // Reapply scripts or event listeners if needed
    window.location.reload(); // Optional: Reload the page to restore interactivity
  };
  const generateCode = async (rowData, index, idx) => {
    const data = {
      VIN: rowData.Chasmstvin, // Accessing Qr from rowData
      Chassis: rowData.Chassis, // Accessing Chassis from rowData
      Engine: rowData.Engine, // Accessing Engine from rowData
      Modl_Clr: rowData.Color, // Accessing Color from rowData
      Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
      Modl_Code: rowData.Model_Code, // Accessing Model_Code from rowData
      Loc_Code: rowData.Loc_Code, // Accessing St from rowData,
      qr_id: rowData.UTDAudit,
    };
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GenerateQr`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevFormData) => {
        const updatedFormData = [...prevFormData];
        updatedFormData[index].models[idx] = {
          ...updatedFormData[index].models[idx],
          Qr: 1, // Update Qr value
        };
        return updatedFormData;
      });
    } catch (error) {
      // showSideAlert(
      //     error?.response?.data?.Message || "Error! Invalid Format",
      //     "error"
      // );
      // setIsLoading((prev) => ({
      //     ...prev,
      //     ShowQr: false
      // }));
    }
  };
  const HandleIntChange = async (rowData, index, idx) => {
    setPopupdata1({
      LOC_CODE: rowData.Loc_Code,
      Int_Location: rowData.Int_Location,
      Engine: rowData.Engine,
      Chassis: rowData.Chassis,
    });
    setIsDialogOpen1(true);
    console.log(Physical, "testing");
    const result = Physical.filter((item) => item.Misc_hod == rowData.Loc_Code);
    console.log(result, "Result");
    setsignlebranch(result);

    setIsDialogOpen1(true);
  };
  const printRowData = async (rowData) => {
    if (!user?.role1.includes("8.1.1")) {
      toast({
        title: `Permission Denied`,
        variant: "destructive",
      });
      return;
    }
    setPopupdata(intialpopup);
    setPopupdata((prev) => ({
      ...prev,
      CHAS_ID: rowData.Chas_Id,
      LOC_CODE: rowData.Loc_Code,
    }));
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChasisViewStock`,
        {
          Chas_Id: rowData.Chas_Id,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data);
      if (response.data) {
        setPopupdata((prev) => ({
          ...prev,
          ...response.data,
        }));
      }
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
    }
    // setPopupdata(rowData)
    setIsDialogOpen(true);
  };
  const handleupdateChange = (name: any, value: any) => {
    setPopupdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/AllotChassis1`,
        {
          formData: popupdata,
          Primary_Branch: user?.Primary_Branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      toast({
        title: `${result.data.Message}`,
        variant: "default",
      });
      setIsDialogOpen(false);
    } catch (err) {
      toast({
        title: err.response.data.message,
        variant: "destructive",
      });
      setIsClicked(false);
    }
  };
  const handleDeAllocation = async () => {
    setIsClicked(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/DeAllotChassis`,
        {
          DeAlot_Res: popupdata.DeAlot_Res,
          UTD: popupdata.UTD,
          DMS_CODE: user?.emp_dms_code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      toast({
        title: "De-Alloted Successfully",
        variant: "default",
      });

      setIsDialogOpen(false);
    } catch (err) {
      setIsClicked(false);
      toast({
        title: err.response.data.message,
        variant: "destructive",
      });
    }
  };
  const handlePhysicalLocationChnage = async () => {
    setIsClicked(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/PhysicalLocationChnage`,
        popupdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      toast({
        title: "Physical Location Changed",
        variant: "default",
      });

      setIsDialogOpen1(false);

      // ✅ Now fetch latest data again to show updated row
      data(); // Make sure `data()` is defined in scope

      // ✅ Optional: Scroll to updated chassis/engine row
      setTimeout(() => {
        const row = document.getElementById(`row-${popupdata1.Chassis}`);
        if (row) {
          row.scrollIntoView({ behavior: "smooth", block: "center" });
          row.classList.add("bg-green-100"); // highlight updated row
          setTimeout(() => {
            row.classList.remove("bg-green-100");
          }, 3000);
        }
      }, 500);
    } catch (err) {
      toast({
        title: err?.response?.data?.message,
        variant: "destructive",
      });
    } finally {
      setIsClicked(false);
    }
  };

  const [chassisSearch, setChassisSearch] = useState("");

  useEffect(() => {
    if (chassisSearch.trim() === "") return;

    const matchingGroups = formData
      .filter((group) =>
        group.models.some((model) =>
          model.Chassis?.toLowerCase().includes(chassisSearch.toLowerCase())
        )
      )
      .map((group) => group.Model_Group);

    setExpandedGroups(matchingGroups);
  }, [chassisSearch]);

  return (
    <div className="grid grid-cols-12 gap-4 w-full">
      <div className="col-span-12 w-full bg-off dark:bg-primary dark:bg-opacity-10 shadow-lg">
        <div className="rounded-t bg-white dark:bg-dark px-2 py-1">
          <div className=" px-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaClipboardCheck size={30} className="mt-2" title="Presale" />
              <MediumTitle text="Live Stock" />
            </div>
            <Button
              className="mr-1 "
              variant={"print"}
              onClick={() => {
                history.back();
              }}
            >
              Back
            </Button>
          </div>
        </div>
        <div className="mb-4 grid grid-cols-12 gap-4 w-full px-4 ">
          <div className="col-span-12 lg:col-span-3 flex gap-x-4">
            <Ainput
              title="Stock As Of"
              type="date"
              name="LastDayOfCurrentMonth"
              value={other.LastDayOfCurrentMonth}
              handleInputChange={handleInputChange1}
              disabled
            />
            <SelectSearch
              title={"Model Group"}
              name={"State"}
              selectedValue={other.State}
              options={state}
              handleInputChange={handleInputChange1}
            />
          </div>
          <div className="col-span-12 lg:col-span-3 flex gap-x-4  mt-2">
            <FselectMulti
              initialValue={other.Br_Segment?.toString()}
              name={"Br_Segment"}
              option={Br_Segment}
              handleInputChange={handleInputChange1}
              title="Channel"
              errorMsg={!Br_Segment.length ? "No options Found" : ""}
              isMulti={true}
              setFirst={true}
            />
          </div>
          <div className="col-span-12  xl:col-span-1 md:col-span-6 md:gap-2 ">
            <Button variant={"outline"} className="mt-7" onClick={data}>
              Show
            </Button>
          </div>
        </div>
        <div className="col-span-12  sm:col-span-12 flex justify-start items-center">
          <div className="w-full flex flex-wrap justify-start items-start  gap-2 dark:bg-dark p-4 rounded text-sm">
            <label
              htmlFor="DRIVE"
              onClick={() => handleInputChange1("DRIVE", "ALL")}
              className={`hover:shadow-md w-40  cursor-pointer text-center flex justify-between px-4 mr-3 bg-[#dbeafe]  ${
                other.DRIVE === "ALL"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              }  rounded shadow-sm shadow-dark font-medium py-1`}
            >
              <Checkbox
                checked={other.DRIVE === "ALL"}
                className="mr-2"
                name="DRIVE"
              />
              All Stock ({other.total})
            </label>
            <label
              htmlFor="DRIVE2"
              onClick={() => handleInputChange1("DRIVE", "ERP")}
              className={`hover:shadow-md w-40 cursor-pointer text-center flex justify-between px-4 mr-3 bg-[#dbeafe]  ${
                other.DRIVE === "ERP"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              }  rounded shadow-sm shadow-dark font-medium py-1`}
            >
              <Checkbox
                checked={other.DRIVE === "ERP"}
                className="mr-2"
                name="DRIVE2"
              />
              Erp Stock ({other.erp})
            </label>
            <label
              htmlFor="DRIVE1"
              onClick={() => handleInputChange1("DRIVE", "TRANSIT")}
              className={`hover:shadow-md w-48 cursor-pointer text-center flex justify-between px-4  bg-[#dbeafe]  ${
                other.DRIVE === "TRANSIT"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278]  dark:text-white dark:bg-[#5493e7a0]"
              }  rounded shadow-sm shadow-dark font-medium py-1`}
            >
              <Checkbox
                checked={other.DRIVE === "TRANSIT"}
                className="mr-2"
                name="DRIVE1"
              />
              Transit Stock ({other.transit})
            </label>
            <label
              htmlFor="DRIVE1"
              onClick={() => handleInputChange1("DRIVE", "SOLD")}
              className={`hover:shadow-md w-48 cursor-pointer text-center flex justify-between px-4  bg-[#dbeafe]  ${
                other.DRIVE === "SOLD"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278]  dark:text-white dark:bg-[#5493e7a0]"
              }  rounded shadow-sm shadow-dark font-medium py-1`}
            >
              <Checkbox
                checked={other.DRIVE === "SOLD"}
                className="mr-2"
                name="DRIVE1"
              />
              Bnd ({other.sold})
            </label>
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 gap-2 flex">
            <input
              type="text"
              placeholder="Search Chassis..."
              value={chassisSearch}
              onChange={(e) => setChassisSearch(e.target.value)}
              className="mt-2 mx-4 px-3 py-1 rounded border border-gray-300 text-sm w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <Button
              variant={"print"}
              className="mt-2 mx-4"
              onClick={printqr}
              size={"sm"}
            >
              Print Qr
            </Button>
            <Button
              variant={"save"}
              className="mt-2 mx-4"
              onClick={expandAll}
              size={"sm"}
            >
              Expand All
            </Button>
            <Button
              variant={"update"}
              className="mt-2 mx-4"
              onClick={collapseAll}
              size={"sm"}
            >
              Collapse All
            </Button>
            <Button
              variant={"print"}
              className="mt-2 mx-4"
              onClick={RemoveFilter}
              size={"sm"}
            >
              Remove Filter
            </Button>
            <Button
              className=" "
              onClick={onclickExceldownload}
              variant={"print"}
              size={"sm"}
              disabled={isLoading}
              className="mt-2 mx-4"
            >
              {isLoading ? (
                <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
              ) : (
                "Export to Excel"
              )}
            </Button>
          </div>
        </div>
        <div className="h-[550px] overflow-scroll">
          {formData.map((group, index) => (
            <div key={index} className="mb-4 px-4">
              <div
                onClick={() => toggleExpand(group.Model_Group)}
                className={`cursor-pointer bg-white dark:bg-input p-2 flex justify-between items-center ${
                  expandedGroups.includes(group.Model_Group)
                    ? "rounded-t border-t border-l border-r"
                    : "rounded border"
                }`}
              >
                <h2 className="font-semibold flex">
                  <span>
                    {group.Model_Group_Name} - ({group.models.length})
                  </span>
                </h2>
                {expandedGroups.includes(group.Model_Group) ? (
                  <MdRemove className="w-5 h-5 text-gray-600 mt-0.5" />
                ) : (
                  <MdAdd className="w-5 h-5 text-gray-600 mt-0.5" />
                )}
              </div>
              {expandedGroups.includes(group.Model_Group) && (
                <div className="p-0.5 bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-300 rounded-b">
                  <table className="w-full text-sm border-collapse rounded">
                    <thead>
                      <tr className="bg-white dark:bg-input text-ellipsis whitespace-nowrap">
                        <th className="border px-2 py-1 text-left font-semibold">
                          Check
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Outlet
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Sr No
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Model_Variant
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Basic_Model
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Model_Code
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Chassis
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Engine
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Color
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Color Code
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Current Location
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Physical Location
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Desp. Date
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Vintage Days
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Type
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Status
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Customer Name
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          RM
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          SRM
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Booking ID
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Allotment Date
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Allotment Vintage
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          SMS Inv No.
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          SMS Inv Date
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          DMS Inv No.
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          DMS Inv Date
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          FINANCIER
                        </th>
                        <th className="border px-2 py-1 text-left font-semibold">
                          Qr Generated
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.models
                        .filter((model) =>
                          model.Chassis?.toLowerCase().includes(
                            chassisSearch.toLowerCase()
                          )
                        )
                        .map((model, idx) => (
                          <tr
                            key={idx}
                            className={`border-b text-ellipsis whitespace-nowrap hover:bg-body-color cursor-pointer ${
                              model.entrystatus == 1
                                ? "bg-primary bg-opacity-20"
                                : model.entrystatus == 2
                                ? "bg-green bg-opacity-20"
                                : "bg-white dark:bg-dark"
                            }`}
                            onDoubleClick={() => printRowData(model)}
                          >
                            <td className="border px-2 py-1 items-center justify-center">
                              {model.Qr ? (
                                <Checkbox
                                  className="text-center px-2"
                                  checked={selectedRows.some(
                                    (row) => row.id == model.Chassis
                                  )}
                                  onChange={() =>
                                    toggleRowSelection(model.Chassis, model)
                                  }
                                ></Checkbox>
                              ) : (
                                <Button
                                  variant={"print"}
                                  className=""
                                  onClick={() =>
                                    generateCode(model, index, idx)
                                  }
                                  size={"sm"}
                                >
                                  Qr
                                </Button>
                              )}
                            </td>
                            <td className="border px-2 py-1">{model.Outlet}</td>
                            <td className="border px-2 py-1">{idx + 1}</td>
                            <td className="border px-2 py-1">
                              {model.Model_Variant}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Basic_Model}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Model_Code}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Chassis}
                            </td>
                            <td className="border px-2 py-1">{model.Engine}</td>
                            <td className="border px-2 py-1">
                              {model.Color || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Color_Code || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.St || ""}
                            </td>
                            <td className="border px-2 py-1 items-center justify-center text-center">
                              {!model.Int_LocationName ? (
                                <Button
                                  variant={"outline"}
                                  disabled={!user?.role1.includes("8.1.1")}
                                  className=""
                                  size={"sm"}
                                  onClick={() =>
                                    HandleIntChange(model, index, idx)
                                  }
                                >
                                  Add
                                </Button>
                              ) : (
                                <span className="text-sm px-2">
                                  {model.Int_LocationName}
                                </span>
                              )}
                            </td>
                            <td className="border px-2 py-1">
                              {formatDate(model.Desp_Date) || ""}
                            </td>
                            <td className="border px-2 py-1 text-right">
                              {model.Vintage_Days || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.type || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Status == "BT"
                                ? `${model.Status} (${model.Request_Branch})`
                                : model.Status}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Customer_Name || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.RM || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.SRM || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Booking_ID || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {formatDate(model.Allotment_Date) || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Allotment_Vintage || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.SMS_Inv_No || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {formatDate(model.SMS_Inv_Date) || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.DMS_Inv_No || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {formatDate(model.DMS_Inv_Date) || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Financier || ""}
                            </td>
                            <td className="border px-2 py-1">
                              {model.Qr ? "Yes" : "No"}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-8/12  items-start ">
          <DialogHeader>
            <DialogTitle>Allotment</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription className="p-2">
              <div className="grid grid-cols-12 w-full  gap-2 lg:gap-2">
                <div className="col-span-12 lg:col-span-4">
                  <Ainput
                    value={popupdata.Customer_Name}
                    handleInputChange={handleupdateChange}
                    title="Customer Name"
                    name={"Customer_Name"}
                    type="text"
                    redlabel="*"
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Ainput
                    value={popupdata.Booking_ID}
                    handleInputChange={handleupdateChange}
                    title="Booking Id"
                    name={"Booking_ID"}
                    type="text"
                    redlabel="*"
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Ainput
                    title="Booking Date"
                    type="date"
                    name="Booking_Date"
                    value={popupdata.Booking_Date}
                    handleInputChange={handleupdateChange}
                  />
                </div>
                <div className="col-span-12 lg:col-span-8">
                  <Ainput
                    value={popupdata.Alottment_Rem}
                    handleInputChange={handleupdateChange}
                    title="Alottment Remark"
                    name={"Alottment_Rem"}
                    type="text"
                    redlabel="*"
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Button
                    variant={"save"}
                    onClick={handleSubmit}
                    className="mt-6 w-full"
                    disabled={popupdata.UTD}
                  >
                    Allocate Chassis
                  </Button>
                </div>
                <div className="col-span-12 lg:col-span-8">
                  <Ainput
                    value={popupdata.DeAlot_Res}
                    name="DeAlot_Res"
                    type="text"
                    handleInputChange={handleupdateChange}
                    title="Remark for De-Allotment"
                  />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <Button
                    variant={"print"}
                    onClick={handleDeAllocation}
                    className="mt-6 w-full"
                    disabled={!popupdata.UTD}
                  >
                    De-Allocate Chassis
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent className="w-4/12  items-start ">
          <DialogHeader>
            <DialogTitle>Change Physical Location</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription className="p-2">
              <div className="grid grid-cols-12 w-full  gap-2 lg:gap-2">
                <div className="col-span-12">
                  <SelectSearch
                    title={"Physical Location"}
                    name={"Int_Location"}
                    selectedValue={popupdata1.Int_Location}
                    options={signlebranch}
                    handleInputChange={handleInputChange2}
                  />
                </div>
                <div className="col-span-12">
                  <Button
                    variant={"print"}
                    onClick={handlePhysicalLocationChnage}
                    className="mt-6 w-full"
                  >
                    Change
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <PrintQrPage qrCodeData={selectedRows} />
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
}

export default ModelForm;
