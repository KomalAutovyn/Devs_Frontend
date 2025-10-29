"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTag, FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselect";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";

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

const Approver2 = ({ back }) => {
  const [remark, setRemark] = useState(null);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

  const Status = [
    {
      value: "2",
      label: "Pending",
    },
    {
      value: "1",
      label: "Approved",
    },
    {
      value: "0",
      label: "Reject",
    },
  ];
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "SRNO", accessor: "UTD" },
    { Header: "Item Name", accessor: "Itemname" },
    { Header: "From Branch", accessor: "FromBranch1" },
    { Header: "Total Quantity", accessor: "TransferQty" },
    { Header: "Rate Per Item", accessor: "Amount" },
    { Header: "Total Cost", accessor: "TotalValue" },
    {
      Header: "Trf-Out Date",
      accessor: "Created_At",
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
  ];

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate() + 1;
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const [formData, setformData] = useState({
    FromBranch: user?.branch,
    ToBranch: "",
    Created_by: user?.name,
    DtlData: [],
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {

    const branches = Array.isArray(user?.branch)
    ? user.branch
    : typeof user?.branch === "string"
    ? user.branch.split(",")
    : [];

  if (branches.length > 1) {
    showSideAlert("Select only one Branch and refresh", "info");
    return;
  }

    const confirmed = await Swal.fire({
      icon: "warning",
      title: `${selectedrowdata.length} Parts to be Transferred-In`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      setIsClicked(true);
      const tran_id = selectedrowdata;
      console.log(selectedrowdata,'selectedrowdata')
      if (tran_id && Array.isArray(tran_id)) {
        tran_id.forEach((detail) => {
          formData?.DtlData.push(detail?.rowData)
        });

        // Example: Extracting all rowData into a new array
        const allRowData = tran_id.map((detail) => detail?.rowData);
        console.log(allRowData, 'Extracted rowData');
    } else {
        console.error("DtlData is missing or not an array");
    }
    console.log(formData,'hgvjhbjj')

      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Inventory/TransferStock`,
          {
            formData,
          ENTRTYPE: 4,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Items Transferred-In`,
          text: " ...",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        setIsClicked(true);
        await showdata();
      } catch (err) {
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false);
    }
  };


  const doubleclicked = (row) => {};


  useEffect(() => {
    showdata();
  }, []);
  // useEffect(() => {
  //   setformData((prev) => ({
  //     ...prev,
  //     DtlData: [selectedrowdata[0]?.rowData],
  //   }));
  // }, [selectedrowdata]);

  const showdata = async () => {
    setsellectedrowdata([]);
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/TransferInStockView`,
        {
          loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      setTabledata(result.data?.Items);
      setformData((prev) => ({
        ...prev,
        ToBranch: result.data.Items[0]?.FromBranch,
      }));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex gap-x-2 font-semibold text-base lg:text-xl capitalize items-center">
          <FaTag size={20} />
          <div>STOCK TRANSFER - IN</div>
        </div>
        <div>
          <Button
            variant="print"
            onClick={() => history.back()}
            className="rounded-lg shadow px-4"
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
          <div className="md:col-span-12">
            <DataTable
              status={2}
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Transfer"
              handleapprove={approver}
              handleRemark={handleRemark}
            />
          </div>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
