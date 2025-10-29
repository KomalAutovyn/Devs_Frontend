"use client";
import React, { useEffect, useState } from "react";
import DataTable from "./_approvertable";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import FileViewer from "@/components/atoms/FileviewerBank";

const columns1 = [
  { Header: "Payout of", accessor: "InvoiceTypeName" },
  { Header: "Payout Invoice No", accessor: "invoice_num" },
  {
    Header: "Payout Invoice Date",
    accessor: "invoice_date",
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
  { Header: "Payout Invoice Location", accessor: "branch" },
  { Header: "Financer", accessor: "Financer_name" },
  // { Header: "Financer Branch", accessor: "fin_branch" },
  {
    Header: "Disb Amt",
    accessor: "DisbAmt",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Taxable Amt",
    accessor: "Total_Taxable_Amt",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Gst Amount",
    accessor: "Total_gstAmount1",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Total Payout",
    accessor: "Total_totalfin",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Payout Receipt Amount",
    accessor: "Payout_Received_Amount",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Payout TDS Amount",
    accessor: "Total_payout_tds",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
  {
    Header: "Payout GST-TDS Amount",
    accessor: "GST_TDSAmount",
    align: "right",
    Cell: ({ value }) => value?.toFixed(2) || "0.00",
  },
];

const Payoutpendingdata = () => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [financer, setFinancer] = useState("");
  const [tabledata, setTabledata] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [check, setCheck] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [popupdata, setPopupdata] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true);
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
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setFormData((prevData) => ({
          ...prevData,
          Financer: response.data.financer,
          Branch: response.data.branch1,
          fintype: response.data.fintype,
        }));
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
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

  const doubleclicked = async (row) => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutpaymentreceivedTableDtlData`,
        {
          UTD: row.invoice_num,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setIsClicked(false);
      setPopupdata(result.data);
      console.log(result, "result");
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
    setIsDialogOpen(true);
  };

  const handleshowData = async () => {
    const loc = dates.branch?.map((Item) => Item.value);
    setIsClicked(true);
    setCheck(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutpaymentreceivedTable`,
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
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(response.data);

      setCheck(false);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };
  const Payout2 = async () => {
    const payout_type = selectedrowdata?.filter(
      (Item) => Item.rowData.payout_type != null
    );
    if (payout_type.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Send For Payout 2",
        text: "Cannot Send this Entry  to Payout 2",
      });
      return;
    }
    const Tran_id = selectedrowdata?.map((Item) => Item.id);
    setIsClicked(true);
    setCheck(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout2`,
        {
          Tran_id: Tran_id,
          export_type: 2,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      await handleshowData();
      setCheck(false);
      setIsClicked(false);
      Swal.fire({
        icon: "success",
        title: "Payout 2",
        text: "Sent For Payout 2",
      });
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };
  const Payout3 = async () => {
    const payout_type = selectedrowdata?.filter(
      (Item) => Item.rowData.payout_type != "payout_3"
    );
    if (payout_type.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Send For Payout 3",
        text: "Cannot Send this Entry  to Payout 3",
      });
      return;
    }
    const Tran_id = selectedrowdata?.map((Item) => Item.id);
    setIsClicked(true);
    setCheck(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout3`,
        {
          Tran_id: Tran_id,
          export_type: 3,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      await handleshowData();
      setCheck(false);
      setIsClicked(false);
      Swal.fire({
        icon: "success",
        title: "Payout 3",
        text: "Sent For Payout 3",
      });
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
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
                <span>PAYOUT RECEIVED</span>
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
          <div className="md:col-span-3 flex gap-x-2">
            <div className="w-1/2">
              <Ainput
                title="Date From"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>

            {/* DATE TO */}
            <div className="w-1/2">
              <Ainput
                title="Date To"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
          </div>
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

          <div className="md:col-span-2 mt-6 ">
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
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className=" dark:bg-primaryop bg-off max-w-[1500px]  xs:h-[800px]">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 w-full h-full text-xs lg:text-sm items-start overflow-auto">
                <table className="col-span-12 table-auto w-full uppercase text-xs font-bold shadow rounded-lg">
                  <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                    <tr className="border-b border-body-color">
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Receipt Amount
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        TDS Amount
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        GST Amount
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Receipt No.
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Receipt Date
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Account No.
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Bank Name
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Credit Reference
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Remark
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Receipt Image
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                    {popupdata &&
                      popupdata.map((vendor, index) => (
                        <tr
                          key={index}
                          className="hover:bg-grey cursor-pointer"
                        >
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Receipt_Amt}
                          </td>
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.TDS_Amt}
                          </td>
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.GST_Amount}
                          </td>
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Receipt_No}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Receipt_Date
                              ? new Date(vendor.Receipt_Date)
                                  .toLocaleDateString("en-GB")
                                  .replace(/\//g, "/")
                              : ""}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Account_No}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Bank_Name}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Credit_Ref}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Remark}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                          {vendor?.Receipt_Image && (
                                  <FileViewer
                                    fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${vendor?.Receipt_Image}`}
                                  />
                                )}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Payoutpendingdata;
