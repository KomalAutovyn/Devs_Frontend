"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useDateRange } from "@/app/hooks/use-date-range";
import MediumTitle from "@/components/atoms/MediumTitle";
import FselectMulti from "@/components/atoms/Fselectmulti";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import DatePicker from "react-datepicker";
import { LuRefreshCcwDot } from "react-icons/lu";
import "react-datepicker/dist/react-datepicker.css";
import Ainput from "@/components/atoms/Input";
import { Checkbox } from "antd";
import CheckboxList from "./CheckboxList";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import ExpandableTable from "./ExpandableTable";
import { MdAccountCircle } from "react-icons/md";
import { Button } from "@/components/ui/button";
const YesNo = [
    { value: "YES", label: "YES" },
    { value: "NO", label: "NO" },
]

const columns = [
  { Header: "", accessor: "icon", disableSortBy: true }, // first column for icon
  { Header: "Group Name", accessor: "group_name" },
  // {
  //   Header: "Branch",
  //   accessor: "branchName",
  //   Cell: ({ value }) =>
  //     typeof user?.branch === "string"
  //       ? "MultiLocation"
  //       : user?.branchName,
  // },
  { Header: "Opening", accessor: "Opening" },
  { Header: "Debit", accessor: "Debit" },
  { Header: "Credit", accessor: "Credit" },
  { Header: "Closing", accessor: "Closing" },
  { Header: "A/C Type", accessor: "Type" },
];

