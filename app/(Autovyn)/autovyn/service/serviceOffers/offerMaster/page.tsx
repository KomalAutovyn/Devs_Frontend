"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { EButton } from "@/components/atoms/Ebutton";
import { useRouter } from "next/navigation";
import { Fa2, FaCartFlatbed, FaTableList } from "react-icons/fa6";
import { FaForumbee, FaPeopleCarry, FaTools } from "react-icons/fa";
import { FlagOff } from "lucide-react";
import TableComponent from "@/components/atoms/DynamicTable";
import XsTitle from "@/components/atoms/xsTitle";

const columns1 = [
  { Header: "Id", accessor: "UTD" },
  { Header: "Month", accessor: "Month" },
  { Header: "Offer Name", accessor: "OfferName" },
  { Header: "Offer", accessor: "OfferLabel" },
  { Header: "Offer On", accessor: "OfferOn" },
  { Header: "Value", accessor: "OfferValue", align: "right" },
  { Header: "Weightage(%)", accessor: "Weightage", align: "right" },
  { Header: "Min. Inv. Amt.", accessor: "MIN_INV_AMT", align: "right" },
];

const monthsArray = [
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
];
const OfferOn = [
  { label: "Parts", value: "Parts" },
  { label: "Labour", value: "Labour" },
  { label: "Oil", value: "Oil" },
  { label: "MGA", value: "MGA" },
  { label: "EW", value: "EW" },
];
const columnsShow = ["T&C Description"];
const columns = ["TC_DESC"];
const constraints = {
  TC_DESC: { type: "TEXT", required: true },
};
export default function budgetiong() {
  const user = useCurrentUser();
  const router = useRouter();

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
  const [showadd, setShowadd] = useState(false);
  const [showupdate, setShowUpdate] = useState(true);
  const [ValueFlag, setValueFlag] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [Offers, setOffers] = useState([]);
  const [tableData, setTableData] = useState([{}]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    Month: "",
    DateFrom: "",
    DateUpto: "",
    OfferName: "",
    Offers: "",
    OfferValue: null,
    Weightage: "",
    MIN_INV_AMT: "",
    OfferOn: "",
    UTD: "",
    Created_by: user?.name,
    LOC_CODE: user?.branch,
    TcData: [],
  });

  useEffect(() => {
    fetchMaster();
    setFormData((prevData) => ({
      ...prevData,
      TcData: tableData,
    }));
  }, [tableData]);
  useEffect(() => {
    fetchMaster();
  }, []);

  const fetchMaster = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FindMaster`,
        null,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const offers = response.data.data.Offer;
      const additionalOffers = [
        { value: "9999", label: "Amount" },
        { value: "9998", label: "Percentage" },
      ];
      const combinedOffers = [...additionalOffers, ...offers];
      setOffers(combinedOffers);
    } catch (error) {
      console.log(error, "error");
    }
  };

  useEffect(() => {
    if (formData.Offers === "9999" || formData.Offers === "9998") {
      setValueFlag(true);
    } else {
      setValueFlag(false);
    }
  }, [formData.Offers]);

  useEffect(() => {
    if (formData.Month) {
      viweData();
    }
  }, [formData.Month]);

  const viweData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/OffersView`,
        { Month: formData.Month },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      setTabledata(response.data.data);
      // setTableData(response.data.data.x);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (name: any, value: any) => {
    if (name === "Month") {
      const selectedMonth = parseInt(value);
      const currentYear = new Date().getFullYear();
      const firstDay = new Date(currentYear, selectedMonth - 1, 1);
      const lastDay = new Date(currentYear, selectedMonth, 0);

      const formatDate = (date) => {
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();
        return `${year}-${month}-${day}`;
      };

      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
        DateFrom: formatDate(firstDay),
        DateUpto: formatDate(lastDay),
        TcData: tableData,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
        TcData: tableData,
      }));
    }
  };

  const AddDataTable = async () => {
    const hasEmptyRow = tableData.some(
      (row) => !row.TC_DESC || row.TC_DESC.trim() === ""
    );
  
    if (hasEmptyRow) {
      showSideAlert(
        "Please fill all required fields in every row before saving.",
        "error"
      );
      return; // stop save
    }
  
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/insertData`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
  
      if (response.data.success) {
        Swal.fire({
          icon: "success",
          title: "Saved!",
          text: "Your data has been saved successfully.",
          timer: 2000,
          showConfirmButton: false,
        });
  
        viweData();
        ResetData();
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: response.data.Message || "Something went wrong while saving.",
        });
      }
    } catch (error) {
      console.error("Error saving data:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An unexpected error occurred while saving data.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onRowDoubleClick = (row: any) => {
    console.log(row, "row");
    setFormData({
      Month: row.Month.toString(),
      DateFrom: row.DateFrom,
      DateUpto: row.DateUpto,
      OfferName: row.OfferName,
      Offers: row.Offers,
      OfferValue: row.OfferValue,
      Weightage: row.Weightage,
      MIN_INV_AMT: row.MIN_INV_AMT,
      OfferOn: row.OfferOn,
      UTD: row.UTD,
      Created_by: user?.name,
      LOC_CODE: user?.branch,
      TcData: row.x,
    });
    setTableData(row.x || []);
    setShowadd(true);
    setShowUpdate(false);
  };

  const ResetData = () => {
    // viweData();
    setShowadd(false);
    setShowUpdate(true);
    setFormData({
      Month: "",
      DateFrom: "",
      DateUpto: "",
      OfferName: "",
      Offers: "",
      OfferValue: null,
      Weightage: "",
      MIN_INV_AMT: "",
      OfferOn: "",
      UTD: "",
      Created_by: user?.name,
      LOC_CODE: user?.branch,
      TcData: [],
    });
    setTabledata([]);
    setTableData([]);
  };

  const UpdateData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/UpdateData`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if ((response.status = 200)) {
        setShowadd(false);
        setShowUpdate(true);
        viweData();
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Data UpDate successfully.",
        });
        ResetData();
      } else {
        console.error("Failed to update data:", response.data.Message);
      }
    } catch (error) {
      console.error("Error updating data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToMst = () => {
    return
    const url = `/autovyn/payroll/hrmaster?OfferFlag=1`;
    router.push(url);
  };

  return (
    <>
      <div className="grid grid-cols-12 p-4 gap-2">
        <div className="col-span-12 md:col-span-6 lg:col-span-5 shadow-signUp  bg-gray-100 dark:bg-primaryop">
          <div className="p-5">
            <div className="rounded-t bg-white dark:bg-dark   mb-2 px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <FaTools size={32} />

                <SmallTitle text={"Service Offer Master"} />
                <div className="flex gap-2 ">
                  <Button variant="update" onClick={ResetData}>
                    Reset
                  </Button>
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title="Month"
                  options={monthsArray}
                  name={"Month"}
                  selectedValue={formData.Month}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-4 ">
                <Ainput
                  type="date"
                  title="From"
                  name="DateFrom"
                  value={formData.DateFrom}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-4 ">
                <Ainput
                  type="date"
                  title="Upto"
                  name="DateUpto"
                  value={formData.DateUpto}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-8">
                <Ainput
                  type="text"
                  title="Offer Name"
                  name="OfferName"
                  value={formData.OfferName}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-4">
                <SelectSearch
                  title="Offer On"
                  options={OfferOn}
                  name={"OfferOn"}
                  selectedValue={formData.OfferOn}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 mt-4 ">
              <div className="col-span-12 md:col-span-5 ">
                <SelectSearch
                  title={"Offers"}
                  name="Offers"
                  selectedValue={formData.Offers} //api
                  handleInputChange={handleInputChange}
                  options={Offers}
                />
              </div>
              <div className="lg:col-span-1 md:col-span-6 col-span-12">
                <EButton
                  className="lg:mt-6 md:mt-5 mt-2 hover:cursor-pointer"
                  variant={"save"}
                  onClick={goToMst}
                >
                  +
                </EButton>
              </div>
              {ValueFlag && (
                <div className="col-span-6 md:col-span-3 ">
                  <Ainput
                    type="number"
                    title="Value"
                    name="OfferValue"
                    value={formData.OfferValue}
                    handleInputChange={handleInputChange}
                  />
                </div>
              )}
              <div className="col-span-6 md:col-span-3 ">
                <Ainput
                  type="number"
                  title="Weightage(%)"
                  name="Weightage"
                  value={formData.Weightage}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-6 md:col-span-3 ">
                <Ainput
                  type="number"
                  title="Min. Inv Amount"
                  name="MIN_INV_AMT"
                  value={formData.MIN_INV_AMT}
                  handleInputChange={handleInputChange}
                />
              </div>
            </div>
            <hr className="w-full mt-4" />
            <XsTitle text={"Terms & Conditions"} />
            <div className="grid grid-cols-12 gap-2 h-28 overflow-auto">
              <div className="col-span-12 md:col-span-12">
                <TableComponent
                  constraints={constraints}
                  columns={columns}
                  columnsShow={columnsShow}
                  setTableData={setTableData}
                  tableData={tableData}
                  AddBtn={true}
                  Height={1}
                />
              </div>
            </div>
            <div className="grid grid-cols-12 gap-2 mt-0">
              <div className="items-center col-span-12 md:col-span-12 flex justify-center">
                <div className="mt-5 flex space-x-2">
                  <Button
                    variant={"save"}
                    onClick={AddDataTable}
                    disabled={showadd}
                  >
                    save
                  </Button>
                  <Button
                    variant={"update"}
                    onClick={UpdateData}
                    disabled={showupdate}
                  >
                    update
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-7 shadow-signUp bg-gray-100 dark:bg-primaryop">
          <div className="overflow-x-auto mt-3 p-2">
            <DataTable
              // title={"Created Offers"}
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
        <HashloaderComponent isLoading={isLoading} />
      </div>
    </>
  );
}
