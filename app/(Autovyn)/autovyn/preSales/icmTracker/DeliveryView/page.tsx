"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";

const columns1 = [
  { Header: "Sr No.", accessor: "UTD" },
  { Header: "Customer Name", accessor: "CUST_NAME" },
  { Header: "Customer Mobile No", accessor: "CUST_MOB" },
  { Header: "Model Variant", accessor: "MODEL_VAR" },
  { Header: "Model Colour", accessor: "MODEL_COL" },
  { Header: "Expected Delivery Date", accessor: "ExpDelvDate" },
  {
    Header: "Expected Down Payment",
    accessor: "EXP_DOWN_PYMT",
    align: "right",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
  },
  { Header: "Entry Created By", accessor: "Created_by" },
];

const Team1 = () => {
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

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [fromData, setFromData] = useState({
    DATE_FROM: currentDate,
    DATE_TO: currentDate,
    DSE_CODE: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [Dse, setDse] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/DeliveryRegister`,
        {
          multi_loc: user?.branch,
          fromData: fromData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "result");
      if (result.data.status == false) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Request",
          text: result.data.Message,
        });
      } else {
        setTabledata(result.data.BscData);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };
  const MasterData = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/FindMastericmTracker`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "resultresultresult");
      setDse(result.data.data.DseList[0]);
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    MasterData();
  }, []);

  const handleBack = () => {
    history.back();
  };

  return (
    <div>
      <div className="shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
        <div className="md:col-span-12 gap-2 ">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaClipboardCheck size={34} className="" title="Presale" />
                <div className="ml-4">Delivery view</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-12 md:grid-cols-12 gap-1 "
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={fromData.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Eselect
              title="Rm/Srm"
              name="DSE_CODE"
              initialValue={fromData.DSE_CODE?.toString()}
              handleInputChange={handleDateChange}
              option={Dse}
              h={9}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={Tabledata}>
              show
            </Button>
          </div>
        </div>

        <div className="md:col-span-12">
          <DataTable
            columns={columns1}
            data={tabledata}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>

        <HashloaderComponent isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Team1;
