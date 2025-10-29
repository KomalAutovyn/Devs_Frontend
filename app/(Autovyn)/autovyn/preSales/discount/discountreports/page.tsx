"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { useReactToPrint } from "react-to-print";
import { SlRefresh } from "react-icons/sl";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";
import PaginatedTable from "@/components/Templates/PaginatedTable";

const columns1 = [
  { Header: "Request Uploaded", accessor: "is_gd" },
  { Header: "APPROVER 1", accessor: "Aprover1" },
  { Header: "Approver 1 Status", accessor: "Approver1status" },
  { Header: "Approver 2", accessor: "Aprover2" },
  { Header: "Approver 2 Status", accessor: "Approver2status" },
  { Header: "Approved Amt", accessor: "Approved_amt" },
  { Header: "Request Raised By", accessor: "SRM" },
  { Header: "Remark", accessor: "Remark" },
  {
    Header: "Upload Date",
    accessor: "CurrentDate",
    Cell: ({ value }: any) => {
      if (!value) return "waiting";

      const dateObj = new Date(value);
      if (isNaN(dateObj)) return "";

      const currentDate = new Date();
      const futureDate = new Date(currentDate);
      futureDate.setDate(currentDate.getDate() + 10);

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      const isFutureDate = dateObj >= futureDate;
      const cellStyle = isFutureDate ? { border: "2px solid red", padding: '3px' } : {};

      return (
        <div style={cellStyle}>
          {formattedDate}
        </div>
      );
    },
  },
  { Header: "Branch Name", accessor: "Branch_Name" },
  { Header: "Customer Name", accessor: "CustomerName" },
  { Header: "Mobile No.", accessor: "MobileNumber" },
  { Header: "Pan No.", accessor: "PanNumber" },
  { Header: "Model Name", accessor: "ModelName" },
  { Header: "MGA (MRP)", accessor: "MGA_Amt" },
  { Header: "Vehicle Color", accessor: "VehicleColor" },
  {
    Header: "Exp. Booking Date",
    accessor: "isapp1",
    Cell: ({ value }) => {
      if (!value) return "waiting"; // Check for null or undefined value and return empty string
      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string
      const currentDate = new Date();
      const futureDate = new Date(currentDate);
      futureDate.setDate(currentDate.getDate() + 10);

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      const isFutureDate = dateObj >= futureDate;
      const cellStyle = isFutureDate ? { border: "2px solid red", padding: '3px' } : {};

      return (
        <div style={cellStyle}>
          {formattedDate}
        </div>
      );
    },
  },
  {
    Header: "Delivery Date", accessor: "DeliveryDate",
    Cell: ({ value }) => {
      if (!value) return "waiting"; // Check for null or undefined value and return empty string
      const dateObj = new Date(value);
      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string
      const currentDate = new Date();
      const futureDate = new Date(currentDate);
      futureDate.setDate(currentDate.getDate() + 10);

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      const isFutureDate = dateObj >= futureDate;
      const cellStyle = isFutureDate ? { border: "2px solid red", padding: '3px' } : {};

      return (
        <div style={cellStyle}>
          {formattedDate}
        </div>
      );
    },
  },
  { Header: "Corporate Offer", accessor: "CorporateOffer" },
  { Header: "Exchange Offer", accessor: "ExchangeOffer" },
  { Header: "CCP", accessor: "CCP" },
  { Header: "EW", accessor: "EW" },
  { Header: "Fuel Type", accessor: "Fuel_type" },
  { Header: "Car Waiting", accessor: "Car_Waiting" },
  { Header: "Additional Discount", accessor: "AdditionalDiscount" },
  { Header: "Loan Name", accessor: "Loan_Name" },
  { Header: "Insurance", accessor: "Insurance" },
  { Header: "Rto Charges", accessor: "RTOCharges" },
  { Header: "Loyalty Card", accessor: "Loyalty_Card" },
  { Header: "Car Exchange", accessor: "CarExchange" },
  { Header: "Fast Tag", accessor: "FastTeg" },
  { Header: "Loan Amount", accessor: "Loan_Amount", align: "right" },
  { Header: "Bank Name", accessor: "Bank_Name" },
  { Header: "Preferred Insurance", accessor: "Preferred_Insurance" },
  { Header: "Insurance Company", accessor: "Insurance_Company" },
  { Header: "Old Car Margin", accessor: "oldvalue" },

];

