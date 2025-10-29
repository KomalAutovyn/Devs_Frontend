"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import AinputDate from "@/components/atoms/dateInput";
import { Car, BadgeCheck, Wallet } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IoReturnDownBack } from "react-icons/io5";
import { useToast } from "@/components/ui/use-toast";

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

const columns1 = [
  {
    Header: "SRNo.",
    accessor: "UTD",
    width: 10,
  },
  {
    Header: "Request Date",
    accessor: "Req_NewDate",
    width: 10,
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
  {
    Header: "Employee Name",
    accessor: "EMP_NAME",
    width: 10,
  },
  {
    Header: "Department Type",
    accessor: "Department_Type",
    width: 10,
  },
  {
    Header: "GP Type",
    accessor: "GP_TYPE",
    width: 10,
  },
  {
    Header: "Customer Name",
    accessor: "CUSTOMER_NAME",
    width: 10,
  },
  {
    Header: "Customer Mobile",
    accessor: "CUSTOMER_MOBILE",
    width: 10,
  },
  {
    Header: "Driver Name",
    accessor: "driver_name",
    width: 10,
  },
  {
    Header: "Veh Reg No.",
    accessor: "VEH_REG",
    width: 10,
  },
  {
    Header: "Model Name",
    accessor: "Model_Name",
    width: 10,
  },
  {
    Header: "Fuel Amount",
    accessor: "Amount",
    width: 10,
  },
  {
    Header: "Fuel Quantity",
    accessor: "Quantity",
    width: 10,
  },
  {
    Header: "Out Time",
    accessor: "ACT_OUT_TIME",
    width: 10,
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value
      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid
      const hours = dateObj.getUTCHours().toString().padStart(2, "0");
      const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
      const formattedTime = `${hours}:${minutes}`;
      return formattedTime;
    },
  },
  {
    Header: "Last Km",
    accessor: "LAST_KM",
    width: 10,
  },
  {
    Header: "IN Time",
    accessor: "ACT_IN_TIME",
    width: 10,
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value
      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid
      const hours = dateObj.getUTCHours().toString().padStart(2, "0");
      const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
      const formattedTime = `${hours}:${minutes}`;
      return formattedTime;
    },
  },
  {
    Header: "Final Km",
    accessor: "KM",
    width: 10,
  },
  {
    Header: "Remark",
    accessor: "REMARK",
    width: 10,
  },
  { Header: "FromBranch", accessor: "From_Loc" },
  {
    Header: "ToBranch",
    accessor: "InterBranch_Loc",
    width: 10,
  },
];

type UserDetails = {
  UTD: number | null;
  EmpCode: string | null;
  CUSTOMER_NAME: string | null;
  CUSTOMER_MOBILE: number | null;
  Model_Name: string | null;
  driver_name: string | null;
  LAST_KM: number | 0;
  KM: number | 0;
  VEH_REG: number | null;
  ACT_OUT_TIME: number | null;
  OUT_TIME: number | null;
  ACT_IN_TIME: number | null;
  IN_TIME: number | null;
  InterBranch_Loc: number | null;
  From_Loc: number | null;
};