const Page = () => {
    const user = useCurrentUser();
    const [isClicked, setIsClicked] = useState(false);
    const [selectedValues, setSelectedValues] = useState([])

    const [data, setData] = useState([])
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

    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dateRange, setDateRange] = useDateRange()
    const [dashbord, setDashboard] = useState({
        branch: user?.branch,
        DATE_FROM: dateRange.from || todayOneMonthBackDate,
        DATE_TO: dateRange.to || currentDate,
    });
    useEffect(() => {
        PreData();
    }, []);


    const [Br_Location, setBr_Location] = useState([]);
    const [Br_Segment, setBr_Segment] = useState([]);
    const [Location, setLocation] = useState([]);
    const [Branch, setBranch] = useState([]);

    const handleInputchange = (name, value) => {
        setDashboard((prev) => ({
            ...prev,
            [name]: value
        }));
    };





    const PreData = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/accounts/trailsummary`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response.data, "sldl")
            setBr_Location(response.data.br_region)
            setBr_Segment(response.data.br_segment)
            setLocation(response.data.br_location)
            setBranch(response.data.branch)
            const allBranchValues = response.data.branch.map(b => b.value); // or b.id depending on your structure
        setSelectedValues(allBranchValues);
        } catch (err) {
            setIsClicked(false);

            console.log(err);
        }
    };
    useEffect(() => {
        const afterchnage = async () => {
            if (dashbord?.Br_Location && dashbord?.Br_Segment && dashbord?.Location) {
                try {
                    const response = await axios.post(
                        `${process.env.NEXT_PUBLIC_URL}/accounts/afterchnage`,
                        {
                            Br_Location: dashbord?.Br_Location, Br_Segment: dashbord?.Br_Segment, Location: dashbord?.Location
                        },
                        {
                            headers: {
                                compcode: user?.Comp_Code,name:user?.name,
                            },
                        }
                    );
                    setBranch(response.data.branch)
                } catch (err) {
                    setIsClicked(false);

                    console.log(err);
                }
            }
        };
        afterchnage()

    }, [dashbord.Br_Location, dashbord.Br_Segment, dashbord.Location])

    const handleChange = (e) => {
        const { name, checked } = e.target
        handleInputchange(name, checked)
    }

  const handleDashboard = async () => {
  try {
    setIsClicked(true);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/accounts/get_sub_groups`,
      {
        Group_Code: 1,
        dateFrom: dashbord.DATE_FROM,
        dateto: dashbord.DATE_TO,
        loc_code: selectedValues || user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );

    setIsClicked(false);

    const tableData = response.data.data || [];
    setData(tableData);

    // Helper: round to 2 decimals
    const round = (num, decimals = 2) =>
      Number(Number(num).toFixed(decimals));

    // Aggregate totals
    const totals = tableData.reduce(
      (acc, item) => {
        acc.Opening += item.Opening || 0;
        acc.Debit   += item.Debit || 0;
        acc.Credit  += item.Credit || 0;
        acc.Closing += item.Closing || 0;
        return acc;
      },
      { Opening: 0, Debit: 0, Credit: 0, Closing: 0 }
    );

    // Apply rounding to avoid floating-point errors
    setDashboard((prev) => ({
      ...prev,
      Opening: round(totals.Opening, 2),
      Debit:   round(totals.Debit, 2),
      Credit:  round(totals.Credit, 2),
      Closing: round(totals.Closing, 2),
    }));

    console.log("Totals:", totals);
  } catch (err) {
    setIsClicked(false);
    console.log(err);
  }
};


   

    function convertValuesToThousands(obj, type) {
        const excludedKeys = ["Retail", "Exchnage_Count", "Zero_MSIL_Disc_Count", "MSIL_Disc_Count", "Consumer_Count", "Scrap_Count", "MSSF_Count", "ISLK_Count", "RMK_Count"];
        const result = {};
        // Function to format number in Indian numbering system (lakh, crore, etc.)
        function formatIndianCurrency(num) {
            let formatted = num.toString();
            const lastThree = formatted.slice(-3);
            const otherNumbers = formatted.slice(0, formatted.length - 3);

            if (otherNumbers !== "") {
                formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
            } else {
                formatted = lastThree;
            }

            return formatted;
        }

        for (const key in obj) {
            if (excludedKeys.includes(key)) {
                result[key] = obj[key]; // Skip conversion for excluded keys
            } else if ((obj[key] !== null && obj[key] !== undefined && typeof obj[key] === "number")) {
                let formattedValue;
                if (type == 0) {
                    formattedValue = (obj[key] / 1000).toFixed(0); // Convert to thousands
                } else if (type == 1) {
                    formattedValue = (obj[key] / 100).toFixed(0);
                } else {
                    formattedValue = (obj[key]).toFixed(0);
                }

                // Format the value using the Indian numbering system
                result[key] = formatIndianCurrency(Number(formattedValue));
            } else {
                result[key] = (0).toFixed(0); // Keep non-numeric values unchanged
            }
        }
        return result;
    }

   return (
  <main className="grid grid-cols-12 w-full gap-4 p-2">
    {/* Box 1 - Heading + Table */}
    <section className="col-span-12  dark:bg-primary dark:bg-opacity-10 rounded shadow-md">
      <div className="flex items-center bg-white justify-between px-6 py-2 ">
        <div className="flex items-center gap-2">
          <MdAccountCircle size={30} title="Service" className="" />
          <MediumTitle text={"Trial Balance Summary"} />
        </div>
        <Button
                                           variant={"print"}
                                           onClick={() => window.history.back()}
                                       >
                                           Back
                                       </Button>
      </div>

      {/* Table Section */}
      <div className="h-[450px] col-span-12 p-2">
        <ExpandableTable
          data={data}
          dashbord={dashbord}
           columns={columns}
          selectedValues={selectedValues}
          setIsClicked={setIsClicked}
          user={user}
          setDashboard={setDashboard} 
        />
      </div>
    </section>

    {/* Box 2 - Summary + Filters */}
    <section className="col-span-12  dark:bg-primary dark:bg-opacity-10 rounded shadow-md p-4">
      <div className="col-span-12 flex gap-x-3 ml-5 mb-4">
        {[
          { value: dashbord.Opening, title: "Opening Amount", name: "Opening" },
          { value: dashbord.Debit, title: "Debit Amount", name: "Debit" },
          { value: dashbord.Credit, title: "Credit Amount", name: "Credit" },
          { value: dashbord.Closing, title: "Closing Amount", name: "Closing" },
        ].map(({ value, title, name }) => (
          <div key={name}>
            <Ainput
              value={value}
              handleInputChange={handleInputchange}
              title={title}
              name={name}
              type="number"
              disabled
            />
          </div>
        ))}

        {[
          { label: "DATE FROM", name: "DATE_FROM", value: dashbord.DATE_FROM },
          { label: "DATE TO", name: "DATE_TO", value: dashbord.DATE_TO },
        ].map(({ label, name, value }) => (
          <div key={name}>
            <label className="flex text-xs font-bold mt-1 mb-1">{label}</label>
            <DatePicker
              selected={value}
              onChange={(date) => handleInputchange(name, date)}
              dateFormat="dd/MM/yyyy"
              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-slate-950 disabled:opacity-50"
            />
          </div>
        ))}

        <div
          className="bg-primary text-center font-bold text-white h-9 w-44 flex justify-center mt-6 rounded-md relative bg-sky-500 cursor-pointer"
          onClick={handleDashboard}
        >
          <LuRefreshCcwDot
            className={`absolute h-5 w-8 mt-2 ${isClicked ? "animate-spin" : ""}`}
          />
        </div>

        <Checkbox
          checked={dashbord.Merge_Same}
          onChange={handleChange}
          name={"Merge_Same"}
          className="dark:text-white whitespace-nowrap text-ellipsis mt-5 items-center justify-center font-medium"
        >
          Merge Same Group Name
        </Checkbox>
      </div>

      {/* Filters Row */}
      <div className="grid grid-cols-12 w-full gap-2">
        {/* Left Column - Checkboxes */}
        <div className="col-span-3  dark:bg-primary dark:bg-opacity-10 p-4 rounded shadow-md">
          <div className="grid grid-cols-1 font-medium uppercase gap-y-1 mt-2">
            {[
              { key: "Show_Ageing", label: "Show Ageing" },
              { key: "OpBal", label: "Show with Op. Bal" },
              { key: "ShowLedgers", label: "Show Ledgers Under Selected Group" },
              { key: "Remove", label: "Remove 0 Clr. Bal. Entries" },
              { key: "NonTransaction", label: "Remove Non Transaction Entries" },
            ].map(({ key, label }) => (
              <Checkbox
                key={key}
                checked={dashbord[key]}
                onChange={handleChange}
                name={key}
                className="dark:text-white"
              >
                {label}
              </Checkbox>
            ))}
          </div>
        </div>

        {/* Middle Column - Dropdowns */}
        <div className="col-span-6  dark:bg-primary dark:bg-opacity-10 p-4 rounded shadow-md">
          <div className="grid grid-cols-2 gap-y-2">
            {[
              { label: "Memorandum Voucher", name: "MemorendumVoucher", options: YesNo },
              { label: "Region", name: "Br_Location", options: Br_Location, isMulti: true },
              { label: "Segment", name: "Br_Segment", options: Br_Segment, isMulti: true },
              { label: "Location", name: "Location", options: Location, isMulti: true },
            ].map(({ label, name, options, isMulti }) => (
              <div key={name} className="flex items-center gap-x-2 col-span-1">
                <label className="w-1/3 text-sm font-semibold text-gray-700 dark:text-white">
                  {label}
                </label>
                <div className="w-2/3">
                  <SelectSearch
                    selectedValue={dashbord[name]?.toString()}
                    className=" bg-white"
                    name={name}
                    options={options}
                    handleInputChange={handleInputchange}
                    setFirst={true}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Checkbox List */}
        <div className="col-span-3  dark:bg-primary dark:bg-opacity-10 p-4 rounded shadow-md">
          <CheckboxList
            options={Branch}
            selected={selectedValues}
            setSelected={setSelectedValues}
          />
        </div>
      </div>
    </section>

    <HashloaderComponent isLoading={isClicked} />
  </main>
);

};

export default Page;
