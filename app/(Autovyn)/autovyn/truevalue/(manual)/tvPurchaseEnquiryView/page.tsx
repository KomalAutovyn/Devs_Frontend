"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaBalanceScale } from "react-icons/fa";

const option = [
  {
    value: "1",
    label: "Existing Stock",
  },
  {
    value: "2",
    label: "Created Purchase",
  },
];
const Table1 = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const YesNo = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];
  const columns = [
    { Header: "SrNo.", accessor: "UTD" },
    { Header: "Model Name", accessor: "MODEL_VARIANT" },
    { Header: "Chassis No.", accessor: "CHAS_NO" },
    { Header: "Engine No.", accessor: "ENGINE_NO" },
    { Header: "Registration no.", accessor: "VEHREGNO" },
    { Header: "Vehicle Status", accessor: "VEH_STAT" },
    {
      Header: "Reg. Date",
      accessor: "REG_DATE1",
    },
    {
      Header: "Loan Amt",
      accessor: "LOAN_AMT",
      Cell: ({ value }) => {
        if (!value) return "";
        parseFloat(value).toFixed(2);
      },
      align: "right",
    },
    {
      Header: "Challan Amt",
      accessor: "CHALLAN_AMT",
      Cell: ({ value }) => {
        if (!value) return "";
        parseFloat(value).toFixed(2);
      },
      align: "right",
    },
    {
      Header: "Purchase Pr.",
      accessor: "PURCHASE_COST",
      Cell: ({ value }) => {
        if (!value) return "";
        parseFloat(value).toFixed(2);
      },
      align: "right",
    },
    { Header: "Handovered?", accessor: "HANDOVER_STAT" },
    { Header: "Handovered Person", accessor: "HANDOVER_PERSON" },
    {
      Header: "Handover", // Adding the last column with a button
      Cell: ({ row }) => (
        <>
          {row.original?.APPR_21_STAT == null ? (
            <div
              style={{
                textAlign: "center",
                color: "green",
                fontWeight: "bold",
                padding: "4px",
              }}
            >
              Pending for verification
            </div>
          ) : row.original?.FIN_APPR_2 == 1 ? (
            <div
              style={{
                textAlign: "center",
              }}
            >
              <EButton
                onClick={() => handleRowClick(row.original)}
                disabled={row.original?.HANDOVER_STAT == "Yes" ? true : false}
                variant={"save"}
              >
                Status Update
              </EButton>
            </div>
          ) : (
            <>
              <div
                style={{
                  textAlign: "center",
                  color: "red",
                  fontWeight: "bold",
                  padding: "4px",
                }}
              >
                Pending Approval
              </div>
            </>
          )}
        </>
      ),
    },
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
  const handleRowClick = (rowData) => {
    setSelectedRowData(rowData);
    setIsModalVisible(true);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
    setDates((Prev) => ({
      ...Prev,
      HANDOVER_PERSON: "",
      HANDOVER_STAT: "",
    }));
  };
  const updateLastOffer = async (UTD, STAT, PERSON) => {
    if (STAT == "") {
      showSideAlert("Please Fill Status", "warning");
      return;
    }
    if (PERSON == "") {
      showSideAlert("Please Fill Person", "warning");
      return;
    }
    try {
      let a = {
        UTD: UTD,
        HANDOVER_STAT: STAT,
        HANDOVER_PERSON: PERSON,
      };
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/DoHandover`,
        {
          formData: a,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsModalVisible(false);
      setDates((Prev) => ({
        ...Prev,
        HANDOVER_PERSON: "",
        HANDOVER_STAT: "",
      }));
      data();
    } catch (error) {}
  };
  const getCurrentFinancialYearStart = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const startYear = 2021;
    return new Date(startYear, 3, 1); // April 1st of the current or previous year
  };

  const formatDateInput = (date) => {
    const year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, "0"); // Month is zero-indexed
    let day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const formatDateInput1 = (date) => {
    if (!date) return "";
    const datePart = date.split("T")[0];
    return datePart;
  };

  const CURRENT_FINANCIAL_YEAR_START = formatDateInput(
    getCurrentFinancialYearStart()
  );
  const CURRENT_DATE = formatDateInput(new Date());

  // console.log("Financial Year Start Date:", CURRENT_FINANCIAL_YEAR_START);
  // console.log("Current Date:", CURRENT_DATE);
  const [dates, setDates] = useState({
    DATE_FROM: CURRENT_FINANCIAL_YEAR_START,
    DATE_TO: CURRENT_DATE,
    Status: "",
    HANDOVER_PERSON: "",
    HANDOVER_STAT: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PurchaseEnquiryData`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const data = result.data[0];
      setTabledata(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  const onDoubleClick = async (row) => {
    setIsLoading(true);
    localStorage.removeItem("formData");
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        UTD: row.UTD,
      },
    }));
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvViewDo`,
        {
          multi_loc: user?.branch,
          UTD: row.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const updatedFormData = {
        ...result.data,
        DoView: true,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
          CHALLAN_DATE: formatDateInput1(result.data.TvIcmMst?.CHALLAN_DATE),
          INSU_VAL_UPTO: formatDateInput1(result.data.TvIcmMst?.INSU_VAL_UPTO),
          RC_VAL_UPTO: formatDateInput1(result.data.TvIcmMst?.RC_VAL_UPTO),
          REG_DATE: formatDateInput1(result.data.TvIcmMst?.REG_DATE),
        },
      };
      updatedFormData.valueforsave = false;
      updatedFormData.valueforupdate = true;

      if (!updatedFormData?.TvIcmMst?.KM_DRIVEN) {
        updatedFormData.KM = false;
      } else {
        updatedFormData.KM = true;
      }
      if (!updatedFormData?.TvIcmMst?.PUR_EVAL_NAME) {
        updatedFormData.EV_NAME = false;
      } else {
        updatedFormData.EV_NAME = true;
      }
      setFormData(updatedFormData);
      back();
    } catch (error) {
      console.error("Error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };


  const back = () => {
    router.push("/autovyn/truevalue/manualmain");
  };

  const router = useRouter();


  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Purchase Enquiry View
              </div>
              <div className="flex">
                <Button size={"default"} variant={"print"} onClick={()=>history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-3">
              <label className="flex text-xs font-bold mt-1 mb-1">
                Date From
              </label>
              <DatePicker
                selected={dates.DATE_FROM || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_FROM", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <div className="col-span-3">
<label className="flex text-xs font-bold mt-1 mb-1">
                Date To
              </label>
              <DatePicker
                selected={dates.DATE_TO || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_TO", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>

            <div className="col-span-2 mt-6">
              <Button size={"default"} variant={"update"} onClick={data}>
                show
              </Button>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={onDoubleClick}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-full max-w-screen-md p-4">
          <DialogHeader>
            Update Handover Status for {selectedRowData?.MODEL_VARIANT} (
            {selectedRowData?.VEHREGNO}) on <b>{CURRENT_DATE}</b>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="flex justify-between grid grid-cols-12 gap-2">
                <div className="col-span-6">
                  <Eselect
                    disabled={formData?.disableallpurchase}
                    title="Handovered Status"
                    name="HANDOVER_STAT"
                    initialValue={dates?.HANDOVER_STAT?.toString()}
                    handleInputChange={handleDateChange}
                    option={YesNo}
                    h={9}
                  />
                </div>
                <div className="col-span-6">
                  <Ainput
                    title="To Whom Handover"
                    type="text"
                    name="HANDOVER_PERSON"
                    value={dates?.HANDOVER_PERSON}
                    handleInputChange={handleDateChange}
                  />
                </div>
                <div className="col-span-2 mt-5">
                  <Button
                    size={"default"}
                    variant={"update"}
                    onClick={() =>
                      updateLastOffer(
                        selectedRowData?.UTD,
                        dates?.HANDOVER_STAT,
                        dates?.HANDOVER_PERSON
                      )
                    }
                  >
                    Update
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