type APR_KM = {
  UTD: number | null;
  LAST_KM: number | null;
  KM: number | null;
};

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [isClicked, setIsClicked] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [status, setStatus] = useState(1);
  const [Filter, setFilter] = useState([]);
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
  const [Aprkm, setAprkm] = useState<APR_KM>({
    UTD: null,
    LAST_KM: null,
    KM: null,
  });
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    status: 1,
  });
  const [tabledata, setTabledata] = useState([]);
  const [userData, setUserdata] = useState<UserDetails>({
    UTD: null,
    CUSTOMER_NAME: null,
    CUSTOMER_MOBILE: null,
    Model_Name: null,
    driver_name: null,
    LAST_KM: null,
    KM: null,
    VEH_REG: null,
    EmpCode: user?.EMPCODE,
    ACT_OUT_TIME: null,
    OUT_TIME: null,
    ACT_IN_TIME: null,
    IN_TIME: null,
    Out_Image: null,
    In_Image: null,
    InterBranch_Loc: null,
    From_Loc: null,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const Statusop = [
    { value: 1, label: "Out" },
    { value: 2, label: "In" },
  ];
  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/UpdateInOutView`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data.Result);
      console.log(result?.data.Result, status, "status");
      setFilter(filterData(result?.data.Result, status));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  function filterData(dataArray, status) {
    console.log(dataArray, status, "dataarray");
    if (status == "1") {
      return dataArray.filter(
        (item) => item.ACT_OUT_TIME != null && item.ACT_IN_TIME == null
      );
    } else if (status == "2") {
      return dataArray.filter(
        (item) => item.ACT_OUT_TIME != null && item.ACT_IN_TIME != null
      );
    }
  }

  const handleselectchange = (name: string, value: number) => {
    console.log(value, "komalnuwal");
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  const handleRowDoubleClick = (row) => {
    console.log(row, "row");
    // setRowData(row);
    setAprkm([]);
    setUserdata(row);
    setIsDialogOpen(true);
  };

  function handleInputChange1(name: any, value: any) {
    setAprkm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const UpdateLastKm = async (utd, VEH_REG) => {
    if (parseFloat(Aprkm.LAST_KM) > parseFloat(userData.LAST_KM) + 1000) {
      toast({
        title: "Error",
        description: `Update Final KM should not be more than ${
          userData.KM + 1000
        }`,
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/UpdateLastKm`,
        {
          TYPE: "OUT",
          utd: utd,
          LAST_KM: Aprkm.LAST_KM,
          VEH_REG: VEH_REG,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      await data();
      setIsDialogOpen(false);
      window.location.reload();
    } catch (error) {
      showSideAlert(`${error.response.data.Message}`, "warning");
      return;
    }
  };

  const UpdateFinalKm = async (utd, VEH_REG) => {
    if (userData.LAST_KM > userData.KM) {
      setIsDialogOpen(false);
      Swal.fire({
        icon: "info",
        title: "Final KM cannot be Less than Last KM",
      });
      return;
    }
    if (parseFloat(Aprkm.KM) > parseFloat(userData.KM) + 1000) {
      toast({
        title: "Error",
        description: `Update Final KM should not be more than ${
          userData.KM + 1000
        }`,
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/UpdateLastKm`,
        {
          TYPE: "IN",
          utd: utd,
          KM: Aprkm.KM,
          VEH_REG: VEH_REG,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      await data();
      setIsDialogOpen(false);
      window.location.reload();
    } catch (error) {
      showSideAlert(`${error.response.data.Message}`, "warning");
      return;
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Car size={34} title="Payroll" />
                <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  UPDATE IN/OUT KM
                </div>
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
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Statusop}
              name="status"
              handleInputChange={handleselectchange}
              selectedValue={status.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-3 font-semibold text-exit">
            No. of Entries: {Filter.length}
          </div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={Filter}
                selectValue="UTD"
                onRowDoubleClick={handleRowDoubleClick}
                filterPosition="FilterData"
                numericFilterColumns={[]}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-[400px]-md xs:h-[300px] dark:bg-dark">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color dark:bg-input" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg gap-4 h-full p-4">
                  {/* Adjusting input and button layouts for alignment */}
                  <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-4 flex flex-col items-center space-y-4">
                    {!userData.ACT_IN_TIME && userData.ACT_OUT_TIME && (
                      <div className="">
                        <div>
                          <Ainput
                            title="Previous Last KM"
                            name="LAST_KM"
                            value={userData.LAST_KM}
                            handleInputChange={handleInputChange1}
                            disabled
                            className="font-bold border "
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <div>
                            <Ainput
                              title="Update Last KM"
                              name="LAST_KM"
                              value={Aprkm.LAST_KM}
                              handleInputChange={handleInputChange1}
                            />
                          </div>
                          <Button
                            className="mt-5"
                            variant={"update"}
                            onClick={() =>
                              UpdateLastKm(userData.UTD, userData.VEH_REG)
                            }
                          >
                            UPDATE
                          </Button>
                        </div>
                      </div>
                    )}
                    {userData.ACT_IN_TIME && userData.ACT_OUT_TIME && (
                      <div className="">
                        <div>
                          <Ainput
                            title="Previous Final KM"
                            name="KM"
                            value={userData.KM}
                            handleInputChange={handleInputChange1}
                            disabled
                            className="font-bold border "
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <div>
                            <Ainput
                              title="Update Final KM"
                              name="KM"
                              value={Aprkm.KM}
                              handleInputChange={handleInputChange1}
                            />
                          </div>
                          <Button
                            className="mt-5"
                            variant={"update"}
                            onClick={() =>
                              UpdateFinalKm(userData.UTD, userData.VEH_REG)
                            }
                          >
                            UPDATE
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
