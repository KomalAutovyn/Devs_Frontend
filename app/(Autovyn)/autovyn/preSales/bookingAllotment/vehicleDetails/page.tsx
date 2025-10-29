"use client";
import React, { useEffect, useState } from "react";
import DataTable1 from "./CustomerTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useToast } from "@/components/ui/use-toast";
import DataTable from "@/components/Templates/reactTable";
import { FaClipboardCheck } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const columns1 = [
  { Header: "SRNO", accessor: "Chas_Id" },
  { Header: "Chassis No", accessor: "Chas_No" },
  { Header: "Engine No", accessor: "Eng_No" },
  { Header: "VIN No", accessor: "VIN" },
  { Header: "Ageing", accessor: "AgeingInDays" },
  {
    Header: "Purchase Date",
    accessor: "PInv_NewDate",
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
  ,
  { Header: "Model Variant", accessor: "ModelName" },
  { Header: "Model Color", accessor: "Clr_No" },
  { Header: "Branch Name", accessor: "BranchName" },
];


const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<number>(1);

  const [isClicked, setIsClicked] = useState(false);
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);

  const [formData1, setFormData1] = useState({
    Month: "",
  });
  const [AllData, setAllData] = useState([]);
  const [AllotedData, setAllotedData] = useState([]);
  const [unAllotedData, setunAllotedData] = useState([]);
  useEffect(() => {
    data();
  }, []);
  const data = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChassisReport`,
        {
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      console.log(result.data,'result.data')
      setAllData(result.data.All);
      setAllotedData(result.data.Alloted);
      setunAllotedData(result.data.UnAlloted);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    // Extract the tab number from the dataset if available, otherwise default to  1
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const handleInputChange = (name: any, value: any) => {
    setFormData1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty ">
                 <FaClipboardCheck size={30} className="" title="Presale" />
                STOCK REPORT
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="flex justify-start w-fit bg-white rounded-lg dark:bg-primary mt-2 px-1 py-0.5">
          <button
            className={`px-4 py-2 text-sm font-bold rounded uppercase ${
              activeTab === 1 ? "bg-primary  text-white" : "bg-off dark:bg-dark"
            }`}
            data-tab-number="1"
            onClick={handleTabClick}
          >
            ALL
          </button>
          <button
            className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${
              activeTab === 2
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
            }`}
            data-tab-number="2"
            onClick={handleTabClick}
          >
            Un-Alloted
          </button>
          <button
            className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${
              activeTab === 3
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
            }`}
            data-tab-number="3"
            onClick={handleTabClick}
          >
            Alloted
          </button>
        </div>
        

        <div className="">
          {activeTab === 1 && (
            <DataTable
            columns={columns1}
            data={AllData}
            height="700px"
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
          )}
          {activeTab === 2 && (
            <DataTable
              columns={columns1}
              data={unAllotedData}
              height="700px"
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          )}
          {activeTab === 3 && (
            <DataTable
              columns={columns1}
              data={AllotedData}
              height="700px"
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          )}
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};
export default Discountreport;
