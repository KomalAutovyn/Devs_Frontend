"use client";
import Einput from "@/components/atoms/Einput";
import React, { MouseEventHandler, useEffect, useRef, useState } from "react";
import HashloaderComponent from "@/components/Templates/hashloader";
import OtherDetails from "../otherDetails";
import axios from "axios";
import Summary from "../summary";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useTheme } from "next-themes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import GeneralInfo from "../generalInfo";
import CostOffer from "../costOffer";
import SmallTitle from "@/components/atoms/smallTitle";
import Exchange from "../Exchange";
import FinancePayout from "../FinancePayout";
import FinancialPosting from "../financialPosting";
import EW from "../eW";
import DocUpload from "../docUpload";
import Invoice from "../invoice";
const delivered = [
  {
    value: "0",
    label: "No",
  },
  {
    value: "1",
    label: "Yes",
  },
];

const Tvtabs = () => {
  const { theme, setTheme } = useTheme();

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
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
  const user = useCurrentUser();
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

  const { formData, setFormData } = useFormData();
  const [activeTab, setActiveTab] = useState<number>(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const [DropDownData, setDropDownData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };
  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.IcmDtl,
        [name]: value,
      },
    }));
  };

  const dropdowndata = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/icm/FindMasters`,
      {
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setDropDownData(result.data.data);
  };
  useEffect(() => {
    dropdowndata();
  }, []);

  const HandleSave = async () => {
    setIsLoading(true);
    try {
      const formData2 = new FormData();
      console.log(JSON.stringify(formData), "JSON.stringify(formData)");
      formData2.append("formData", JSON.stringify(formData));
      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(
              [
                "PanCard",
                "AadharCard",
                "CorpDoc1",
                "CorpDoc2",
                "FinDelOrder",
                "SaleCoverLetter",
                "ExchDoc1",
                "ExchDoc2",
              ][index],
              file
            );
          }
        });
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/IcmSave`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "ICM Created",
        text: "",
      });

      setIsLoading(false);
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleNewCarSaleData = async (event: any) => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/FindNewCarSaleData`,
        {
          multi_loc: user?.branch,
          Customer_Id: formData?.IcmMst?.Cust_Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const Data = response?.data?.BscData[0];
      console.log(Data, "responseresponseresponseresponse");
      setFormData((prevData) => ({
        ...prevData,
        IcmMst: {
          Cust_Id: Data?.Customer_id,
          DMS_Inv: Data?.Inv_No,
          INV_Date: Data?.Inv_dt,
          Book_Date: Data?.ORDER_DATE,
          Ledg_Name: Data?.Customer_Name,
          Pin_Code: Data?.Pincode,
          Ph1: Data?.Mobile2,
          Email_Id: Data?.E_mail_Id,
          GST_No: Data?.CUST_GST_NUMBER,
          Pan_No: Data?.PAN_No,
          VIN: Data?.Vin,
          Chas_No: Data?.Chassis,
          Engn_No: Data?.Engine,
          DMS_TL: Data?.Team_Lead,
          DMS_DSE: Data?.DSE,
          DMS_FINANCIER: Data?.Hypo,
          Dist_Code: Data?.District,
          Village_Desc: Data?.Village,
          Tehsil_Desc: Data?.Teh_Code,
          drpTitle: "Mr.",
          drpTitl: "So",
          drpCustType: "0",
          Ledg_Add2: Data?.ADD1
            ? Data?.ADD1
            : "" + "  " + Data?.ADD2
            ? Data?.ADD2
            : "" + "  " + Data?.ADD3
            ? Data?.ADD3
            : "",
        },
        IcmDtl: {
          MRP_Price: Data?.MRP_Price,
        },
      }));
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching bill data:", error);
      setIsLoading(false);
      showSideAlert(error.response.data.message, "error");
    }
  };

  const Refresh = () => {
    setFormData({
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        drpTitle: null,
        Ledg_Name: null,
        drpTitl: null,
        Ledg_Add1: null,
        Ledg_Add2: null,
        Village: null,
        Dist_Code: null,
        Teh_Code: null,
        Stat_Code: null,
        Ph1: null,
        drpCustType: null,
        Email_Id: null,
        Cust_Id: null,
        MSSF_Id: null,
        Aadhar_No: null,
        Pan_No: null,
        GST_No: null,
        DMS_FINANCIER: null,
        Fin_Code: null,
        Br_Code: null,
        DO_AMT: null,
        PF_Charges: null,
        Fin_Dono: null,
        PO_No: null,
        PO_Amt: null,
        PO_Date: null,
        Modl_Grp: null,
        Modl_Code: null,
        Veh_Desc: null,
        Veh_Clr: null,
        Key_No: null,
        VIN: null,
        Chas_No: null,
        Engn_No: null,
        DMS_DSE: null,
        ERP_DSE: null,
        DMS_TL: null,
        ERP_TL: null,
        DMS_Inv: null,
        File_No: null,
        INV_Date: null,
        Book_Date: null,
        ICM_Verified: null,
        Verify_Date: null,
        Veh_Del: null,
        Delv_Date: null,
      },
      IcmDtl: {
        MRP_Price: null,
        TCS_PERC: null,
        EW_Date: null,
        drp_RTO: null,
        RTO_Pric: null,
        RC_Card: null,
        Choice_No: null,
        drpInsu: null,
        Ins_Pric: null,
        drpEW: null,
        EW_Pric: null,
        drpMGA: null,
        Nexa_Card: null,
        MGA_Pric: null,
        PAN_Card: null,
        FasTag: null,
        Fastag_Id: null,
        Card_Charges: null,
        NonMGA_Oth: null,
        VAS_Sale: null,
        MGA_Labor: null,
        Sankool: null,
        Seva_Oth: null,
        Cons_Disc: null,
        Exch_Disc: null,
        Corp_Disc: null,
        MI1_Date: null,
        MI2_Date: null,
        RIPS1_Disc: null,
        RIPS2_Disc: null,
        RIPS3_Disc: null,
        MDS_Offer: null,
        MSSF: null,
        Emp_Disc_MSIL: null,
        Emp_Disc_DLR: null,
        Adnl_Disc: null,
        ISLK: null,
        RMK: null,
      },
      BhatiaInv: {
        GODW_SEQ: null,
        MODEL_INV: null,
        SALE_INV_PREFIX: null,
        Invoice_No: null,
        Modl_Desc: null,
        GST_PERCT: null,
        CESS_PERCT: null,
        HSN_No: null,
        VIN_INV: null,
        Ledger_Name: null,
        Engn_No: null,
        Financier: null,
        Color: null,
        Cust_Catg: null,
        DHI_No: null,
        DHI_Date: null,
        Taxi_Veh: null,
        Place_of_Supply: null,
        SR_NUM: null,
        TC_NUMBER: null,
        Param_Address: null,
        Temp_Address: null,
        Basic_Price: null,
        Cons_Disc: null,
        MSSF_Disc: null,
        Corp_Disc: null,
        Spl_Scheme_Disc: null,
        Exch_Disc: null,
        Tot_Disc_Inv: null,
        Assessable_Value: null,
        CGST_Amt: null,
        SGST_Amt: null,
        IGST_Amt: null,
        Cess_Amt: null,
        TCS_AMT: null,
        Totl_Amt: null,
        Veh_Class: null,
        Fuel_Type: null,
        Maker_Name: null,
        Cyl_Cnt: null,
        HP_CC: null,
        Seat_Cap: null,
        Mfg_Year: null,
        Unld_Wt: null,
        Frnt_Axle: null,
        Modl_GVW: null,
        Euro_Type: null,
        Body_Type: null,
        PI_Date: null,
        Pre_Inv_Dtl: null,
        Taxi_Vehicle: null,
        Print_Inov_Copy: null,
      },
      ExchVeh: {
        OldRegno_1: null,
        OldChasNo_1: null,
        oldEngno_1: null,
        Relation_1: null,
        Exch_Type_1: null,
        Party_Name_1: null,
        TVCust_Id_1: null,
        TV_PAN_1: null,
        OldModel_1: null,
        OldMfgYr_1: null,
        OldKm_1: null,
        OldAmount_1: null,
        TV_PurcAmt_1: null,
        Loan_Paid_1: null,
        Thirdparty_InsuAmt_1: null,
        TV_NetAmt_1: null,
        TV_JV_No: null,
        TV_Pymt_Date: null,
        TV_Pymt_Recd: null,
        Refurb_Est_1: null,
        Refurb_Act_1: null,
        Notes_1: null,
        ldRegno_2: null,
        OldChasNo_2: null,
        oldEngno_2: null,
        Relation_2: null,
        Exch_Type_2: null,
        Party_Name_2: null,
        TVCust_Id_2: null,
        TV_PAN_2: null,
        OldModel_2: null,
        OldMfgYr_2: null,
        OldKm_2: null,
        OldAmount_2: null,
        TV_PurcAmt_2: null,
        Loan_Paid_2: null,
        Thirdparty_InsuAmt_2: null,
        TV_NetAmt_2: null,
        TV_JV_No2: null,
        TV_Pymt_Date2: null,
        TV_Pymt_Recd2: null,
        Refurb_Est_2: null,
        Refurb_Act_2: null,
        Notes_2: null,
        ldRegno_3: null,
        OldChasNo_3: null,
        oldEngno_3: null,
        Relation_3: null,
        Exch_Type_3: null,
        Party_Name_3: null,
        TVCust_Id_3: null,
        TV_PAN_3: null,
        OldModel_3: null,
        OldMfgYr_3: null,
        OldKm_3: null,
        OldAmount_3: null,
        TV_PurcAmt_3: null,
        Loan_Paid_3: null,
        Thirdparty_InsuAmt_3: null,
        TV_NetAmt_3: null,
        TV_JV_No3: null,
        TV_Pymt_Date3: null,
        TV_Pymt_Recd3: null,
        Refurb_Est_3: null,
        Refurb_Act_3: null,
        Notes_3: null,
      },
      ImgSourseArray: [],
    });
  };
  return (
    <div className=" ">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="pb-2">
          <div className="rounded-t bg-white dark:bg-dark ">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                ICM Cost-Sheet
              </div>
              <div className="mt-1">
                <EButton
                  className="mr-1 mb-1"
                  variant={"save"}
                  onClick={HandleSave}
                >
                  Save
                </EButton>
                <EButton className="mr-1 mb-1" variant={"update"}>
                  Update
                </EButton>
                <EButton className="mr-1 mb-1" variant={"update"}>
                  Print
                </EButton>
                <EButton
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={Refresh}
                >
                  Refresh
                </EButton>
                <EButton className="mr-1 mb-1" variant={"print"}>
                  Back
                </EButton>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 ">
            <div className="lg:col-span-8 col-span-12 dark:bg-body-color dark:bg-opacity-10">
              <div className="grid grid-cols-12  gap-x-2 ">
                <div className="lg:col-span-3  md:col-span-5 col-span-12 ">
                  <Einput
                    type="text"
                    title="Customer ID"
                    name="Cust_Id"
                    value={formData.IcmMst?.Cust_Id}
                    handleInputChange={handleinput}
                    onKeyDown={(e) => {
                      if (e.key === "Tab") {
                        handleNewCarSaleData();
                      }
                    }}
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-4 col-span-12  ">
                  <Einput
                    type="text"
                    title="Invoice No"
                    name="DMS_Inv"
                    value={formData.IcmMst?.DMS_Inv}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2   md:col-span-4 col-span-12  ">
                  <Einput
                    type="text"
                    title="File No"
                    name="File_No"
                    value={formData.IcmMst?.File_No}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2   md:col-span-4 col-span-12  ">
                  <Einput
                    type="date"
                    title="Date"
                    name="INV_Date"
                    value={formData.IcmMst?.INV_Date}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2   md:col-span-4 col-span-12  ">
                  <Einput
                    type="date"
                    title="Booking Date"
                    name="Book_Date"
                    value={formData.IcmMst?.Book_Date}
                    handleInputChange={handleinput}
                  />
                </div>
              </div>
              <div className="grid grid-cols-12 gap-x-2   shadow-signUp p-2">
                <div className="col-span-12 mb-2 bg-white dark:bg-input">
                  <Box
                    sx={{
                      maxWidth: { xs: 320, sm: 480, lg: 1000 },
                    }}
                  >
                    <Tabs
                      value={activeTab}
                      onChange={handleChange}
                      variant="scrollable"
                      scrollButtons="auto"
                      sx={{
                        minHeight: 36,
                      }}
                    >
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 0
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            General Info.
                          </span>
                        }
                        sx={{
                          minHeight: 36,
                          padding: "6px 12px",
                        }}
                      />
                      <Tab
                        // label="Cost & Offers"
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 1
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Cost & Offers
                          </span>
                        }
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        // label="Other Info."
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 2
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Other Info.
                          </span>
                        }
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 3
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Exchange Vehicle
                          </span>
                        }
                        // label="Exchange Vehicle"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 4
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Financial Posting
                          </span>
                        }
                        // label="Financial Posting"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 5
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Finance Payout
                          </span>
                        }
                        // label="Finance Payout"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 6
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Docs
                          </span>
                        }
                        // label="Docs"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 7
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            Invoice
                          </span>
                        }
                        // label="Invoice"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 8
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                          >
                            EW
                          </span>
                        }
                        // label="EW"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                    </Tabs>
                  </Box>
                </div>

                {/* Tab content with animation */}
                <div className="col-span-12 lg:h-[450px] h-full">
                  <SwitchTransition>
                    <CSSTransition
                      key={activeTab}
                      timeout={300}
                      classNames="slide-up"
                    >
                      <div>
                        {activeTab === 0 && (
                          <GeneralInfo DropDownData={DropDownData} />
                        )}
                        {activeTab === 1 && (
                          <CostOffer DropDownData={DropDownData} />
                        )}
                        {activeTab === 2 && (
                          <OtherDetails DropDownData={DropDownData} />
                        )}
                        {activeTab === 3 && (
                          <Exchange DropDownData={DropDownData} />
                        )}
                        {activeTab === 4 && (
                          <FinancialPosting DropDownData={DropDownData} />
                        )}
                        {activeTab === 5 && (
                          <FinancePayout DropDownData={DropDownData} />
                        )}
                        {activeTab === 6 && (
                          <DocUpload DropDownData={DropDownData} />
                        )}
                        {activeTab === 7 && (
                          <Invoice DropDownData={DropDownData} />
                        )}
                        {activeTab === 8 && <EW DropDownData={DropDownData} />}
                      </div>
                    </CSSTransition>
                  </SwitchTransition>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 col-span-12 shadow-signUp p-2 dark:bg-primary dark:bg-opacity-10">
              <div className="grid grid-cols-12 gap-x-2">
                {" "}
                <div className="lg:col-span-3  md:col-span-5 col-span-12 ">
                  <Eselect
                    title="Verified Status"
                    option={delivered}
                    name="ICM_Verified"
                    initialValue={formData.IcmMst?.ICM_Verified?.toString()}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-4 col-span-12  ">
                  <Einput
                    type="date"
                    title="Verified Date"
                    name="Verify_Date"
                    value={formData.IcmMst?.Verify_Date}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-3  md:col-span-5 col-span-12 ">
                  <Eselect
                    title="Delivered?"
                    option={delivered}
                    name="Veh_Del"
                    initialValue={formData.IcmMst?.Veh_Del?.toString()}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-4 col-span-10  ">
                  <Einput
                    type="date"
                    title="Delivered date"
                    name="Delv_Date"
                    value={trimTimeFromIsoDate(formData.IcmMst?.Delv_Date)}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-12   md:col-span-4 col-span-10  ">
                  <SmallTitle text={"Cost Summary"} />
                  <hr className=" bg-body-color" />
                </div>
                <div className="col-span-12  max-h-[400px] overflow-y-auto">
                  <div className="grid grid-cols-12  gap-x-2  ">
                    <Summary />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Tvtabs;
