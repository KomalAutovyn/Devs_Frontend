"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import DataTable from "@/components/Templates/interviewtable";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import AinputDate from "@/components/atoms/dateInput";
import { FaBalanceScale } from "react-icons/fa";

function Page() {
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const router = useRouter();
  const user = useCurrentUser();

  function formatDate(dateString) {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  }

  const columns = [
    { Header: "Doc NO", accessor: "TRF_NO" },
    { Header: "Tran Id", accessor: "TRAN_ID" },
    { Header: "TRANSFER FROM", accessor: "Transfer_From" },
    { Header: "TRANSFER TO", accessor: "Transfer_To" },
    {
      Header: "DOC DATE",
      accessor: "DOC_Date",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "VEHICLE MODEL", accessor: "Veh_Modl" },
    { Header: "REG NO", accessor: "Reg_No" },
    { Header: "CHASSIS NO", accessor: "Chas_No" },
    { Header: "ENGINE NO", accessor: "Engn_No" },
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
  const [transferData, setTransferData] = useState([]);

  const [error, setError] = useState("");

  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(1),
    DATE_TO: getCurrentDate(0),
    branch: user?.branch,
  });
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [tranid, settranid] = useState();

  const handleRowClick = (rowId, rowData) => {
    console.log("Row Data:", rowData);
    settranid(rowData?.tranid);
  };

  const handleInput = (name: any, value: any) => {
    setDates((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fetchTransferData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/getTransferInViewData`,
        {
          Loc_code: user?.branch,
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data.success) {
        setTabledata(response.data.BasicData);

        console.log(response.data.BasicData, "shivam");
      } else {
        setError(response.data.message || "Failed to fetch data");
      }
    } catch (err) {
      setError("Server error: " + err.message);
    } finally {
    }
  };

  useEffect(() => {
    fetchTransferData();
  }, []);

  const handleApproveTransfer = async () => {
    if (selectedrowdata.length === 0) {
      showSideAlert("Please select at least one row to approve.", "warning");
      return;
    }

    const selectedTranIds = selectedrowdata.map((row) => ({
      TRAN_ID: row?.rowData?.TRAN_ID,
      Trf_To: row?.rowData?.Trf_To,
      Chas_No: row?.rowData?.Chas_No,
      Engn_No: row?.rowData?.Engn_No,
      CHAS_ID: row?.rowData?.CHAS_ID,
      Loc_Code: user?.branch,
    }));

    console.log(selectedTranIds);

    try {
      setIsLoading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/approveTransferInChassisReq`,
        selectedTranIds,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data.success) {
        await Swal.fire({
          icon: "success",
          title: "Approved",
          text: "Transfer approved successfully!",
        });
        setsellectedrowdata([]); // You must have a state like `const [selectedrowdata, setSelectedRowData] = useState([]);`

        fetchTransferData(); // Refresh table
      } else {
        await Swal.fire({
          icon: "error",
          title: "Approval Failed",
          text: response.data.message || "Approval failed.",
        });
      }
    } catch (error) {
      console.error("Approval error:", error);
      showSideAlert(
        `${error?.response?.data?.message}` || "Server error during approval.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="w-full mt-0 p-0 shadow-signUp rounded-md dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white mb-1 px-4 py-1 w-full dark:bg-primary dark:bg-opacity-10">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-2 sm:mb-0">
              <FaBalanceScale
                size={28}
                className="mt-0.5 dark:text-white"
              />
              <h1 className="uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold">
                CHASSIS TRANSFER IN
              </h1>
            </div>
            <div className="mt-2 sm:mt-0">
            <Button
                className="mr-1 "
                variant={"print"}
                onClick={()=>history.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 p-2 sm:flex-row sm:flex-wrap">
          <div className="md:col-span-2">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleInput}
            />
          </div>

          <div className="md:col-span-2">
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleInput}
            />
          </div>

          <div className="md:col-span-2 mt-6">
            <Button onClick={fetchTransferData} variant={"save"}>
              Show
            </Button>
          </div>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="p-2 shadow rounded-md mt-2 dark:bg-primary dark:bg-opacity-10">
        <div className="col-span-12">
          <div className="p-1">
            <DataTable
              selectValue="TRAN_ID"
              onRowClick={handleRowClick}
              setSelectedRows={setsellectedrowdata}
              selectedRows={selectedrowdata}
              columns={columns}
              data={tabledata}
              onlyOnecheck={false}
              ischeckbox={true}
              height={"350px"}
            />
          </div>
        </div>
      </div>

      {/* Separate Accept Button Section */}
      <div className="flex justify-start mt-4 px-2">
        <Button
          variant={"update"}
          onClick={handleApproveTransfer}
          className="text-lg px-8 py-2 font-bold"
        >
          ACCEPT
        </Button>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}

export default Page;
