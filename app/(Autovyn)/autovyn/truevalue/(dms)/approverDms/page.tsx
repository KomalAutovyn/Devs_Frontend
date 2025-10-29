"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaBalanceScale, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";

const columns1 = [
  { Header: "Sr No.", accessor: "Srno" },
  { Header: "Purchase By", accessor: "Seller_Name" },
  { Header: "Sale to", accessor: "Purchaser" },
  {
    Header: "Purchase Cost",
    accessor: "PURCHASE_COST",
    align: "right",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
  },
  {
    Header: "Sale Price",
    accessor: "TTL_CTC",
    align: "right",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
  },
  {
    Header: "Total margin",
    accessor: "TOTAL_MARGIN",
    align: "right",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
  },
];

const option = [
  {
    value: "1",
    label: "Pending",
  },
  {
    value: "2",
    label: "Approved",
  },
  {
    value: "3",
    label: "Rejected",
  },
];
const Team1 = () => {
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
  const [fromData, setFromData] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Status: "1",
    REMARK: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [RowData, setRowData] = useState({});

  const handleDateChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row: any) => {
    setIsModalVisible(true);
    setRowData(row);
    console.log(row);
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };

  const user = useCurrentUser();
  const Tabledata = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvApprViewDms`,
        {
          loc_code: user?.branch,
          user_code: user?.id,
          STATUS: fromData?.Status,
          DATE_FROM: fromData?.DATE_FROM,
          DATE_TO: fromData?.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setTabledata(result.data.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }
  };

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      console.log(RowData, "RowData");
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/ApproveTvTran`,
        {
          UTD: RowData.Srno,
          user_code: user?.id,
          loc_code: user?.branch,
          REMARK: fromData.REMARK,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      //   console.log(result)
      Swal.fire({
        icon: "success",
        title: "Approved Successfully",
        text: "",
      });
      setFromData((prevData) => ({
        ...prevData,
        REMARK: "",
      }));
      setIsModalVisible(false);
      Tabledata();
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const handlereject = async () => {
    if (fromData.REMARK) {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/RejectTvTran`,
          {
            UTD: RowData.Srno,
            user_code: user?.id,
            loc_code: user?.branch,
            REMARK: fromData.REMARK,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: "Reject Successfully",
          text: "",
        });
        setFromData((prevData) => ({
          ...prevData,
          REMARK: "",
        }));
        setIsModalVisible(false);
        Tabledata();
        setIsLoading(false);
      } catch (error) {
        console.error("Error occurred:", error);
      }
    } else {
      showSideAlert("Please Fill Remark", "warning");
    }
  };

  useEffect(() => {
    Tabledata();
  }, []);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2 ">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Truevalue approver
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={()=>history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-12 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={fromData.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={fromData.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            {" "}
            <SelectSearch
              title="Status"
              options={option}
              name="Status"
              selectedValue={fromData.Status}
              handleInputChange={handleDateChange}
            ></SelectSearch>
          </div>
          <div className="md:col-span-2 mt-5">
            <Button variant={"save"} onClick={Tabledata}>
              show
            </Button>
          </div>
        </div>

        <div className="md:col-span-12">
          <DataTable
            columns={columns1}
            data={tabledata}
            onRowDoubleClick={doubleclicked}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
        <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
          <DialogContent className="w-full max-w-screen-md  p-4">
            <DialogHeader>
              TrueValue Approver
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12">
                  <div className="col-span-12 md:col-span-12 lg:col-span-6 font-bold">
                    <span className=""> Purchase By: </span>{" "}
                    {RowData.Seller_Name}
                  </div>
                  <div className="col-span-12 md:col-span-12 lg:col-span-6 font-bold">
                    <span className=""> Sale to : </span> {RowData.Purchaser}
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6 font-bold">
                    <span className=""> Chassis Number : </span>{" "}
                    {RowData.CHAS_NO}
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6 font-bold">
                    <span className=""> Engine Number : </span>{" "}
                    {RowData.ENGINE_NO}
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6">
                    <div className="font-bold text-center text-base uppercase">
                      Purchase Summary
                    </div>
                    <hr className="ml-12 mr-12"></hr>
                    <div className="grid grid-cols-12">
                      <div className="col-span-12  pl-4 font-bold">
                        PURCHASE COST : {RowData.PURCHASE_COST}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        RF WORKSHOP : {RowData.RF_WORKSHOP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        RF BODYSHOP : {RowData.RF_BODYSHOP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        RF TEFLONE: {RowData.RF_TEFLON}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        CERTIFICATION EXPENSES : {RowData.PUR_CARR_EXP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        INSURANCE EXPENSES: {RowData.PUR_INS_EXP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        MGA: {RowData.PUR_MGA_EXP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        EXCHANGE EXPENSES: {RowData.PUR_EXCH_EXP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        INTEREST EXPENSES: {RowData.PUR_INTEREST_EXP}
                      </div>
                      <div className="col-span-12  pl-4 font-bold">
                        OTHERS EXPENSES: {RowData.PUR_OTHER_EXP}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-6">
                    <div className="font-bold text-center text-base uppercase">
                      Sale Summary
                    </div>
                    <hr className="ml-12 mr-12"></hr>
                    <div className="grid grid-cols-12">
                      <div className="col-span-12 pl-4 font-bold">
                        FINANCE DO AMOUNT: {RowData.FIN_DO_AMT}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        FINANCE PF CHARGES: {RowData.FIN_PF_CHRG}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        NET FINANCE AMOUNT: {RowData.NET_FIN_AMT}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        SALE INVOICE AMOUNT: {RowData.SALE_INV_AMT}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        GST AMOUNT: {RowData.GST_AMT}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        TOTAL MARGIN: {RowData.TOTAL_MARGIN}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        RTO CHARGES: {RowData.SALE_RTO}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        INSURANCE AMOUNT: {RowData.SALE_INS}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        EXTENDED WARRANTY AMOUNT: {RowData.SALE_EW}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        OTHER CHARGES: {RowData.SALE_OC}
                      </div>
                      <div className="col-span-12 pl-4 font-bold">
                        SALE DISCOUNT: {RowData.SALE_DISC}
                      </div>
                      <div
                        className="col-span-12 pl-4 font-bold"
                        style={{
                          color:
                            RowData.NET_PNL < 0
                              ? "red"
                              : RowData.NET_PNL > 0
                              ? "green"
                              : "inherit",
                        }}
                      >
                        NET PROFIT & LOSS: {RowData.NET_PNL}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-12 ">
                  <div className="col-span-6">
                    <Ainput
                      title="Remark"
                      type="text"
                      name="REMARK"
                      handleInputChange={handleDateChange}
                      value={fromData.REMARK}
                    />
                  </div>
                  {/* <div className="col-span-1"></div> */}
                  <div className="col-span-6 text-end mt-5">
                    {" "}
                    <Button
                      size={"default"}
                      variant={"update"}
                      onClick={handleApprove}
                    >
                      Approve
                    </Button>
                    <Button
                      className="ml-2"
                      size={"default"}
                      variant={"print"}
                      onClick={handlereject}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <HashloaderComponent isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Team1;
