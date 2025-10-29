"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/approvertableonlyonecheck";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";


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
      Header: "Return Status", accessor: "RETURN_STAT",
      Cell: ({ value }) => {
        let RETURN_STAT = "";
        if (value === 1) {
          RETURN_STAT = "YES";
        } else if (value === 0) {
          RETURN_STAT = 'NO';
        }
        return <span>{RETURN_STAT}</span>;
      },
    },
    {
      Header: "Out Time",
      accessor: "OUT_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split('T')[1].slice(0,5)
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Return Time",
      accessor: "IN_TIME",
      Cell: ({ value }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split('T')[1].slice(0,5)
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Reason", accessor: "REASON" },
    {
      Header: "Status",
      accessor: "FINAL_STAT",
      Cell: ({ value }) => {
        let statusText = "";
        if (value === null) {
          statusText = "Pending";
        } else if (value === "N") {
          statusText = "Reject";
        } else if (value === "Y") {
          statusText = "Approve";
        }
        return <span>{statusText}</span>;
      },
    },
  ];
  const user = useCurrentUser();

  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {
    try {
      console.log(selectedrowdata)
      const utd = selectedrowdata.map((item) => item.id);

      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/approveGatePass`,
        {
          params: {
            RPA_Managercode: user?.EMPCODE,
            APPROVE: "Y",
            UTD: utd,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if ((result.status = 200)) {
        showdata();
        setsellectedrowdata([]);
        setCheck(false);
      }
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const reject = async () => {
    try {
      const utd = selectedrowdata.map((item) => item.id);
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/approveGatePass`,
        {
          params: {
            RPA_Managercode: user?.EMPCODE,
            APPROVE: "N",
            UTD: utd,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if ((result.status = 200)) {
        showdata();
        setsellectedrowdata([]);
        setCheck(false);
      }
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    showdata();
  }, [1]);

  const showdata = async () => {
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/Mobile/getGatePassEmployee`,
        {
          params: {
            MANAGER_CODE: user?.EMPCODE,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if ((result.status = 200)) {

        if (result.data.Result?.length)
          showSideAlert("Pending request.", "success");
        else
          showSideAlert("No Pending request.", "success");

        setTabledata(result.data.Result);

      }
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text="APPROVER GRID" />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button onClick={showdata} variant={"save"}>
                  Show
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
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
            <DataTable
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="350px"
              texta="Approve"
              textr="Reject"
              showRejectButton={true}
              handlereject={reject}
              handleapprove={approver}
              onlyOnecheck={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Approver2;
