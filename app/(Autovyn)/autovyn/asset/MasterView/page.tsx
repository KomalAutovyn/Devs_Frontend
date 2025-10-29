"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "../Reports/_reportsection";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";


function showSideAlert(message, type) {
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


const columns1 = [
  {
    Header: "Request Id",
    accessor: "utd",
    width: 10,
  },
  {
    Header: "Asset Name",
    accessor: "name",
    width: 10,
  },
  {
    Header: "Asset Type",
    accessor: "Asset_Type",
    width: 10,
  },
  {
    Header: "Category",
    accessor: "CategoryName",
    width: 10,
  },
  {
    Header: "Subcategory",
    accessor: "SubCategoryName",
    width: 10,
  },
  {
    Header: "Location",
    accessor: "Location",
    width: 10,
  },
  {
    Header: "Model",
    accessor: "Model",
    width: 10,
  },
  {
    Header: "Description",
    accessor: "Description",
    width: 10,
  },
  // {
  //   Header: "Purchase Date",
  //   accessor: "Purchase_Date",
  //   width: 10,
  //   Cell: ({ value }) => {
  //     if (!value) return ""; // Check for null or undefined value and return empty string

  //     const dateObj = new Date(value);

  //     if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

  //     const day = dateObj.getDate();
  //     const month = dateObj.toLocaleString("default", { month: "long" });
  //     const year = dateObj.getFullYear();
  //     const formattedDate = `${day} ${month} ${year}`;

  //     return formattedDate;
  //   },
  // },
  // {
  //   Header: "Purchase Value",
  //   accessor: "Purchase_value",
  //   width: 10,
  //   Cell: ({ value }) => {
  //     if (!value) return ""; // Check for null or undefined value and return empty string

  //     const dateObj = new Date(value);

  //     if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

  //     const day = dateObj.getDate();
  //     const month = dateObj.toLocaleString("default", { month: "long" });
  //     const year = dateObj.getFullYear();
  //     const formattedDate = `${day} ${month} ${year}`;

  //     return formattedDate;
  //   },
  // },
  {
    Header: "Quantity",
    accessor: "qty",
    width: 10,
  },
 {
    Header: "Life Span",
    accessor: "Life_Span",
    width: 10,
  },
];


const Assettype = [
  { value: 1, label: "Fixed Asset" },
  { value: 2, label: "Consumable Asset" },
]

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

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
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Subcategory, setSubcategory] = useState([]);
  const [branch, setBranch] = useState([]);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Asset_Category: "",
    Subcategory: "",
    Asset_Type: "",
    branch: user?.branch,
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    data();
    api();
  }, [])

  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetMasterView`,
        {
          loc_code: user?.branch,
          Category: dates.Asset_Category,
          SubCategory: dates.Subcategory,
          Asset_Type: dates.Asset_Type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data.Result);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const reset = () => {
    setDates((prev) => ({
      ...prev,
      Asset_Category: null,
      Subcategory: null,
      Asset_Type: null
    }));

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
          Asset_Type: dates.Asset_Type
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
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
          issue: true
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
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

  const router = useRouter()
  const Doubleclick = async (row) => {
    console.log(row, "row")

    router.push(
      `/autovyn/asset/assetview?product=${row?.utd}&category=${row.Category}`
    );
  }

  const Doubleclick1 = async () => {

    if (!dates.Asset_Type || !dates.Asset_Category || !dates.Subcategory) {
      showSideAlert("Please Select Asset Type and Asset Category And Asset SubCategory", "Oops...");
      return
    }
    router.push(
      `/autovyn/asset/assetview?subcategory=${dates.Subcategory}&category=${dates.Asset_Category}`
    );
  }


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                ASSET MASTER VIEW
              </div>
              <div className="flex gap-x-5 ">
                <Button onClick={Doubleclick1} variant={"outline"} className="ml-2">
                  Create New
                </Button>
                <Button
                  variant={"print"}
                  onClick={() => window.history.back()}
                >
                  BACK
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          {/* <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div> */}
          <div className="md:col-span-2">
            <SelectSearch
              title={"Asset Type"}
              options={Assettype}
              name="Asset_Type"
              selectedValue={dates.Asset_Type}
              handleInputChange={handleDateChange}

            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title={"Asset Category"}
              options={Assetcategory}
              name="Asset_Category"
              selectedValue={dates.Asset_Category}
              handleInputChange={handleDateChange}

            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title={"Asset SubCategory"}
              options={Subcategory}
              name="Subcategory"
              selectedValue={dates.Subcategory}
              handleInputChange={handleDateChange}

            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className=" mt-5 flex gap-x-5">
            <Button onClick={data} variant={"update"} className="ml-2">
              show
            </Button>
            <Button onClick={reset} variant={"save"}>
              Reset
            </Button>
          </div>


          <div className="md:col-span-3"></div>
          <div className="font-bold  text-sm ml-3">
            TOTAL ASSETS: {tabledata.length}
          </div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={Doubleclick}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
