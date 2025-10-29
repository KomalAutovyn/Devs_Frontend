"use client";
import { useEffect, useRef, useState } from "react";

// import { QRCode } from "qrcode.react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { FaDownload, FaFolderOpen, FaSpinner, FaUsers } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";
import { useDebounce } from "use-debounce";
import { useToast } from "@/components/ui/use-toast";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useQRCode } from "next-qrcode";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import * as XLSX from "xlsx";
import FileDownloader from "@/components/atoms/FileDownloader";
import { CameraIcon } from "lucide-react";
import Fselect from "@/components/atoms/Fselect";
import { CiCircleRemove } from "react-icons/ci";
import { LuFolderOpen } from "react-icons/lu";
import FileViewer from "@/components/atoms/FileviewerBank";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SelectSearch from "@/components/atoms/Select";
import { MdAccountCircle } from "react-icons/md";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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


export default function DocManagement() {
  const { toast } = useToast();
  const [MastersOption, setMastersOption] = useState([]);
  const [ViewPrevious, setViewPrevious] = useState([]);
  const [vin, setVin] = useState("");
  const [RefNum, setRefNum] = useState("");
  const [selectedDealer, setSelectedDealer] = useState("");
  const [dealerOptions, setDealerOptions] = useState([]);
  const [tranId, setTranId] = useState<number | null>(null);

  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [docManageData, setDocManageData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState({
    Reset: false,
    Show: false,
    Print: false,
    ShowQr: false,
    Excel: false,
    ExcelLocaton: false,
  });




  useEffect(() => {
  }, [vin])
  const handlesetRefNumChange = (name, value) => {
    setRefNum(value);
  };

  useEffect(() => {
    const HandleMasters = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DocManage/Masters`,
          {},
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
            },
          }
        );
        console.log(response.data, "Masters Data");
        const result = response.data.Result;
        setMastersOption(result);

        const filteredData = result.filter((item: any) => item.Misc_Hod == 2);
        console.log(filteredData);
      } catch (error) {
        console.error("Error in getting loan approvers data:", error);
        throw error; // Re-throw the error to be caught by the caller or handle it appropriately
      }
    };
    HandleMasters();
  }, []);



  const ViewPreviousData = async (vin: any, RefNum: any) => {
    if (!RefNum) {
      showSideAlert("Please Select Reference No", "info");
      return;
    }
    if (!vin) {
      showSideAlert("Please select Doc Reference", "info");
      return;
    }

    // Get the selected dealer details
    const selectedDealerObj = dealerOptions.find(dealer => dealer.value === selectedDealer);
    const Ledger_Name = selectedDealerObj?.Ledger_Name || '';
    const Bill_Date = selectedDealerObj?.Bill_Date || '';
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/ViewPreviousData`,
        {
          RefNum: RefNum,
          vin: vin,
          ledger_name: Ledger_Name,
          bill_date: Bill_Date,

        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response.data, "ViewPreviousData");
      setTranId(response.data.TranId);

      // Check if dealer_details exists and format it for Eselect
      if (response.data?.Result?.dealer_details && response.data.Result?.dealer_details.length > 0) {
        const formattedDealerOptions = response.data.Result.dealer_details.map((dealer) => ({
          value: dealer.TRAN_ID.toString(),
          label: dealer.dealer_details,
          Ledger_Name: dealer.Ledger_Name,
          Bill_Date: dealer.Bill_Date,
        }));
        setDealerOptions(formattedDealerOptions); // Update dealerOptions state
      } else {
        setDealerOptions([]); // Clear if no dealer details
      }

      // Rest of your existing logic...
      if (response.data?.Result?.MI_REASON && response.data.Result?.MI_REASON.length > 0) {
        setViewPrevious(response.data.Result?.MI_REASON);
      } else {
        setViewPrevious([]);
        toast({
          title: `No Previous Files`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error in getting loan approvers data:", error);
      throw error;
    }
  };

  const [debouncedRefNum] = useDebounce(RefNum, 500);

  useEffect(() => {
    if (debouncedRefNum && RefNum && vin) {
      ViewPreviousData(vin, RefNum);
    }
  }, [debouncedRefNum, RefNum, vin, selectedDealer]); // Add selectedDealer to dependencies

  const handleDealerChange = async (name, value) => {
    setSelectedDealer(value);
    // Immediately call ViewPreviousData when dealer selection changes
    if (vin && RefNum) {
      await ViewPreviousData(vin, RefNum);
    }
  };





  const handleSearch = async (e) => {
    const query = e.target.value; // Get the search query
    setSearchQuery(query); // Update local state

    if (!query) {
      setFilteredData([]); // Clear results if input is empty
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/SearchingView`,
        { EmpCode: user?.EMPCODE, searchQuery: query }, // Pass the query as is
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setFilteredData(response.data.Result || []); // Update filtered data
    } catch (error) {
      console.error("Error fetching search results:", error);
      setFilteredData([]); // Handle errors gracefully
    }
  };

  const handleDialogOpen = (isOpen) => {
    setIsDialogOpen(isOpen);
    if (isOpen) {
      setFilteredData([]); // Clear previous search results
      setSearchQuery(""); // Clear search input
    }
  };

  const escapeRegExp = (string) =>
    string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const highlightText = (text, query) => {
    if (!query) return text;
    const escapedQuery = escapeRegExp(query);
    const parts = text?.split(new RegExp(`(${escapedQuery})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: "yellow" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const handleCardClick = async (item) => {
    const documentType = item.DocType || "";
    const refId = item.RefId || "";
    setVin(documentType);
    setRefNum(refId);
    handleDialogOpen(false);
    await ViewPreviousData(documentType, refId);
  };

  const [selectedMaster, setSelectedMaster] = useState(null);
  const handleVinChange = (name, value) => {
    setVin(value);
    const master = MastersOption.find((m) => m.value === value);
    setSelectedMaster(master);
  };









  return (
    <>
      <div className="grid grid-cols-12 mb-2 gap-2 rounded-xl">
        <div className="col-span-12 rounded-t bg-white shadow-md dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaFolderOpen size={34} className="mt-1" />
              <MediumTitle text="Document Management" />
            </div>
            <div className="ml-auto">
              {/* Search Input */}
              <input
                type="text"
                placeholder="Search..."
                className="py-2 px-3 rounded-lg shadow w-full bg-off dark:bg-input cursor-pointer"
                onClick={() => handleDialogOpen(true)}
              />
            </div>
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-12 p-2 shadow-md bg-white dark:bg-dark rounded-md gap-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Eselect
              className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
              h={"9"}
              title="Doc Refrence"
              name="VIN"
              option={MastersOption}
              initialValue={vin}
              handleInputChange={handleVinChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title={selectedMaster?.Misc_Dtl1 || "Reference No"}
              type="text"
              name="RefNum"
              value={RefNum}
              handleInputChange={handlesetRefNumChange}
              className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
            />
          </div>

          {selectedMaster?.Misc_Hod == 2 && (
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Eselect
                className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
                h={"9"}
                title="Dealer Details"
                name="dealer_details"
                option={dealerOptions}
                initialValue={selectedDealer}
                handleInputChange={handleDealerChange}
              />
            </div>
          )}

          <div className="md:col-span-2  col-span-12 mt-2 md:mt-6 gap-x-1">
            <Button
              onClick={() => ViewPreviousData(vin, RefNum)}
              variant="print"
              className="transition duration-300 w-[200px] ease-in-out transform hover:scale-102 ml-auto"
              disabled={isLoading.Reset}
            >
              {isLoading.Reset ? (
                <CgSpinner className="animate-spin text-xl text-white" />
              ) : (
                "View Previous Files"
              )}
            </Button>

          </div>

        </div>



        <div className="lg:col-span-12 col-span-12 p-4 dark:bg-dark rounded shadow-lg ">
          <h2 className="text-lg font-medium mb-2">Previously Uploaded Files</h2>
          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4 py-4 overflow-y-auto h-[500px]"> {/* Changed to 2 columns */}
            {ViewPrevious.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-lg shadow-md bg-white dark:bg-primary dark:bg-opacity-10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-lg font-semibold text-[#D97706] dark:text-[#FACC15]">
                    <LuFolderOpen
                      className="mr-2 text-[#D97706] dark:text-[#FACC15]"
                      size={24}
                    />
                    <span className="truncate">{item.OriginalName}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Created At:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {new Date(item.CreatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Document Type:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.DocumentType}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Reference No.:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.RefId}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Remark:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.Keywords}
                    </span>
                  </div>
                </div>

                {item?.SMBPath && (
                  <div className="mt-4 bg-save p-2 rounded-md text-white text-center font-bold">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${item?.SMBPath}`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 mt-4 items-center">
          <Dialog open={isDialogOpen} onOpenChange={handleDialogOpen}>
            <DialogContent className="w-full max-w-screen-md xs:h-[600px] dark:bg-dark rounded-lg shadow-xl">
              <DialogHeader className="border-b-2 border-gray-300 dark:border-gray-700">
                <DialogTitle className="text-xl font-semibold text-gray-800 dark:text-white">
                  Details
                </DialogTitle>
              </DialogHeader>

              <DialogDescription className="space-y-4">
                {/* Search Input */}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="Search in DocManage..."
                  className="py-2 px-4 rounded-lg shadow-sm w-full bg-off dark:bg-input text-lg dark:text-white focus:ring-2 focus:ring-blue-500"
                />

                {/* Search Results */}
                <div className="grid grid-cols-1 gap-2 mt-4">
                  {searchQuery && filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <div
                        key={index}
                        className="bg-gray-100 dark:bg-dark-input p-4 rounded-lg shadow hover:bg-off cursor-pointer"
                        onClick={() => handleCardClick(item)}
                      >
                        {Object.entries(item).map(([key, value]) => {
                          // Format 'CreatedAt' field to 'dd-mm-yyyy'
                          if (key === "CreatedAt" && value) {
                            const date = new Date(value);
                            value = `${String(date.getDate()).padStart(
                              2,
                              "0"
                            )}-${String(date.getMonth() + 1).padStart(
                              2,
                              "0"
                            )}-${date.getFullYear()}`;
                          }

                          return (
                            <div
                              key={key}
                              className="text-sm text-gray-600 dark:text-gray-300"
                            >
                              <strong className="font-semibold">{key}:</strong>{" "}
                              {highlightText(
                                value?.toString() || "",
                                searchQuery
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))
                  ) : searchQuery ? (
                    <p className="text-center col-span-12 text-lg text-gray-500 dark:text-gray-300">
                      No results found.
                    </p>
                  ) : (
                    <p className="text-center col-span-12 text-lg text-gray-500 dark:text-gray-300">
                      Start typing to search...
                    </p>
                  )}
                </div>
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoadingonpage} />
    </>
  );
}
