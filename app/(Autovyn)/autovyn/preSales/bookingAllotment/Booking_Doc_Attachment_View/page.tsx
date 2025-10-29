"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "@/components/atoms/Fileviewer";
import { MdDelete } from "react-icons/md";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";

const RemarkOption = [
  { label: "Loan Rejected", value: "Loan Rejected" },
  { label: "Family problem", value: "Family problem" },
  { label: "Buying other company car", value: "Buying other company car" },
  { label: "Waiting period is too long", value: "Waiting period is too long" },
  { label: "Plan cancelled", value: "Plan cancelled" },
  { label: "Purchased from Co-dealer", value: "Purchased from Co-dealer" },
  { label: "Others", value: "Others" },
];

const columns1 = [
  { Header: "Sr No", accessor: "UTD" },
  { Header: "Booking Id", accessor: "TRANS_ID" },
  {
    Header: "Booking Date",
    accessor: "TRANS_NEWDATE",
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
  { Header: "Model Variant", accessor: "Modl_Name" },
  { Header: "Model Color", accessor: "Color" },
  { Header: "Customer Name", accessor: "CUST_NAME" },
  { Header: "Branch", accessor: "godw_name" },
  { Header: "Dms Booking Amt.", accessor: "TAXABLE_VALUE" },
];

interface OrderBooking {
  UTD: number | null;
  Trans_ID: string | null;
  Trans_Date: string | null; // ISO 8601 date string
  Trans_Ref_Date: string | null; // ISO 8601 date string
  Variant_CD: string | null;
  ECOLOR_CD: string | null;
  Cust_Name: string | null;
  Team_Head: string | null;
  Loc_Cd: string | null;
  Godown_Code: number | null;
  EXECUTIVE: string | null;
  godw_name: string | null;
  TAXABLE_VALUE: number | null;
  Modl_Name: string | null;
  item_code: number | null;
  Modl_Grp: number | null;
  tran_id: number | null;
  Appr_1_Stat: string | null | null;
  Appr_2_Stat: string | null | null;
  Appr_3_Stat: string | null | null;
  Fin_Appr: string | null | null;
  is_gd: number | null;
  remark_dse: string | null;
  Approved_Amt: number | null | null;
  Refund_id: string | null | null;
  ImagePaths: string | null; // Assuming it is a string of concatenated paths
  Modl_Group_Name: string | null;
  Color: string | null;
}
const intialpop: OrderBooking = {
  UTD: null,
  Trans_ID: null,
  Trans_Date: null, // ISO 8601 date string
  Trans_Ref_Date: null, // ISO 8601 date string
  Variant_CD: null,
  ECOLOR_CD: null,
  Cust_Name: null,
  Team_Head: null,
  Loc_Cd: null,
  Godown_Code: null,
  EXECUTIVE: null,
  godw_name: null,
  TAXABLE_VALUE: null,
  Modl_Name: null,
  item_code: null,
  Modl_Grp: null,
  tran_id: null,
  Appr_1_Stat: null,
  Appr_2_Stat: null,
  Appr_3_Stat: null,
  Fin_Appr: null,
  is_gd: null,
  remark_dse: null,
  Approved_Amt: null,
  Refund_id: null,
  ImagePaths: null, // Assuming it is a string of concatenated paths
  Modl_Group_Name: null,
  Color: null,
};

const Bookingdetails = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [hasImages, setHasImages] = useState([]);

  const [otherDocName, setOtherDocName] = useState("");

  const [hasImagesObject, setHasImagesObject] = useState([]);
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
  const [showdata, setShowdata] = useState(true);
  const [showimage, setShowimage] = useState(false);
  const [bookingIds, setbookingIds] = useState([]);

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
    Status: "",
    Image: null,
  });

  const [tabledata, setTabledata] = useState([]);
  const [DocData, setDocData] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    data();
  }, [showtable]);

  const data = async () => {
    //show button data
    try {
      setIsClicked(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/viewgAllDataForDiscountRefundIcm`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "slslss");
      setIsClicked(false);
      toast({
        title: "Fetch Successfull",
        variant: "default",
      });
      setTabledata(result.data.result);
      setDocData(result.data.DocData);
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  const onRowDoubleClick = (row, index) => {
    const bookingIds = (row.SOURCE || "")
      .split("|")
      .filter((entry) => entry.toLowerCase().includes("booking"))
      .map((entry) => entry.split("__")[0]);

    setbookingIds(bookingIds);

    setShowOldData(false);
    setOldData(null);
    setPopupdata(intialpop);
    setPopupdata({ ...row, index });
    setIsDialogOpen(true);
    setShowdata(true);
    setShowimage(false);
    setIsOtherSelected(false);
    setShowUpload(false);
    console.log(popupdata, "popupdata");
    console.log(row, "rowrowrow");

    const parts = row?.ImagePaths?.split("|");
    // Use a regular expression to extract the leading numbers
    const numbers = parts
      ?.map((part) => {
        const match = part?.match(/^\d+/);
        return match ? match[0] : null;
      })
      .filter((number) => number !== null); // Filter out null values
    setHasImages(numbers);

    const imagesObject = {};
    parts?.forEach((part) => {
      const match = part?.match(/^(\d+)(.*)/);
      if (match) {
        const number = match[1]; // Leading number
        let text = match[2].trim(); // Remaining text
        text = text.replace(/^__/, ""); // Remove leading underscores
        imagesObject[number] =
          "https://erp.autovyn.com/backend/fetch?filePath=" + text;
      }
    });

    setHasImagesObject(imagesObject);
  };
  const imagecheck = () => {
    setShowdata(false);
    setShowimage(true);
  };
  const backtodetails = () => {
    setShowdata(true);
    setShowimage(false);
  };
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  useEffect(() => {
    const isRemarkInOptions = RemarkOption.some(
      (option) => option.value === popupdata.remark_dse
    );

    if (
      !isRemarkInOptions &&
      popupdata.remark_dse !== "Others" &&
      popupdata.remark_dse
    ) {
      setPopupdata((prev) => ({
        ...prev,
        remark_dse1: prev.remark_dse,
        remark_dse: "Others",
        Final_Amount:
          (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
          (parseInt(popupdata.Adnl_Amt) || 0) -
          (parseInt(popupdata.Cncl_Charges) || 0),
      }));
      setIsOtherSelected(true);
    } else if (
      popupdata.Final_Amount !=
      (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
        (parseInt(popupdata.Adnl_Amt) || 0) -
        (parseInt(popupdata.Cncl_Charges) || 0)
    ) {
      setPopupdata((prev) => ({
        ...prev,
        Final_Amount:
          (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
          (parseInt(popupdata.Adnl_Amt) || 0) -
          (parseInt(popupdata.Cncl_Charges) || 0),
      }));
    }
  }, [popupdata]);
  const handleInputChange = (name, value) => {
    if (name === "remark_dse" && value === "Others") {
      setIsOtherSelected(true);
    } else if (name != "remark_dse1") {
      setIsOtherSelected(false);
    }
    setPopupdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const [showUpload, setShowUpload] = useState(false);
  const [texttttttt, setTexttt] = useState("");
  const [Indexxxx, setIndexxxx] = useState("");

  const updatedata = async (Image_Index, texttt) => {
    if (!showUpload) {
      setShowUpload(!showUpload);
    }

    setTexttt(texttt);
    setIndexxxx(Image_Index);
  };
  // const UploadPhoto = async () => {
  //   if (!dates.Image) {
  //     toast({
  //       title: "Select  Image To Upload",
  //       variant: "destructive",
  //     });
  //     return;
  //   }
  //   if (hasImages?.includes(Indexxxx?.toString())) {
  //     toast({
  //       title: "Image Already Uploaded",
  //       description: "This image has already been uploaded.",
  //       variant: "destructive",
  //     });
  //     return;
  //   }
  //   const validFormats = ["pdf", "jpg", "jpeg", "png"];
  //   const fileExtension = dates.Image.name.split(".").pop().toLowerCase();

  //   if (!validFormats.includes(fileExtension)) {
  //     toast({
  //       title: "Invalid File Format",
  //       description: "Please upload an image in PDF, JPG, JPEG, or PNG format.",
  //       variant: "destructive",
  //     });
  //     return;
  //   }

  //   try {
  //     // setIsClicked(true);

  //     const formdata1 = new FormData();
  //     formdata1.append("UTD", popupdata.UTD);
  //     formdata1.append("EMPCODE", user?.EMPCODE);
  //     formdata1.append("Image", dates.Image);
  //     formdata1.append("Image_Index", Indexxxx);
  //     const result = await axios.post(
  //       `${process.env.NEXT_PUBLIC_URL}/Refund/UploadBookingImages1`,
  //       formdata1,
  //       {
  //         headers: {
  //           compcode: user?.Comp_Code,name:user?.name,
  //         },
  //       }
  //     );
  //     setPopupdata(result.data.rowData[0]);
  //     let updatedTableData = [...tabledata];
  //     updatedTableData[popupdata?.index] = result.data.rowData[0];
  //     setTabledata(updatedTableData);
  //     setDates((prevData) => ({
  //       ...prevData,
  //       Image: null,
  //     }));
  //     const parts = result.data.rowData[0]?.ImagePaths?.split("|");
  //     // Use a regular expression to extract the leading numbers
  //     const numbers = parts
  //       ?.map((part) => {
  //         const match = part?.match(/^\d+/);
  //         return match ? match[0] : null;
  //       })
  //       .filter((number) => number !== null); // Filter out null values
  //     setHasImages(numbers);
  //     const imagesObject = {};
  //     parts?.forEach((part) => {
  //       const match = part?.match(/^(\d+)(.*)/);
  //       if (match) {
  //         const number = match[1]; // Leading number
  //         let text = match[2].trim(); // Remaining text
  //         text = text.replace(/^__/, ""); // Remove leading underscores
  //         imagesObject[number] =
  //           "https://erp.autovyn.com/backend/fetch?filePath=" + text;
  //       }
  //     });

  //     setHasImagesObject(imagesObject);
  //     toast({
  //       title: "Image Uploaded Successfully",
  //       variant: "default",
  //     });
  //     document.getElementById("imageInput").value = "";
  //     // setIsClicked(false);
  //     setShowUpload(!showUpload);
  //   } catch (error) {
  //     toast({
  //       title: `${error.response?.data.Message}`,
  //       variant: "destructive",
  //     });
  //     // setIsClicked(false);
  //     console.error("Error fetching data:", error);
  //     document.getElementById("imageInput").value = "";
  //   }
  // };

  const UploadPhoto = async () => {
    console.log(texttttttt, "1");
    console.log(Indexxxx, "2");
    // if (Indexxxx === 20 && otherDocName.trim() === "") {
    //   toast({
    //     title: "Enter other document name",
    //     description: "Please enter other document name.",
    //     variant: "destructive",
    //   });
    //   return;
    // }

    if (hasImages?.includes(Indexxxx?.toString())) {
      toast({
        title: "Image Already Uploaded",
        description: "This image has already been uploaded.",
        variant: "destructive",
      });
      return;
    }
    const validFormats = ["pdf", "jpg", "jpeg", "png"];
    const fileExtension = dates.Image.name.split(".").pop().toLowerCase();

    if (!validFormats.includes(fileExtension)) {
      toast({
        title: "Invalid File Format",
        description: "Please upload an image in PDF, JPG, JPEG, or PNG format.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsClicked(true);

      const formdata1 = new FormData();
      formdata1.append("UTD", popupdata.UTD);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image", dates.Image);
      formdata1.append("Image_Index", Indexxxx);
      formdata1.append("text", texttttttt);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/UploadBookingImages1`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // setPopupdata(result.data.rowData[0]);
      const sourceString = result.data.rowData[0]?.SOURCE || "";
      const bookingIds = sourceString
        .split("|")
        .filter((entry) => entry.toLowerCase().includes("booking"))
        .map((entry) => entry.split("__")[0]);

      setbookingIds(bookingIds);
      console.log(result.data, "0");
      console.log(result.data.rowData[0], "1");
      let updatedTableData = [...tabledata];
      updatedTableData[popupdata?.index] = result.data.rowData[0];
      console.log(result.data.rowData[0], "2");
      setTabledata(updatedTableData);
      console.log(updatedTableData, "3");
      setDates((prevData) => ({
        ...prevData,
        Image: null,
      }));
      const parts = result.data.rowData[0]?.ImagePaths?.split("|");
      console.log(result.data.rowData[0]?.ImagePaths?.split("|"), "4");
      // Use a regular expression to extract the leading numbers
      const numbers = parts
        ?.map((part) => {
          const match = part?.match(/^\d+/);
          return match ? match[0] : null;
        })
        .filter((number) => number !== null); // Filter out null values
      setHasImages(numbers);
      const imagesObject = {};
      parts?.forEach((part) => {
        const match = part?.match(/^(\d+)(.*)/);
        if (match) {
          const number = match[1]; // Leading number
          let text = match[2].trim(); // Remaining text
          text = text.replace(/^__/, ""); // Remove leading underscores
          imagesObject[number] =
            "https://erp.autovyn.com/backend/fetch?filePath=" + text;
        }
      });

      setHasImagesObject(imagesObject);
      toast({
        title: "Image Uploaded Successfully",
        variant: "default",
      });
      await data();
      document.getElementById("imageInput").value = "";

      setIsClicked(false);
      setShowUpload(!showUpload);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      setIsClicked(false);
      console.error("Error fetching data:", error);
      document.getElementById("imageInput").value = "";
    }
  };

  const [showOldData, setShowOldData] = useState(false);
  const [oldData, setOldData] = useState(null);
  const showdataforReapp = async () => {
    //show branch
    if (showOldData) {
      setShowOldData(false);
      return;
    }
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/refund/showReapp`,
        {
          UTD: popupdata?.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      setShowOldData(true);
      setOldData(result.data[0]);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  const isValueInState = (value) => {
    return hasImages?.includes(value?.toString());
  };
  const deleteImageData = async (value) => {
    console.log(popupdata);
    if (popupdata.Refund_id) {
      toast({
        title: "Wait",
        description: "Can not delete images after Action of the Accounts Team",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/deleteImage1`,
        {
          UTD: popupdata.UTD,
          SRNO: value,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      toast({
        title: "Document deleted Successfully",
        variant: "default",
      });

      let updatedTableData = [...tabledata];
      console.log(updatedTableData[popupdata?.index], "d,kddkdk");
      updatedTableData[popupdata?.index] = result.data.rowData[0];
      setTabledata(updatedTableData);
      setPopupdata((prevData) => ({
        ...prevData,
        ...result.data.rowData[0],
      }));
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
      const parts = result.data.rowData[0]?.ImagePaths?.split("|");
      // Use a regular expression to extract the leading numbers
      const numbers = parts
        ?.map((part) => {
          const match = part?.match(/^\d+/);
          return match ? match[0] : null;
        })
        .filter((number) => number !== null); // Filter out null values
      setHasImages(numbers);
      const imagesObject = {};
      parts?.forEach((part) => {
        const match = part?.match(/^(\d+)(.*)/);
        if (match) {
          const number = match[1]; // Leading number
          let text = match[2].trim(); // Remaining text
          text = text.replace(/^__/, ""); // Remove leading underscores
          imagesObject[number] =
            "https://erp.autovyn.com/backend/fetch?filePath=" + text;
        }
      });

      await data();
      setHasImagesObject(imagesObject);
      setIsClicked(false);
    } catch (error) {
      Swal.fire({
        icon: "success",
        title: `${error.response?.data.Message}`,
        text: " ...",
      });
      console.error("Error fetching data:", error);
    }
  };
  return (
    <div>
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
              <FaClipboardCheck
                size={30}
                className="text-green-600"
                title="Presale"
              />
              BOOKING DOCUMENT ATTACHMENT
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
        <div className="md:col-span-2 h-full flex items-end">
          <Button variant={"save"} onClick={data}>
            show
          </Button>
        </div>

        <div className="md:col-span-3"></div>
        <div className="md:col-span-12 ">
          <div>
            <DataTable
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>

      <div className="">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl  h-[650px] ">
            <DialogHeader className="">
              <DialogTitle>{popupdata?.CUST_NAME} ' s Details</DialogTitle>
              <hr className="bg-body-color " />
              <DialogDescription>
                <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start overflow-x-hidden">
                  <div
                    className={`col-span-12 transition-all duration-1000 ${
                      showOldData
                        ? "opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    {showOldData && oldData && (
                      <div className="bg-exit bg-opacity-30 col-span-12 rounded-lg mb-4">
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Customer Name: {oldData.CUST_NAME}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Booking Id: {oldData.TRANS_ID}
                          </div>
                        </div>
                        {/* <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            SRM Name: {oldData.Team_Head}
                          </div>
                        </div> */}
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            RM Name: {oldData.EXECUTIVE}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Branch {oldData.godw_name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Car Model: {oldData.Modl_Group_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Model Variant: {oldData.Modl_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Color: {oldData.Color}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            DMS Booking Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.TAXABLE_VALUE} ₹
                            </span>
                          </div>
                        </div>
                        {/* <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Booking Amount Actual:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Booking_Amt_Actual} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Additional Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Adnl_Amt} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Cancel Charges:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Cncl_Charges} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Final Refundable Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Final_Amount} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 1 Remark: {oldData?.Appr_1_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 2 Remark: {oldData?.Appr_2_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 3 Remark: {oldData?.Appr_3_Rem}
                          </div>
                        </div> */}
                        {/* {oldData.Approved_Amt && (
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                            <div className="ml-2 lg:ml-6">
                              Refund Amount:{" "}
                              <span className="text-save font-semibold">
                                {oldData.Approved_Amt} ₹
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="col-span-12 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Reason of Cancellation: {oldData?.remark_dse}
                          </div>
                        </div> */}
                      </div>
                    )}
                  </div>
                  {showdata && (
                    <>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Customer Name : {popupdata?.CUST_NAME}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Booking Id : {popupdata?.TRANS_ID}
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          RM Name : {popupdata?.EXECUTIVE}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Branch : {popupdata.godw_name}
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Car Model : {popupdata.Modl_Group_Name}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6 ">
                          Model Variant : {popupdata.Modl_Name}
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">Color: {popupdata.Color}</div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          DMS Booking Amount :{" "}
                          <span className="text-exit font-semibold">
                            {popupdata.TAXABLE_VALUE} ₹
                          </span>
                        </div>
                      </div>

                      <div className="col-span-12 py-0.5 lg:py-2 gap-x-2">
                        <div className="grid grid-cols-12 gap-2">
                          {/* {[
                            { id: 1, label: "Customer booking form" },
                            { id: 2, label: "PAN card" },
                            { id: 3, label: "Aadhaar card" },
                            { id: 4, label: "Cancelled cheque copy" },
                            { id: 5, label: "Refund slip" },
                            { id: 6, label: "Refund request" },
                            { id: 7, label: "Ledger Upload" },
                            { id: 8, label: "Vendor Invoice" },
                            { id: 9, label: "Corp Offer Docs" },
                            { id: 10, label: "Fin. DO" },
                            { id: 11, label: "Sale Covering Letter" },
                            { id: 12, label: "Exchange Document" },
                            { id: 13, label: "Competitor Quotation" },
                            { id: 20, label: "Other Document" },
                          ].map((item) => (
                            <div
                              key={item.id}
                              className="col-span-12 sm:col-span-6 lg:col-span-4"
                            >
                              <Button
                                variant={"outline"}
                                onClick={() => updatedata(item.id, item.label)}
                                className={`mx-auto w-full ${
                                  isValueInState(item.id)
                                    ? "bg-yellow dark:bg-yellow text-white dark:bg-opacity-100"
                                    : ""
                                } text-xs`}
                              >
                                {item.label}
                              </Button>
                              <div className="mx-auto w-full flex flex-wrap justify-center items-center">
                                <FileViewer
                                  fileLink={hasImagesObject[item.id.toString()]}
                                  celldata={""}
                                />
                                {hasImagesObject[item.id.toString()] && bookingIds.includes(item.id.toString()) && (
                                  <MdDelete
                                    type="button"
                                    className="cursor-pointer h-6 w-1/2 text-exit my-auto"
                                    onClick={() => deleteImageData(item.id)}
                                  />
                                )}
                              </div>
                            </div>
                          ))} */}
                          {DocData
                            // Sort by Misc_Dtl1 ascending so the order is correct
                            .slice() // clone to avoid mutating original
                            .sort(
                              (a, b) =>
                                Number(a.Misc_Dtl1) - Number(b.Misc_Dtl1)
                            )
                            .map((data, index) => {
                              const id = data.Misc_Dtl1;
                              const label =
                                data.Misc_Name?.trim().toUpperCase();
                              const isCancelledCheque =
                                label === "CANCELLED CHEQUE COPY";
                              const isMandatory = data.Misc_Dtl2 === "1";
                              const idStr = id.toString();

                              // For others (or Cancelled Cheque when result1 !== 1), show upload buttons + image preview
                              const hasImage =
                                hasImagesObject.hasOwnProperty(idStr);
                              const showDelete =
                                hasImage && bookingIds.includes(idStr);

                              return (
                                <div
                                  key={index}
                                  className="col-span-12 sm:col-span-6 lg:col-span-4"
                                >
                                  <Button
                                    variant="outline"
                                    onClick={() => updatedata(id, label)}
                                    className={`mx-auto w-full text-sm ${
                                      isValueInState(id)
                                        ? "bg-yellow dark:bg-yellow text-white dark:bg-opacity-100"
                                        : ""
                                    }`}
                                  >
                                    {label}
                                    {isMandatory && (
                                      <span className="text-exit ml-1">*</span>
                                    )}
                                  </Button>

                                  {hasImage && (
                                    <div className="mx-auto w-full flex flex-wrap justify-center items-center mt-1">
                                      <FileViewer
                                        fileLink={hasImagesObject[idStr]}
                                        celldata=""
                                      />
                                      {showDelete && (
                                        <MdDelete
                                          className="cursor-pointer h-6 w-1/2 text-exit my-auto"
                                          onClick={() => deleteImageData(id)}
                                        />
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}

                          {user?.Deal.includes("1.1.8") && (
                            <div className="col-span-12 sm:col-span-6 lg:col-span-4">
                              <Button
                                variant="outline"
                                onClick={() =>
                                  updatedata(13, "Competitor Quotation")
                                }
                                className={`mx-auto w-full text-sm ${
                                  isValueInState(13)
                                    ? "bg-yellow dark:bg-yellow text-white dark:bg-opacity-100"
                                    : ""
                                }`}
                              >
                                CO DEALER/ COMPITITOR DEALER QUOTATION
                              </Button>

                              {hasImagesObject["13"] && (
                                <div className="mx-auto w-full flex flex-wrap justify-center items-center mt-1">
                                  <FileViewer
                                    fileLink={hasImagesObject["13"]}
                                    celldata=""
                                  />
                                  {bookingIds.includes("13") && (
                                    <MdDelete
                                      className="cursor-pointer h-6 w-1/2 text-exit my-auto"
                                      onClick={() => deleteImageData(999)}
                                    />
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className=" col-span-12  flex py-0.5 lg:py-2 mx-auto">
                        {/* <Button variant={"save"} onClick={imagecheck} >
                                                view All Uploaded Document ({popupdata?.ImagePaths?.split("|")?.length})
                                            </Button> */}
                      </div>
                      <div className=" col-span-12 flex flex-col items-center justify-center bg-gray-100">
                        <div
                          className={`transition-all px-2 duration-500 ease-in-out transform ${
                            showUpload
                              ? "translate-x-0 opacity-100"
                              : "translate-x-full opacity-0"
                          }`}
                        >
                          <h3>Upload {texttttttt}</h3>
                          {/* {Indexxxx == 20 && (
                            <input
                              type="text"
                              placeholder="Enter other document name"
                              value={otherDocName}
                              onChange={(e) => setOtherDocName(e.target.value)}
                              className="w-full mb-2 rounded-md  p-2 text-sm focus:ring focus:ring-blue-300"
                            />
                          )} */}
                          <div className="flex w-full justify-center items-center py-2 gap-4">
                            <input
                              type="file"
                              id="imageInput"
                              title="upload image"
                              name="uploadDoc"
                              onChange={(event) => handleFileChange(event)}
                              className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                            <Button variant={"save"} onClick={UploadPhoto}>
                              Upload Document
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* <div className="col-span-12 flex py-2 mx-auto mb-2">
                          <Button
                            variant={"update"}
                            onClick={savedata}
                            className="mx-auto"
                          >
                            Upload Images
                          </Button>
                        </div> */}
                    </>
                  )}
                </div>
                <HashloaderComponent isLoading={isClicked} />
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
