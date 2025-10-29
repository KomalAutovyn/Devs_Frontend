"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import DataTable from "./_ReportSection"; // Adjust the path according to your file structure
import Ainput from "@/components/atoms/Input";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";
const Assettype = [
  { value: 1, label: "Fixed Asset" },
  { value: 2, label: "Consumable Asset" },
];
const columns1 = [
  {
    Header: "Category",
    accessor: "Category_Name",
    width: 10,
    align: "left",
  },
  {
    Header: "Opening Stock",
    accessor: "Opening_stock",
    width: 10,
    align: "right",
  },
  {
    Header: "Purchase Stock",
    accessor: "Asset_Purchase",
    width: 10,
    align: "right",
  },
  {
    Header: "Stock Transfer In",
    accessor: "Transfe_In",
    width: 10,
    align: "right",
  },
  {
    Header: "Stock Transfer Out",
    accessor: "Transfe_Out",
    width: 10,
    align: "right",
  },
  {
    Header: "Stock Issued",
    accessor: "Asset_Issue",
    width: 10,
    align: "right",
  },
  {
    Header: "Stock Revoked",
    accessor: "Asset_Revoke",
    width: 10,
    align: "right",
  },
  {
    Header: "Stock Scrap",
    accessor: "Asset_Scrap",
    width: 10,
    align: "right",
  },
  {
    Header: "Closing Stock",
    accessor: "Closing_Stock",
    width: 10,
    align: "right",
  },
];
const StockView = () => {
  const user = useCurrentUser();
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Subcategory, setSubcategory] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [subCategoryData, setSubCategoryData] = useState([]);
  const [showsub, setshowsub] = useState(false);
  const [showasset, setshowasset] = useState(false);
  const [showCat, setshowCat] = useState(false);
  const [CategoryData, setCategoryData] = useState([]);

  const [dates, setDates] = useState({
    Asset_Category: "",
    Subcategory: "",
    Asset_Type: "",
    branch: user?.branch,
  });

  const [dateRange, setDateRange] = useDateRange();

  const [FROMDATE, setCurrentDate] = useState(
    dateRange.from ||
      new Date(new Date().setDate(1)).toISOString().substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    dateRange.to ||
      new Date(new Date().setMonth(new Date().getMonth()))
        .toISOString()
        .substring(0, 10)
  );
  const handlecurrentdate = (name, value) => {
    setCurrentDate(value); // Updates FROMDATE state
  };

  const OneMonthagodate = (name, value) => {
    setOneMonthAgo(value); // Updates TODATE state
  };

  const handleclick = async () => {
    setTabledata([]);
    await handleTabledata();
  };

  useEffect(() => {
    AddCategory();
  }, [dates.Asset_Type]);
  const AddCategory = async () => {
    setDates((prevData) => ({
      ...prevData,
      Asset_Category: null,
      Subcategory: null,
    }));
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {
          Asset_Type: dates.Asset_Type,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.data");
      setAssetcategory(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };
  const AddSubCategory = async () => {
    setDates((prevData) => ({
      ...prevData,
      Subcategory: null,
    }));

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findsub`,
        {
          Asset_Type: dates.Asset_Type,
          Category: dates.Asset_Category,
          issue: true,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.data");
      setSubcategory(result.data.Result);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  useEffect(() => {
    AddSubCategory();
  }, [dates.Asset_Category, dates.Asset_Type]);

  useEffect(() => {
    handleTabledata();
  }, []);
  const handleTabledata = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/stockview`,
        {
          loc_code: user?.branch,
          Category: dates.Asset_Category,
          SubCategory: dates.Subcategory,
          Asset_Type: dates.Asset_Type,
          dateFrom: FROMDATE,
          dateto: TODATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      if (!dates.Asset_Category && !dates.Subcategory) {
        setCategoryData(result.data.Result);
      }
      setTabledata(result.data.Result);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const Doubleclickdata = async (Category, SubCategory, SetState, setTrue) => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/stockview`,
        {
          loc_code: user?.branch,
          Category: Category,
          SubCategory: SubCategory,
          dateFrom: FROMDATE,
          dateto: TODATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data.Result, "result.data.Result");
      SetState(result.data.Result);
      setTabledata(result.data.Result);
      setTrue(true);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  const Doubleclick = async (row) => {
    if (row["Category"]) {
      await Doubleclickdata(
        row["Category"],
        row["SubCategory"],
        setSubCategoryData,
        setshowsub
      );
      console.log(row["Category"], "Category");
    } else if (row["SubCategory"]) {
      await Doubleclickdata(
        row["Category"],
        row["SubCategory"],
        setAssetcategory,
        setshowasset
      );
      console.log(row["SubCategory"], "SubCategory");
    } else if (row["Asset_ID"]) {
      console.log(row["Asset_ID"], "Asset_ID");
    }
  };
  const showSubCategory = () => {
    setshowasset(false);
    setshowsub(true);
    setTabledata(subCategoryData);
  };
  const showCategory = () => {
    setshowCat(true);
    setshowasset(false);
    setshowsub(false);
    setTabledata(CategoryData);
  };
  return (
    <div className="w-full shadow">
      <div className=" rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
              <AiOutlineAudit
                size={22}
                className="text-gray-700 dark:text-gray-300"
              />
              STOCK VIEW
            </h1>
            <Button variant={"print"} onClick={() => history.back()}>
              Back
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b items-center">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={FROMDATE}
            name="FROMDATE"
            type="date"
            title="Date From"
            handleInputChange={handlecurrentdate} // This is the correct handler for FROMDATE
          />
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={TODATE}
            name="TODATE"
            type="date"
            title="Date To"
            handleInputChange={OneMonthagodate} // This is the correct handler for TODATE
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 mt-6">
          <Button variant={"update"} onClick={handleclick}>
            Show
          </Button>
        </div>
        {showasset && (
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 mt-6">
            <Button variant={"save"} onClick={showSubCategory}>
              Go To SubCategory
            </Button>
          </div>
        )}
        {showsub && (
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 mt-6">
            <Button variant={"save"} onClick={showCategory}>
              Go To Category
            </Button>
          </div>
        )}
      </div>

      {/* <div className="grid grid-cols-12 gap-0  rounded-md p-2">
        <div className="col-span-12 xl:col-span-12 flex  ">
          <div className="w-full grid grid-cols-12 gap-x-4 mx-4 rounded-lg"> */}

      {/* <div className="md:col-span-3">
                            <SelectSearch
                                title={"Asset Type"}
                                options={Assettype}
                                name="Asset_Type"
                                selectedValue={dates.Asset_Type}
                                handleInputChange={handleDateChange}
                            />
                        </div>
                        <div className="md:col-span-3">
                            <SelectSearch
                                title={"Asset Category"}
                                options={Assetcategory}
                                name="Asset_Category"
                                selectedValue={dates.Asset_Category}
                                handleInputChange={handleDateChange}

                            />
                        </div>
                        <div className="md:col-span-3">
                            <SelectSearch
                                title={"Asset SubCategory"}
                                options={Subcategory}
                                name="Subcategory"
                                selectedValue={dates.Subcategory}
                                handleInputChange={handleDateChange}
                            />
                        </div> */}
      {/* <Button
                            className="mt-5"
                            variant={"save"}
                            onClick={handleTabledata}
                        >
                            <LuRefreshCcwDot
                                className={` ${isClicked ? "animate-spin" : ""}`}
                            />
                        </Button> */}
      {/* </div>
        </div>
      </div> */}
      <div className="grid grid-cols-12 gap-0  rounded-md">
        <div className="col-span-12 w-full ">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={Doubleclick}
          />
        </div>
      </div>
    </div>
  );
};

export default StockView;
