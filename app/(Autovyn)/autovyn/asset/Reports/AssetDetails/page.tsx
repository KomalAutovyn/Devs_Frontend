"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "../_reportsection";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import Fselect from "@/components/atoms/Fselect";
import { AiOutlineAudit } from "react-icons/ai";

const columns1 = [
  {
    Header: "Asset Name",
    accessor: "Asset_Name",
    width: 10,
  },
  {
    Header: "Transaction Type",
    accessor: "Tran_Type",
    width: 10,
  },
  {
    Header: "Category",
    accessor: "Category_Name",
    width: 10,
  },
  {
    Header: "Subcategory",
    accessor: "SubCategory_Name",
    width: 10,
  },
  {
    Header: "Quantity",
    accessor: "Quantity",
    width: 10,
  },
  {
    Header: "Source Location",
    accessor: "Source_Location",
    width: 10,
  },
  {
    Header: "Issued To",
    accessor: "Issued_To",
    width: 10,
  },
  {
    Header: "Issue Date",
    accessor: "IssueDate",
    width: 10,
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      return `${day} ${month} ${year}`
    },
  },
  {
    Header: "Revoke Reason",
    accessor: "Revoke_Reason",
    width: 10,
  },
  {
    Header: "Revoke Date",
    accessor: "RevokeDate",
    width: 10,
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      return `${day} ${month} ${year}`
    },
  },
  {
    Header: "Created By",
    accessor: "Created_by",
    width: 10,
  },
  {
    Header: "Created At",
    accessor: "Created_At",
    width: 10,
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      return `${day} ${month} ${year}`
    },
  },
];


const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Subcategory, setSubcategory] = useState([]);
  const [Product, setProduct] = useState([]);
  const [dates, setDates] = useState({
    Asset_Category: "",
    Subcategory: "",
    product: "",
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetWiseReport`,
        {
          loc_code: user?.branch,
          Category: dates.Asset_Category,
          SubCategory: dates.Subcategory,
          product: dates.product,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data);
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
      product: null,
    }));

  };


  useEffect(() => {
    AddCategory();
    data()
  }, []);
  const AddCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {},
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
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findsub`,
        {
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
  const AddAsset = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FindAsset`,
        {
          Subcategory: dates.Subcategory,
          Location: user?.branch
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      console.log(result.data, ".data");
      setProduct(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  useEffect(() => {
    AddSubCategory();
  }, [dates.Asset_Category]);

  useEffect(() => {
    AddAsset();
  }, [dates.Subcategory]);


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                ASSET WISE REPORT
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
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
              title={"Asset Product"}
              options={Product}
              name="product"
              selectedValue={dates.product}
              handleInputChange={handleDateChange}

            />
          </div>

          <div className=" mt-6 flex gap-x-2">
            <Button onClick={data} variant={"update"} className="ml-2">
              show
            </Button>
            <Button onClick={reset} variant={"save"}>
              Reset
            </Button>
          </div>


          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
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
