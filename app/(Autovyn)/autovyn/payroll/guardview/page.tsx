"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";

import MediumTitle from "@/components/atoms/MediumTitle";

const Approver2 = () => {
  const columns1 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Emp. Name", accessor: "EMP_NAME" },
    {
      Header: "GatePass Type",
      accessor: "GP_TYPE",

      Cell: ({ value }) => {
        let gpTypeText = "";
        if (value === 0) {
          gpTypeText = "Personal";
        } else if (value === 1) {
          gpTypeText = "Official";
        }
        return <span>{gpTypeText}</span>;
      },
    },

    {
      Header: "Return Status",
      accessor: "RETURN_STAT",
      Cell: ({ value }) => {
        let statusText = "";
        if (value === null) {
          statusText = "Pending";
        } else if (value === 0) {
          statusText = "No";
        } else if (value === 1) {
          statusText = "YES";
        }
        return <span>{statusText}</span>;
      },
    },
    {
      Header: "Out Time",
      accessor: "ACT_OUT_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Return Time",
      accessor: "ACT_IN_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Reason", accessor: "REASON" },
    { Header: "Approved By", accessor: "APPR_1_CODE_A" },
    {
      Header: "Action",
      accessor: "act_out_time",
      Cell: ({ row }) => {
        const { ACT_OUT_TIME, RETURN_STAT, UTD, ACT_IN_TIME } = row.original;

        if (ACT_OUT_TIME === null) {
          // If act_out_time is null, show the "Out" button
          return (
            <Button
              variant={"outline"}
              onClick={() => handleOutButtonClick(UTD)}
            >
              OUT
            </Button>
          );
        } else if (
          ACT_OUT_TIME !== null &&
          ACT_IN_TIME == null &&
          RETURN_STAT === 1
        ) {
          // If act_out_time is not null and return_status is "YES", show the "In" button
          return (
            <Button
              variant={"outline"}
              onClick={() => handleInButtonClick(UTD)}
            >
              IN
            </Button>
          );
        } else {
          return null;
        }
      },
    },
  ];
  const handleInButtonClick = async (utd) => {
    console.log(utd);
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/gatePassInOut`,
        {
          params: {
            GEL_EMPCODE: user?.EMPCODE,
            TYPE: "IN",
            UTD: utd,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if ((result.status = 200)) {
        showdata();
      }
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const handleOutButtonClick = async (utd) => {
    console.log(utd);
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/gatePassInOut`,
        {
          params: {
            GEL_EMPCODE: user?.EMPCODE,
            TYPE: "OUT",
            UTD: utd,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result);
      showdata();
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [tabledata, setTabledata] = useState([]);
  const [Status, setStatus] = useState(4);

  useEffect(() => {
    showdata();
  }, [Status]);

  const handleShowButtonClick = () => {
    setStatus(4);
  };

  const HandlePendingOutbtn = async () => {
    setStatus(1);
  };

  const HandlePendingInbtn = async () => {
    setStatus(2);
  };

  const HandleCompletebtn = async () => {
    setStatus(3);
  };
  const user = useCurrentUser();
  useEffect(() => {
    showdata();
  }, []);

  const showdata = async () => {
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/getGatePassEmployeeGuard`,
        {
          params: {
            empCode: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      let dataaaaa;
      if (Status === 1) {
        dataaaaa = result.data?.Result?.filter(
          (entry) => entry.ACT_OUT_TIME === null
        );
      } else if (Status === 2) {
        dataaaaa = result.data?.Result?.filter(
          (entry) =>
            entry.ACT_OUT_TIME !== null &&
            entry.ACT_IN_TIME == null &&
            entry.RETURN_STAT === 1
        );
      } else if (Status === 3) {
        dataaaaa = result.data?.Result?.filter(
          (entry) =>
            entry.ACT_OUT_TIME !== null &&
            ((entry.RETURN_STAT === 0 && entry.ACT_IN_TIME == null) ||
              (entry.RETURN_STAT === 1 && entry.ACT_IN_TIME !== null))
        );
      } else if (Status === 4) {
        // New status value to show all data
        dataaaaa = result.data.Result;
      }

      console.log(dataaaaa, "DATTAAAAAAA");
      setTabledata(dataaaaa);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <FaUsers size={34} title="Payroll" />
                <MediumTitle text={"GATEPASS GUARD LISTING"} />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button onClick={handleShowButtonClick} variant="save">
                  Show
                </Button>
                <Button
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                <Button
                  variant={Status === 1 ? "print" : "outline"}
                  className="mt-5 ml-3"
                  onClick={HandlePendingOutbtn}
                >
                  Pending Out
                </Button>
              </div>

              <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                <Button
                  variant={Status === 2 ? "update" : "outline"}
                  className="mt-5 ml-3"
                  onClick={HandlePendingInbtn}
                >
                  Pending In
                </Button>
              </div>
              <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                <Button
                  variant={Status === 3 ? "save" : "outline"}
                  className="mt-5 ml-3"
                  onClick={HandleCompletebtn}
                >
                  Complete
                </Button>
              </div>
              <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 mt-4">
                <MediumTitle
                  text={
                    Status === 1
                      ? "Pending Out Entries"
                      : Status === 2
                      ? "Pending In Entries"
                      : Status === 3
                      ? "Complete Entries"
                      : Status === 4
                      ? "All Entries"
                      : ""
                  }
                />
              </div>
            </div>
            <DataTable
              columns={columns1}
              data={tabledata}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approver2;
