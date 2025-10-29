"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "./_approverTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { useRouter } from "next/navigation";
import { FaPrint, FaClipboard, FaTruck } from "react-icons/fa";
import { AiOutlineAudit } from "react-icons/ai";
import { useToast } from "@/components/ui/use-toast";

const columns1 = [
  {
    Header: "Id",
    accessor: "utd",
    width: 10,
  },
  {
    Header: "AssetCode",
    accessor: "assetcode",
    width: 10,
  },
  {
    Header: "Asset Name",
    accessor: "name",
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
    Header: "Description",
    accessor: "Description",
    width: 10,
  },
  {
    Header: "Available",
    accessor: "Available",
    width: 10,
    align: "right",
  },
  {
    Header: "Location",
    accessor: "location_code",
    width: 10,
  },
];

const PrintQrPage = ({ selectedrowdata }) => {
  return (
    <div id="print-section" className="hidden">
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {selectedrowdata.map((item, index) => (
          <div
            key={index}
            style={{
              textAlign: "center",
              margin: "10px",
              padding: "10px",
              border: "2px solid #000", // Add a border here
              borderRadius: "10px", // Optional: adds rounded corners
              width: "140px", // Optional: ensures uniform size
              height: "160px", // Optional: ensures uniform size
            }}
          >
            <img
              src={item.rowData.QRCode}
              alt={`${item.rowData.assetcode} QR Code`}
              style={{ width: "100px", height: "100px" }}
            />
            <div>{item.rowData.assetcode}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
const Discountreport = () => {
  const user = useCurrentUser();
  const router = useRouter();
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);
  const { toast } = useToast();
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
  useEffect(() => {
    data();
    api();
  }, []);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Subcategory, setSubcategory] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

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
            compcode: user?.Comp_Code,
            name: user?.name,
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

  useEffect(() => {
    AddCategory();
  }, []);
  const AddCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {},
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setAssetcategory(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };
  useEffect(() => {
    AddSubCategory();
  }, [dates.Asset_Category]);

  const AddSubCategory = async () => {
    setDates((prevData) => ({
      ...prevData,
      Subcategory: null,
    }));
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findsub`,
        {
          Category: dates.Asset_Category ? dates.Asset_Category : null,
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

  const data = async () => {
    setIsClicked(true);
    setsellectedrowdata([]);
    setCheck(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AllAssetview`,
        {
          loc_code: user?.branch,
          Category: dates.Asset_Category,
          SubCategory: dates.Subcategory,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setTabledata(result.data.Result);
      setIsClicked(false);
      setsellectedrowdata([]);
      setCheck(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };
  const remove = () => {
    setDates((prevData) => ({
      ...prevData,
      Subcategory: null,
      Asset_Category: null,
    }));
  };

  const Doubleclick = async (row) => {
    router.push(
      `/autovyn/asset/assetview?product=${row?.utd}&category=${row.Category}`
    );
  };
  const printQr = () => {
    const printContent = document.getElementById("print-section").innerHTML;
    const newWindow = window.open("", "", "height=800,width=800");
    newWindow.document.write(
      "<html><head><title>Print QR Codes</title></head>"
    );
    newWindow.document.write("<body>" + printContent + "</body></html>");
    newWindow.document.close();
    newWindow.print();
  };
  const AssignAsset = () => {
    const ids = selectedrowdata.map((item) => item.id);
console.log(ids.length,'ids.length')
    if (ids.length === 0) {
      toast({
        title: `No valid asset IDs found for assignment`,
        variant: "destructive",
      });
      return;
    }

    window.open(
      `${process.env.NEXT_PUBLIC_URL_FRONTEND}/autovyn/asset/assetissue/DirectAssetIssue?Assets=${ids}`,
      "_blank"
    );
  };
  const TransferAssets = () => {
    const ids = selectedrowdata.map((item) => item.id);

    if (ids.length === 0) {
      toast({
        title: `No valid asset IDs found for assignment`,
        variant: "destructive",
      });
      return;
    }

    window.open(
      `${process.env.NEXT_PUBLIC_URL_FRONTEND}/autovyn/asset/branchtransfer/Assettransfer?Assets=${ids}`,
      "_blank"
    );
  };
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
                ASSET MASTER VIEW
              </div>
              <div className="flex gap-x-5">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-12 gap-2 mt-2">
          <div className="px-6 py-1">
            <div className="grid grid-cols-12">
              <div className="col-span-12 lg:col-span-4 flex gap-x-2">
                <Button variant={"print"} onClick={printQr} className="px-4 py-6">
                  <FaPrint className="mr-2" /> Print Qr
                </Button>

                <Button variant={"update"} onClick={AssignAsset} className="px-4 py-6">
                  <FaClipboard className="mr-2" /> Assign Assets
                </Button>

                <Button variant={"save"} onClick={TransferAssets} className="px-4 py-6">
                  <FaTruck className="mr-2" /> Transfer Assets
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-12 justify-end">
              <div className="col-span-12 lg:col-span-6"></div>
              <div className="col-span-12 lg:col-span-6 flex gap-x-2">
                <SelectSearch
                  title={"filter by  Category"}
                  options={Assetcategory}
                  name="Asset_Category"
                  selectedValue={dates.Asset_Category}
                  handleInputChange={handleDateChange}
                />
                <SelectSearch
                  title={"filter by SubCategory"}
                  options={Subcategory}
                  name="Subcategory"
                  selectedValue={dates.Subcategory}
                  handleInputChange={handleDateChange}
                />
                <Button variant={"outline"} className="mt-6" onClick={data}>
                  Show
                </Button>
                <Button variant={"print"} className="mt-6" onClick={remove}>
                  Remove Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="md:col-span-12">
            <DataTable
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={Doubleclick}
              selectValue={"utd"}
              check={check}
              setsellectedrowdata={setsellectedrowdata}
            />
          </div>
        </div>
      </div>
      <PrintQrPage selectedrowdata={selectedrowdata} />
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
