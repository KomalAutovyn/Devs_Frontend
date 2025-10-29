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


const columns1 = [
  { Header: "Id", accessor: "tran_id" },
  { Header: "Payout Of", accessor: "InvoiceTypeName" },
  { Header: "Pre-Invoice No", accessor: "preinvoice_num" },
  {
    Header: "Pre-Invoice Date",
    accessor: "preinvoice_date",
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
  { Header: "Pre-Invoice Branch", accessor: "PREINVOICE_BRANCH" },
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
  { Header: "Invoice Branch", accessor: "INVOICE_BRANCH" },
  { Header: "Financier", accessor: "Financer_name" },
  // { Header: "Financier Branch", accessor: "fin_branch" },
  // { Header: "Disb Amt", accessor: "DisbAmt" ,align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Taxable Amt", accessor: "Total_Taxable_Amt", align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00", },
  { Header: "Gst Amount", accessor: "Total_gstAmount1", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "Total Invoice Amount", accessor: "Total_totalfin", align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00", },
  { Header: "Payout Receipt Amount", accessor: "Total_Receipt_Amt", align: "right", Cell: ({ value }) => value?.toFixed(2) || "0.00", },
  { Header: "TDS Amount", accessor: "Total_Payout_TDS", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "GST-TDS Amount", accessor: "Total_GST_Amount", align: "right" , Cell: ({ value }) => value?.toFixed(2) || "0.00",},
  { Header: "OUTSTANDING", accessor: "Total_OUTSTANDING", align: "right" ,},

];



const Payoutpendingdata = () => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [financer, setFinancer] = useState("");
  const [tabledata, setTabledata] = useState([]);
  const [isClicked, setIsClicked] = useState(false)
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);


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
    setIsClicked(true)
    setCheck(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutdetailedreport2`,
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

      setCheck(false)
      setIsClicked(false)
    } catch (err) {
      console.log(err)
      setIsClicked(false)
      setCheck(false)

    }
  };
  const Payout2 = async () => {
    const payout_type = selectedrowdata?.filter((Item) => Item.rowData.payout_type != null)
    if (payout_type.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Send For Payout 2",
        text: "Cannot Send this Entry  to Payout 2",
      });
      return
    }
    const Tran_id = selectedrowdata?.map((Item) => Item.id)
    setIsClicked(true)
    setCheck(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout2`,
        {
          Tran_id: Tran_id,
          export_type: 2
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      await handleshowData()
      setCheck(false)
      setIsClicked(false)
      Swal.fire({
        icon: "success",
        title: "Payout 2",
        text: "Sent For Payout 2",
      });
    } catch (err) {
      console.log(err)
      setIsClicked(false)
      setCheck(false)

    }
  };
  const Payout3 = async () => {
    const payout_type = selectedrowdata?.filter((Item) => Item.rowData.payout_type != 'payout_3')
    if (payout_type.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Send For Payout 3",
        text: "Cannot Send this Entry  to Payout 3",
      });
      return
    }
    const Tran_id = selectedrowdata?.map((Item) => Item.id)
    setIsClicked(true)
    setCheck(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout3`,
        {
          Tran_id: Tran_id,
          export_type: 3
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      await handleshowData()
      setCheck(false)
      setIsClicked(false)
      Swal.fire({
        icon: "success",
        title: "Payout 3",
        text: "Sent For Payout 3",
      });
    } catch (err) {
      console.log(err)
      setIsClicked(false)
      setCheck(false)

    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>INVOICE WISE DETAILED REPORT</span>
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

          <div className="md:col-span-2 mt-6">
            <Button variant={"update"} onClick={handleshowData}>
              Show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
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
