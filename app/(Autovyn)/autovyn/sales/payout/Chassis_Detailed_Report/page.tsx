"use client";
import React, { useEffect, useState } from "react";
import DataTable from "../payoutpaymentreceived/_approvertable";
import { Button } from "@/components/ui/button";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import Swal from "sweetalert2";
import AinputDate from "@/components/atoms/dateInput";
import { FaTag } from "react-icons/fa";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";


const columns1 = [
  { Header: "Model Group", accessor: "ModL_GrpName" },
  { Header: "DMS Invoice No", accessor: "DMS_Inv" },
  {
    Header: "DMS Invoice Date",
    accessor: "DMS_DATE",
    Cell: ({ value }) => {
      if (value) {
        const date = new Date(value); // Handle different formats
        const formattedDate = `${("0" + date.getDate()).slice(-2)}/${(
          "0" +
          (date.getMonth() + 1)
        ).slice(-2)}/${date.getFullYear()}`;
        return formattedDate;
      } else return "";
    },
  },
  // { Header: "Payout Of", accessor: "InvoiceTypeName" },
  { Header: "Payout Invoice No", accessor: "invoice_num" },
  {
    Header: "Payout Invoice Date",
    accessor: "Inv_Date",
    Cell: ({ value }) => {
      if (value) {
        const date = new Date(value); // Handle different formats
        const formattedDate = `${("0" + date.getDate()).slice(-2)}/${(
          "0" +
          (date.getMonth() + 1)
        ).slice(-2)}/${date.getFullYear()}`;
        return formattedDate;
      } else return "";
    },
  },
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Financer", accessor: "Financer_name" },
  { Header: "Financer Branch", accessor: "fin_branch" },
  { Header: "Financer Type", accessor: "Financer_Type" },
  { Header: "Chassis", accessor: "Chas_No" },
  { Header: "VIN", accessor: "VIN" },
  { Header: "Disb Amt", accessor: "DisbAmt" ,align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Tentative Payout %", accessor: "tPayout_Rate", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Tentative Payout(Inc GST)", accessor: "ttotalfin", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Actual Payout %", accessor: "Payout_Rate", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Actual Payout (Inc GST)", accessor: "totalfin", align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00", },
  { Header: "Variance In Payout", accessor: "Variance_Payout", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Variance in Amount", accessor: "Variance_Amount", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
];



const Payoutpendingdata = () => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [financer, setFinancer] = useState("");
  const [tabledata, setTabledata] = useState([]);
  const [isClicked, setIsClicked] = useState(false)
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);
  const [status, setStatus] = useState(3);
  const [Filter, setFilter] = useState([]);

  const Status = [
    {
      value: 3,
      label: "All",
    },
    {
      value: 2,
      label: "Clear Outstanding",
    },
    {
      value: 1,
      label: "Has Outstanding",
    },
  ];


  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true)
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
          {
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            multi_loc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setFormData((prevData) => ({
          ...prevData,
          Financer: response.data.financer,
          Branch: response.data.branch1,
          fintype: response.data.fintype,
        }));
        setIsClicked(false)

      } catch (err) {
        console.log(err)
        setIsClicked(false)


      }
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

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

  function getFinancialYearStartDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = month >= 4 ? today.getFullYear() : today.getFullYear() - 1;
    return `${year}-04-01`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getFinancialYearStartDate(),
    DATE_TO: currentDate,
    branch: user?.branch,
    status: 3,
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleselectchange = (name: any, value: any) => {
    setFinancer(value);
  };

  const doubleclicked = (row) => { };

  const handleshowData = async () => {
    const loc = dates.branch?.map((Item) => Item.value)
    console.log(loc,'loc')
    setIsClicked(true)
    setCheck(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutdetailedreport`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          ffin_code: financer,
          multi_loc: loc,
          FINANCE_PAYMENT_MODE: user?.FINANCE_PAYMENT_MODE,
          FINANCE_DATE: user?.FINANCE_DATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data,'response.data')
      setTabledata(response.data);
      console.log(response.data, status, "status");
      setFilter(filterData(response.data, status));
      setCheck(false)
      setIsClicked(false)
    } catch (err) {
      console.log(err)
      setIsClicked(false)
      setCheck(false)

    }
  };

  function filterData(dataArray, status) {
    console.log(dataArray, status, "dataarray");
  
    if (status == "1") {
      return dataArray.filter(
        (item) => item.OUTSTANDING != null && parseFloat(item.OUTSTANDING) != 0
      );
    } else if (status == "2") {
      return dataArray.filter(
        (item) => parseFloat(item.OUTSTANDING) == 0
      );
    } else if (status == "3") {
      return dataArray;
    }
  }
  

  const handleselectchange1 = (name: string, value: number) => {
    console.log(value, "komalnuwal");
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>CHASSIS WISE DETAILED REPORT</span>
                </div>
                <Button
                  size={"default"}
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                  className="mr-3"
                >
                  back
                </Button>
              </div>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">

{/* <div className="md:col-span-3 flex gap-x-2">
              <div className="w-1/2">
                <Ainput
                  title="Date From"
                  type="date"
                  name="DATE_FROM"
                  value={dates.DATE_FROM}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="w-1/2">
                <Ainput
                  title="Date To"
                  type="date"
                  name="DATE_TO"
                  value={dates.DATE_TO}
                  handleInputChange={handleDateChange}
                />
              </div>
            </div> */}
          <div className="md:col-span-3 font-bold">
            <Fselect
              initialValue={financer}
              name={"financer"}
              option={formData.Financer}
              handleInputChange={handleselectchange}
              title="Financier/HYP"
              errorMsg={!formData.Financer.length ? "No options Found" : ""}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-3">
            <FselectMulti
              initialValue={dates.branch}
              name={"branch"}
              option={formData.Branch}
              handleInputChange={handleDateChange}
              title="branch"
              errorMsg={!formData.Branch.length ? "No options Found" : ""}
              isMulti={true}
            />
          </div>
          {/* <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleselectchange1}
              selectedValue={dates.status?.toString()}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button variant={"update"} onClick={handleshowData}>
              Show
            </Button>
          </div>

          <div className="md:col-span-2"></div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={Filter}
                onRowDoubleClick={doubleclicked}
                selectValue="TRAN_ID"
                setsellectedrowdata={setsellectedrowdata}
                // check={check}
                height="300px"
              />
            </div>
          </div>
          {/* <div className="md:col-span-6 lg:col-span-2 sm:col-pan-12 mt-6">
            <Button variant={"outline"} onClick={Payout2} className="w-full">
              Send For 2 Payout
            </Button>
          </div>
          <div className="md:col-span-6 lg:col-span-2 sm:col-pan-12 mt-6">
            <Button variant={"outline"} onClick={Payout3} className="w-full">
              Send For 3 Payout
            </Button>
          </div> */}
          <HashloaderComponent isLoading={isClicked} />

        </div>
      </div>
    </div>
  );
};

export default Payoutpendingdata;
