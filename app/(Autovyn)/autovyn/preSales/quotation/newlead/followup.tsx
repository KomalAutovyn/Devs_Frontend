"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import InventorySelect from "@/components/atoms/inventoryselect";
import { useEffect, useState } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import axios from "axios";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import DataTable from "@/components/Templates/reactTable";
import { FaMusic } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { useToast } from "@/components/ui/use-toast";
import { MdAddIcCall, MdCallEnd } from "react-icons/md";
import { BiSolidPhoneCall } from "react-icons/bi";


interface RowData1 {
  SNo: string;
  Export_Type: string;
  Cont_Mod: string;
  Meet_Date: string;
  Cust_Rep: string;
  Plan_date: string;
  Dse_Reg_Label: string;
  Cont_Mod_Label: string;
}

export default function FollowUp({ dse, updateen }) {
  const user = useCurrentUser();
  const { toast } = useToast();
  const { formData1, setFormData1 } = useFormData1();
  const { formData, setFormData } = useFormData();
  const [error, setError] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month: number | string = today.getMonth() + 1;
    let day: number | string = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  useEffect(() => {
    setCurrentRow((prevRow) => ({
      ...prevRow,
      Meet_Date: getCurrentDate(),
    }));
  }, []);
  const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [activity, setActivity] = useState([]);
  const [tabledata1, setTabledata1] = useState([]);
  const [currentRow, setCurrentRow] = useState({
    SNo: formData1?.rowdata?.length + 1,
    Dse_Reg: "",
    Cont_Mod: "",
    Meet_Date: currentDate,
    Cust_Rep: "",
    Plan_date: "",
    Dse_Reg_Label: "",
    Cont_Mod_Label: "",
    Export_Type: "1",
    ServerId: "1",
    Loc_Code: user?.branch,
  });
  useEffect(() => {
    console.log(formData1?.rowdata, "formData1?.rowdata?");
    const newSNo = (formData1?.rowdata?.length || 0) + 1;
    setCurrentRow((prevRow) => ({
      ...prevRow,
      SNo: newSNo,
    }));
  }, [formData1?.tran_id]);

  const handleChange = (name: keyof RowData1, value: string) => {
    setCurrentRow((prevRow) => {
      const updatedRow = {
        ...prevRow,
        [name]: value,
      };

      if (name === "Dse_Reg" && dse) {
        const selectedDse = dse.find((obj) => obj.value === value);
        updatedRow.Dse_Reg_Label = selectedDse?.label || "";
      }

      if (name === "Cont_Mod" && activity) {
        const selectedActivity = activity.find((obj) => obj.value === value);
        updatedRow.Cont_Mod_Label = selectedActivity?.label || "";
      }

      return updatedRow;
    });
  };

  const validateDates = (meetDate: string, planDate: string): boolean => {
    if (!meetDate || !planDate) return true;

    const meetDateObj = new Date(meetDate);
    const planDateObj = new Date(planDate);

    return planDateObj >= meetDateObj;
  };

  // const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
  //   if (e.key === "Tab") {
  //     e.preventDefault();
  //     if (
  //       !currentRow.Cont_Mod ||
  //       !currentRow.Meet_Date ||
  //       !currentRow.Cust_Rep?.trim() ||
  //       !currentRow.Plan_date
  //     ) {
  //       showSideAlert("Please fill all the fields", "warning");
  //       return;
  //     }
  //     // Validate dates before proceeding
  //     if (!validateDates(currentRow.Meet_Date, currentRow.Plan_date)) {
  //       showSideAlert(
  //         "Next Plan Date cannot be earlier than Meeting Date",
  //         "warning"
  //       );
  //       showSideAlert(
  //         "Next Plan Date cannot be earlier than Meeting Date",
  //         "warning"
  //       );
  //       return;
  //     }

  //     setError(""); // Clear any previous errors

  //     const newRow = { ...currentRow };
  //     setFormData1((prevData) => {
  //       const existingIndex = prevData.rowdata.findIndex(
  //         (row) => row.SNo === newRow.SNo
  //       );
  //       let updatedRowData;
  //       if (existingIndex !== -1) {
  //         updatedRowData = [...prevData.rowdata];
  //         updatedRowData[existingIndex] = newRow;
  //       } else {
  //         updatedRowData = [...prevData.rowdata, newRow];
  //       }
  //       const newSNo = updatedRowData.length + 1;
  //       const updatedData = {
  //         ...prevData,
  //         rowdata: updatedRowData,
  //       };
  //       setCurrentRow({
  //         SNo: newSNo,
  //         Cont_Mod: "",
  //         Dse_Reg: "",
  //         Meet_Date: getCurrentDate(),
  //         Cust_Rep: "",
  //         Plan_date: "",
  //         Export_Type: "1",
  //         ServerId: "1",
  //         Loc_Code: user?.branch,
  //         Dse_Reg_Label: "",
  //         Cont_Mod_Label: "",
  //       });

  //       return updatedData;
  //     });
  //   }
  // };

  const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      handleAddRow();
    }
  };
  const handleAddRow = () => {
    if (
      !currentRow.Cont_Mod ||
      !currentRow.Meet_Date ||
      !currentRow.Cust_Rep?.trim() ||
      !currentRow.Plan_date
    ) {
      showSideAlert("Please fill all the fields", "warning");
      return;
    }

    // Validate dates before proceeding
    if (!validateDates(currentRow.Meet_Date, currentRow.Plan_date)) {
      showSideAlert(
        "Next Plan Date cannot be earlier than Meeting Date",
        "warning"
      );
      return;
    }

    setError(""); // Clear any previous errors

    const newRow = { ...currentRow };
    setFormData1((prevData) => {
      const existingIndex = prevData.rowdata.findIndex(
        (row) => row.SNo === newRow.SNo
      );
      let updatedRowData;
      if (existingIndex !== -1) {
        updatedRowData = [...prevData.rowdata];
        updatedRowData[existingIndex] = newRow;
      } else {
        updatedRowData = [...prevData.rowdata, newRow];
      }
      const newSNo = updatedRowData.length + 1;
      const updatedData = {
        ...prevData,
        rowdata: updatedRowData,
      };
      setCurrentRow({
        SNo: newSNo,
        Cont_Mod: "",
        Dse_Reg: "",
        Meet_Date: getCurrentDate(),
        Cust_Rep: "",
        Plan_date: "",
        Export_Type: "1",
        ServerId: "1",
        Loc_Code: user?.branch,
        Dse_Reg_Label: "",
        Cont_Mod_Label: "",
      });

      return updatedData;
    });
  };

  const handleRowDoubleClick = (rowData1: any, index: any) => {
    const selectedDse = dse?.find((obj) => obj.value === rowData1.Dse_Reg);
    const selectedActivity = activity?.find(
      (obj) => obj.value === rowData1.Cont_Mod
    );

    setSelectedRowIndex(index);
    setCurrentRow({
      ...rowData1,
      Dse_Reg_Label: selectedDse?.label || rowData1.Dse_Reg_Label,
      Cont_Mod_Label: selectedActivity?.label || rowData1.Cont_Mod_Label,
    });
  };

  const extractDatePart = (dateTime) => {
    if (dateTime === "1900-01-01T00:00:00.000Z") {
      return "";
    }
    const date = new Date(dateTime);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  useEffect(() => {
    Dropdown();
  }, []);

  const Dropdown = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
        {
          loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setActivity(result.data?.data?.Activity);
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    if (formData1?.DSE_Gen) {
      setCurrentRow((prev) => ({
        ...prev,
        Dse_Reg: formData1.DSE_Gen,
      }));
    }
  }, [formData1]);

  const [MobileData, setMobileData] = useState([]);
  const [Token, setToken] = useState("");
  const HistoryData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/RecordingData`,
        {
          Ph1: formData1?.Ph1,
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response, "Mobileverify");

      setMobileData(response.data.data);
      setToken(response.data.token);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Error fetching customer details:", error);
      toast({
        // title: "Allotment request get successfully and pending for Approval",
        title: error?.response?.data?.message,
        variant: "destructive",
      });
      setIsDialogOpen(false);
    }
  };

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const columns1 = [
    { Header: "Caller Number", accessor: "cNumber10" },
    {
      Header: "Date",
      accessor: "ivrSTimeDate",
      Cell: ({ value }) => formatDate(value),
    },
    { Header: "Time", accessor: "ivrSTimeTimeOnly" },
    { Header: "Master Agent", accessor: "masterNumCTC" },
    { Header: "Call Duration", accessor: "lastFirstDuration" },
    { Header: "Total Talk Duration", accessor: "talkDuration" },
    {
      Header: "Audio",
      accessor: "audio", // dummy accessor, not used
      Cell: ({ row }) => (
        <FaMusic
          className="text-blue-600 cursor-pointer hover:text-blue-800"
          onClick={() => handleMusicClick(row.original)}
        />
      ),
    },
  ];

  const [isMusicModalOpen, setIsMusicModalOpen] = useState(false);
  const [recordings, setRecordings] = useState([]);
  const [isEndCallEnabled, setIsEndCallEnabled] = useState(false);
  const [LastCallId, setLastCallId] = useState([]);

  const RecordingDataDownload = (record) => {
    if (!record) return;
    const data = {
      userId: record.userId,
      token: Token,
      file: record?.file, // make sure rowData has file
    };

    const encodedData = encodeURIComponent(JSON.stringify(data));
    const downloadUrl = `https://s-ct3.sarv.com/Audio/v1/recording?data=${encodedData}`;

    const fileName = data.file?.split("/")?.pop() || "recording.mp3";

    // Create an invisible <a> tag to trigger download
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", fileName);
    link.setAttribute("target", "_blank"); // prevents page navigation
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTo12Hour = (time24) => {
    if (!time24) return "";
    const [hour, minute, second] = time24.split(":");
    const date = new Date();
    date.setHours(parseInt(hour), parseInt(minute), parseInt(second));
    return date.toLocaleTimeString("en-US", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const handleMusicClick = (rowData) => {
    console.log(rowData, "rowDatarowData");

    const recordingsArray = JSON.parse(rowData.recordings || "[]");

    // Check if recordings exist
    if (!recordingsArray.length) {
      toast({
        // title: "Allotment request get successfully and pending for Approval",
        title: "No Recordings Found",
        variant: "destructive",
      });
      return;
    }

    const apiData = {
      userId: rowData?.userId,
      token: Token,
      file: recordingsArray[0].file,
    };

    const encodedData = encodeURIComponent(JSON.stringify(apiData));
    const audioUrl = `https://s-ct3.sarv.com/Audio/v1/recording?data=${encodedData}`;

    const parsedRecordings = [
      {
        answerTime: formatTo12Hour(rowData.custAnswerSTimeOnly),
        talkStartTime: recordingsArray[0].time,
        duration: rowData.talkDuration,
        recordingUrl: audioUrl,
        userId: rowData?.userId,
        file: recordingsArray[0].file,
      },
    ];

    setRecordings(parsedRecordings);
    setIsMusicModalOpen(true);
  };


  const handleCall = async (phoneNumber) => {
    try {
      console.log(phoneNumber,'phoneNumber')
      if(!phoneNumber){
        toast({
          title: "No Mobile Number Found",
          variant: "destructive",
        });
        return;
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/makeCall`,
        {
          customerNumber: phoneNumber,
          name: user?.name,
          branch: user?.branch 
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result,'result')

      if (result.data.Status === "true") {
        setLastCallId(result.data.Result.callId); 
        setIsEndCallEnabled(true);
        toast({
          title: `${result.data.Message}`,
          variant: "default",
        });
      }

      if (result.data.Result.status == "error") {
        toast({
          title: `${result.data.Message}`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error making call:", error);
      toast({
        title: "Something went wrong!",
        variant: "destructive",
      });
    }
  };

  const handleEndCall = async () => {
    try {
      if (!LastCallId) {  // LastCallId ko tum makeCall ke result se set karoge
        toast({
          title: "No Active Call Found!",
          variant: "destructive",
        });
        return;
      }
  
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/endCall`,
        {
          call_id: LastCallId,
          name: user?.name
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );
  
      console.log("📴 End Call Result:", result.data);
  
      if (result.data.Status === "true") {
        toast({
          title: result.data.Message,
          variant: "default",
        });
        setIsEndCallEnabled(false);
      } else {
        toast({
          title: result.data.Message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("❌ Error ending call:", error);
      toast({
        title: "Error ending call",
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      <div className="col-span-12 shadow-md rounded-md dark:bg-primary dark:bg-opacity-10 mt-1">
        <div className="rounded-t bg-white/55 dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
              FollowUp
            </div>
            <div>
              {/* {formData.flag &&
                                <Button variant={"update"} disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true} onClick={updateen}>update</Button>
                            } */}
              {currentRow.Plan_date && (
                <div className="text-exit text-sm   font-serif text-end">
                  You have unsaved changes. Press Tab in the "Next Plan Date"
                  field to save.
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="overflow-x-auto h-[320px] mt-1">
          {error && (
            <div className="text-red-500 text-sm p-2 bg-red-50 rounded-md mx-2">
              {error}
            </div>
          )}
          <table className="uppercase lg:w-full md:w-full text-xs font-bold shadow rounded-lg">
            <thead className="border-b border-body-color h-4 bg-white dark:bg-input text-black dark:text-white">
              <tr>
                <th className="border px-2 py-0.5 w-20">Sr No</th>
                <th className="border w-80 py-0.5">Followed by (Executive)</th>
                {/* <th className="border w-20 py-0.5">Make Call</th>
                <th className="border w-20 py-0.5">End Call</th> */}
                <th className="border w-72 py-0.5">Activity</th>
                <th className="border w-48 py-0.5">Meeting Date</th>
                <th className="border px-2 py-0.5">Customer Feedback</th>
                <th className="border  w-48  py-0.5">Next Plan Date</th>
                <th className="border  w-48  py-0.5">Actions</th>
              </tr>
            </thead>
            <tbody id="WorkDetailsTable">
              <tr>
                <th scope="row">
                  <input
                    type="text"
                    name="SNo"
                    className="border-0 px-2 -mt-2 w-20 h-7  dark:bg-input rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
                    value={currentRow.SNo}
                    onChange={(e) => handleChange("SNo", e.target.value)}
                    disabled
                  />
                </th>
                <td>
                  <InventorySelect
                    option={dse}
                    name="Dse_Reg"
                    initialValue={currentRow.Dse_Reg}
                    handleInputChange={handleChange}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                    className="mt-2 w-80"
                  />
                </td>
                {/* <td>
                  <Button
                    variant="update"
                    onClick={() => handleCall(formData1.Ph1)}
                    className="w-full h-7 -mt-2"
                    
                  >
                    <BiSolidPhoneCall  size={18} />
                  </Button>
                </td>
                <td>
                  <Button
                    variant="print"
                    onClick={handleEndCall}
                    disabled={!isEndCallEnabled}
                    className="w-full h-7 -mt-2"
                    
                  >
                    <MdCallEnd size={18} />
                  </Button>
                </td> */}
                <td>
                  <InventorySelect
                    option={activity}
                    name="Cont_Mod"
                    initialValue={currentRow.Cont_Mod?.toString() || ""}
                    handleInputChange={handleChange}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                    className="mt-2 w-80"
                  />
                </td>
                <td>
                  <input
                    type="date"
                    className="border-0 w-48   -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring  ease-linear transition-all duration-150"
                    name="Meet_Date"
                    value={currentRow.Meet_Date}
                    onChange={(e) => handleChange("Meet_Date", e.target.value)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    className="border-0 px-1.5 -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                    name="Cust_Rep"
                    value={currentRow.Cust_Rep}
                    onChange={(e) => handleChange("Cust_Rep", e.target.value)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  />
                </td>
                <td>
                  <input
                    type="date"
                    className="border-0 w-48  -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring  ease-linear transition-all duration-150"
                    name="Plan_date"
                    value={currentRow.Plan_date}
                    onChange={(e) => handleChange("Plan_date", e.target.value)}
                    onKeyDown={handleTabPress}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  />
                </td>
                <td>
                  <Button
                    variant={"update"}
                    className="w-full h-7 -mt-2"
                    onClick={handleAddRow}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    +Add Row
                  </Button>
                </td>
              </tr>
            </tbody>
            <tbody className="bg-white dark:bg-primary dark:bg-opacity-10 divide-y divide-gray-200 py-2">
              {formData1?.rowdata?.map((rowData1, index) => {
                const dseLabel =
                  dse?.find((d) => d.value === rowData1.Dse_Reg)?.label ||
                  rowData1.Dse_Reg_Label;
                const activityLabel =
                  activity?.find((a) => a.value === rowData1.Cont_Mod)?.label ||
                  rowData1.Cont_Mod_Label;

                return (
                  <tr
                    key={`${index}`}
                    className={`hover:cursor-pointer hover:bg-grey  mt-8 p-2 h-6 ${
                      selectedRowIndex === index ? "bg-primary opacity-70" : ""
                    }`}
                    onDoubleClick={() => handleRowDoubleClick(rowData1, index)}
                  >
                    <td className="border px-2 py-1.5">{rowData1.SNo}</td>
                    <td className="border px-2 py-1.5">{dseLabel}</td>
                    <td className="border px-2 py-1.5">{activityLabel}</td>
                    <td className="border px-2 py-1.5">
                      {extractDatePart(rowData1.Meet_Date)}
                    </td>
                    <td className="border px-2 py-1.5">{rowData1.Cust_Rep}</td>
                    <td className="border px-2 py-1.5">
                      {extractDatePart(rowData1.Plan_date)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="w-full shadow-md rounded-md dark:bg-primary dark:bg-opacity-10 p-1 ">
          <div className="flex justify-end">
            <div className="w-full sm:w-full md:w-1/2 lg:w-1/12">
              <Button
                className="w-full text-sm"
                variant={"print"}
                onClick={HistoryData}
              >
                HISTORY
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-8/12 h-[700px] items-start ">
          <DialogHeader>
            <DialogTitle className="capitalize p-3 font-serif text-yellow flex">
              History Data{" "}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">
                <div className="overflow-y-scroll h-[500px] no-visible-scrollbar">
                  <DataTable
                    columns={columns1}
                    data={MobileData}
                    onRowDoubleClick={() => {
                      console.log("komal");
                    }}
                    filterPosition="FilterData"
                    numericFilterColumns={[]}
                  />
                </div>
              </div>

              {/* <HashloaderComponent isLoading={isClicked} /> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={isMusicModalOpen} onOpenChange={setIsMusicModalOpen}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-6/12 h-[600px] items-start ">
          <DialogHeader>
            <DialogTitle className="capitalize p-3 font-serif text-yellow flex">
              Recording History{" "}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">
                <div className=" no-visible-scrollbar">
                  <div className="col-span-12 shadow-md rounded-xl dark:bg-primary dark:bg-opacity-10 p-4">
                    <div className="flex flex-col h-[450px]">
                      {/* Fixed Header Row */}
                      <div className="grid grid-cols-5 font-semibold text-base px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-800 sticky top-0 z-10">
                        <div>ANSWER TIME</div>
                        <div>TALK START TIME</div>
                        <div>DURATION</div>
                        <div className="flex justify-center">RECORDING</div>
                        <div></div>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-3 mt-2">
                        {recordings?.map((record, index) => (
                          <div
                            key={index}
                            className="bg-white dark:bg-dark rounded-2xl shadow-md p-4 grid grid-cols-5 items-center hover:shadow-lg transition-all duration-300 gap-2"
                          >
                            <div className="text-gray-800 dark:text-white text-sm font-medium">
                              {record.answerTime}
                            </div>
                            <div className="text-gray-800 dark:text-white text-sm font-medium">
                              {record.talkStartTime}
                            </div>
                            <div className="text-gray-800 dark:text-white text-sm font-medium">
                              {record.duration}
                            </div>

                            {/* 4th Column: Flex container for audio + button */}
                            <div className="col-span-2 flex items-center gap-2">
                              <audio
                                controls
                                src={record.recordingUrl}
                                className="w-full max-w-full"
                              />
                              <Button
                                variant={"save"}
                                onClick={() => RecordingDataDownload(record)}
                                className="text-xs flex items-center justify-center gap-2 px-3 py-2 rounded-2xl shrink-0"
                              >
                                <FaDownload className="text-sm" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
