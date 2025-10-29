"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import Eselect from "@/components/atoms/Eselect";
import { FaClipboardCheck } from "react-icons/fa";

const columns = [
  {
    Header: "Date",
    accessor: "Action_Date",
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
  { Header: "Done By", accessor: "Action_By" },
  { Header: "Remark", accessor: "Remarks" },
  { Header: "Booking ID", accessor: "Booking_ID" },
  { Header: "Action", accessor: "Action_Type" },
];
const Table1 = () => {
  const user = useCurrentUser();
  const [formData, setFormData] = useState({
    CHAS_ID: "",
  });
  const [Chassis, setChassis] = useState([]);
  const [tabledata, settabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleinput = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChassisMaster`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setChassis(result.data.All);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const data1 = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChassisWiseActions`,
        {
          CHAS_ID: formData.CHAS_ID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      settabledata(result.data.Chassis);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    data();
  }, []);
  useEffect(() => {
    data1();
  }, [formData.CHAS_ID !== ""]);

  const onDoubleClick = async (row) => {
    console.log(row);
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                 <FaClipboardCheck size={30} className="" title="Presale" />
                Chassis Wise Actions
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 mb-2">
            <div className="lg:col-span-3 md:col-span-6 col-span-12 mb-2">
              <Eselect
                title="Chassis"
                name="CHAS_ID"
                handleInputChange={handleinput}
                option={Chassis}
                initialValue={formData.CHAS_ID?.toString()}
                h={9}
              />
            </div>
            <div className="col-sp-an-3"></div>
          </div>
          <div className="">
            <DataTable
              columns={columns}
              data={tabledata}
              onRowDoubleClick={onDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
