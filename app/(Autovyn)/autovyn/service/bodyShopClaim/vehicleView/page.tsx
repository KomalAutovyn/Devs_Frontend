"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";
import { FaTools } from "react-icons/fa";

const columns = [
  { Header: "JOBCARD NO", accessor: "JOB_CARD_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "GP DATE", accessor: "GP_NewDate" },
  { Header: "Chassis No.", accessor: "CHASS_NO" },
  { Header: "Engine No.", accessor: "ENG_NO" },
  { Header: "Model variant", accessor: "ModlName" },
  { Header: "customer Name", accessor: "CUST_NAME" },
  { Header: "Mobile No.", accessor: "MOBILE" },
  { Header: "Service Advisor", accessor: "SERV_ADV" },
  { Header: "Claim No", accessor: "CLAIM_NO" },
  { Header: "Surveyor", accessor: "SURV_NAME" },
  { Header: "BI Invoice", accessor: "BI_INV" },
  { Header: "BR Invoice", accessor: "BR_INV" },
];

const Table4 = () => {
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();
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
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
  });

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopViewTable`,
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
      setTabledata(result.data.BscData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  const router = useRouter();
  const onDoubleClick = async (row) => {
    router.push(`/autovyn/service/bodyShopClaim?UTD=${row.UTD}`);
  };

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">Vehicle Entry View</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div
            className="grid grid-cols-12 md:grid-cols-12 gap-1"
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

            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={data}>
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
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table4;