const Discountreport = ({ back }: any) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [branch, setBranch] = useState([]);
  const [data1, setData1] = useState([]);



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
      console.log(result, "sjssjsj print");
      setBranch(result.data.branch);
      setData1(result.data.company);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
    //show branch
  };
  useEffect(() => {
    api();
  }, []);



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
  const currentDate = getCurrentDate();
  const [tabledata, setTabledata] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 2,
  });

  const handleDateChange = (name: any, value: any) => {
    const year = value.split('-')[0];
    if (year.length <= 4) {
      setDates((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };



  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewDiscountReportrana`,
        {
          multi_loc: dates.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result, "data");
      setTabledata(result.data);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };




  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  const handleRowDoubleClick = (row: any) => {
    setSelectedRow(row);
  };
  useEffect(() => {
    if (selectedRow) {
      handlePrint();
    }
  }, [selectedRow]);

  const time = () => {
    const date = new Date();
    return date.toLocaleTimeString();
  };




  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaClipboardCheck size={30} className="" title="Presale" />
                DISCOUNT REPORT - 2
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
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>show</Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div>
              <PaginatedTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={handleRowDoubleClick}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
      <div className="">
        <div className="hidden print:block" ref={componentRef}>
          {/* hidden print:block */}
          {/* company details */}
          {/* <Button onClick={handlePrint}>printpage</Button> */}

          <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
            <div className="col-span-2 flex align-text-bottom justify-center"></div>
            <div className="col-span-8">
              <p className="flex justify-center uppercase text-3xl font-medium">{data1?.Comp_Name}</p>
              <p className="flex justify-center uppercase text-sm  -mt-1 ">{data1?.Godw_Add1}</p>
              <p className="flex justify-center uppercase  -mt-1">{data1?.Godw_Add2}</p>
              <p className="flex justify-center uppercase -mt-1">{data1?.Godw_Add3}</p>
              <p className="flex justify-center uppercase -mt-1">{selectedRow?.Branch_Name}</p>
            </div>
            <div className="col-span-2 flex justify-center"></div>
          </div>
          <div className="grid grid-cols-12 justify-between ml-8 mr-8">
            <div className="col-span-3 flex align-text-bottom justify-center">
              <p className="flex justify-center uppercase text-sm  -mt-1 ml-2">cin:-{data1?.GST_No}</p>
            </div>
            <div className="col-span-6 ">
              <p className="flex justify-center uppercase text-base -mt-1">{""}</p>
            </div>
            <div className="col-span-3  justify-center">
              <p className="flex justify-center uppercase -mt-1">pan:-{data1?.PAN_No}</p>
              <p className="flex justify-center uppercase text-sm  -mt-1 ml-2">gstin:-{data1?.GST_No}</p>
            </div>
          </div>
          <div className="uppercase text-center text-xl font-bold">Discount Report</div>
          <div className="grid grid-cols-12">
            <div className="col-span-12 ml-10 mr-10  mt-2 p-3">
              <table className="min-w-full divide-y divide-gray-200">
                <tbody>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Customer Name</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.CustomerName}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Model Name</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.ModelName}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Fuel Type</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Fuel_type}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">PanNumber</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.PanNumber}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Current Date</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.CurrentDate}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Loan Name</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Loan_Name}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">CAR WAITING</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Car_Waiting}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Consumer Offer</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.ConsumerOffer}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">RTO Charges</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.RTOCharges}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Exchange Offer</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.ExchangeOffer}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">FastTeg</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.FastTeg}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Aprover1</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Aprover1}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Aprover2</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Aprover2}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Mobile Number</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.MobileNumber}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Insurance</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Insurance}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Vehicle Color</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.VehicleColor}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Booking Date</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.isapp1?.slice(0, 10)}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Delivery Date</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.DeliveryDate}</td>
                  </tr>
                  <tr className="bg-gray-50 font-bold">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Additional Discount</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.AdditionalDiscount}</td>
                  </tr>
                  <tr className="bg-white font-bold">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approved Amount</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Approved_amt}</td>
                  </tr>

                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">EW</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.EW}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">CCP</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.CCP}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">CarExchange</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.CarExchange}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">CorporateOffer</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.CorporateOffer}</td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">MGA(MRP)</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.MGA_Amt}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver1 Status</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Approver1status}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver1 Date</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">
                      {selectedRow?.appr_1_date?.slice(0, 10)}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver1 Time</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">
                      {selectedRow?.appr_1_date?.slice(11, 19)}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver2 Status</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.Approver2status}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver2 Date</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">
                      {selectedRow?.appr_2_date?.slice(0, 10)}
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Approver2 Time</td>
                    <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{selectedRow?.appr_2_date?.slice(11, 19)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="ml-8 text-lg font-normal mt-2">Terms & Conditions</div>
          <div className="ml-8  text-sm mr-8 font-normal text-right"><span> {''}</span></div>
          <div className="flex justify-between mt-2 mr-8 ml-8">
            <p className="px-4 font-semibold text-base">Customer Signature</p>
            <p className="px-4 font-semibold text-base">Authorised Signatory</p>
          </div>
          <div className="  ml-8 flex mt-5">
            <p className=" ">Date:</p>
            <p className="ml-2">{getCurrentDate()}</p>
          </div>
          <div className="ml-8 flex">
            <p className="">Time:</p>
            <p className="ml-2">{time()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Discountreport;










