"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import Acheckbox from "@/components/atoms/Checkbox";
import { LiaRupeeSignSolid } from "react-icons/lia";
import AButton from "@/components/atoms/Buttton";
import { BsPersonLinesFill } from "react-icons/bs";
import { MdOutlineFormatListNumbered } from "react-icons/md";
import { FaIdCard } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";
import { useFormData } from "./Context/FormDataContext";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselectuser";
import AinputDate from "@/components/atoms/dateInput";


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

const mssfoption = [
  { value: "Yes", label: "Yes" },
  { value: "No", label: "No" },
]

const Financeform = ({
  back,
  rowdata,
  branch,
  financer,
  setShowStates,
  dataapi,
  frompayout
}) => {
  const [form1Data, setForm1Data] = useState({
    ERP_DSE_NAME: "",
    ERP_TL_NAME: "",
    TRAN_ID: null,
    Tran_Type: null,
    DRD_ID: null,
    INV_No: "",
    INV_Date: "",
    DMS_Inv: "",
    Cust_Id: "",
    File_No: "",
    File_Date: "",
    drpTitle: "",
    drpTitl: "",
    Ledg_Name: "",
    Ledg_Add1: "",
    Ledg_Add2: "",
    Teh_Code: "",
    Stat_Code: "",
    Ph1: "",
    Email_Id: "",
    drpCustType: null,
    Pin_Code: "",
    Pan_No: "",
    GST_No: "",
    Nomi_Name: "",
    Rel_Code: "",
    NDOB: "",
    Fin_Code: "",
    Br_Code: "",
    Fin_Dono: "",
    Pymt_Mode: null,
    Modl_Grp: null,
    Modl_Code: null,
    Veh_Clr: null,
    Chas_Id: null,
    Chas_No: "",
    Engn_No: "",
    DMS_DSE: null,
    ERP_DSE: null,
    DMS_TL: null,
    ERP_TL: null,
    Spl_Rem: "",
    Fin_Payout: null,
    DSE_Payout: null,
    Veh_Cost: null,
    Totl_Disc: null,
    OnRoad_Price: null,
    Rect_Tot: null,
    Bank_Rcpt: null,
    Net_Bal: null,
    User_Code: null,
    PC_Name: "",
    ENTR_DATE: "",
    ENTR_TIME: null,
    ServerId: null,
    EXPORT_TYPE: null,
    Loc_Code: null,
    Veh_Del: null,
    Del_Date: "",
    Org_Loc: null,
    DO_AMT: null,
    VIN: "",
    Del_CustId: "",
    FFin_Code: "",
    FBr_Code: "",
    FPymt_Mode: "",
    FERP_DSE: "",
    FERP_TL: "",
    Payout_Rate: null,
    Payout_Amt: null,
    Payout_GST: 18,
    Net_Payout: null,
    FLoan_Status: "",
    FLoan_Date: "",
    FBank_Name: "",
    FAccount_No: "",
    FRecd_Amt: null,
    FCredit_Ref: "",
    FRemark: "",
    Delv_Date: "",
    Full_Pymt: null,
    PO_No: "",
    PO_Date: "",
    PO_Amt: null,
    Prty_Name_1: "",
    Party_Trf_Amt_1: null,
    Party_Rem_1: "",
    Prty_Name_2: "",
    Party_Trf_Amt_2: null,
    Party_Rem_2: "",
    Prty_Name_3: "",
    Party_Trf_Amt_3: null,
    Party_Rem_3: "",
    PF_Charges: null,
    Old_Car_Status: "",
    Temp_No: "",
    FORM16: null,
    GP_Seq: "",
    GP_Prefix: "",
    GP_DATETIME: "",
    FUEL_TYPE: "",
    DO_Pymt_Recd: null,
    TV_Pymt_Recd: null,
    TV_Pymt_Date: "",
    TV_JV_No: "",
    PO_Pymt_Recd: null,
    GM_Rem: "",
    IsMgmt: null,
    DMS_FINANCIER: "",
    TV_AMT: null,
    Ledg_Acnt: null,
    EW_Pending: null,
    FT_Pending: null,
    AC_Pending: null,
    Disc_Apr_by: "",
    Prty_Name_4: "",
    Party_Trf_Amt_4: null,
    Party_Rem_4: "",
    Prty_Name_5: "",
    Party_Trf_Amt_5: null,
    Party_Rem_5: "",
    Prty_Name_6: "",
    Party_Trf_Amt_6: null,
    Party_Rem_6: "",
    Prty_Trf_Acnt_Id_1: "",
    Prty_Trf_Acnt_Id_2: "",
    Prty_Trf_Acnt_Id_3: "",
    Prty_Trf_Acnt_Id_4: "",
    Prty_Trf_Acnt_Id_5: "",
    Prty_Trf_Acnt_Id_6: "",
    Dist_Code: "",
    Village: "",
    Aadhar_No: "",
    FASTAG_Number: "",
    mssf_id: "",
    PRICE_DT: "",
    DUAL_TONE: "",
    ICM_Verified: "",
    Verify_Date: "",
    Verify_By: "",
    DO_Pymt_Recd_Date: "",
    ADNL_MGA_DISC: "",
    tran_id: "",
    fdo_date: "",
    d_perc: null,
    fpfcharge: null,
    invoice_num: "",
    date: "",
    gstAmount1: null,
    totalfin: null,
    gstinc: null,
    finreceivedate: "",
    d_amt: "",
    loan_account_number: null,
    loan_amount: null
  });
  const { formData, setFormData } = useFormData();
  const [isClicked, setIsClicked] = useState(false)

  const user = useCurrentUser();
  const [empcode, setEmpcode] = useState([]);

  const update = async () => {
    if (form1Data.loan_amount == null || form1Data.loan_amount == '') {
      Swal.fire({
        icon: "info",
        title: "Kindly Fill Amount Considered For Payout",
        text: "",
      })
      return;
    }
    if (form1Data.loan_amount > 4000000) {
      Swal.fire({
        icon: "info",
        title: "Payout Amount",
        text: "Amount Considered For Payout Cannot Be Greater Then 40 Lacs",
      })
      return;
    }
    if (form1Data.fdo_date == null || form1Data.fdo_date == '') {
      Swal.fire({
        icon: "info",
        title: "Kindly Fill Finance Do Date",
        text: "",
      })
      return;
    }
    if (new Date(form1Data.fdo_date) > new Date()) {
      Swal.fire({
        icon: "error",
        title: "The date cannot be in the future",
        text: "Please select a valid date.",
      });
      return;
    }
    if (form1Data.tPayout_Rate == null || form1Data.tPayout_Rate == '' || form1Data.tPayout_Rate <= 0) {
      Swal.fire({
        icon: "info",
        title: "Kindly Fill Amount Tentative Payout",
        text: "The payout rate must be greater than 0.",
      });
      return;
    }

    if (Number(form1Data.totalfin) === 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Please enter a valid Net Payout amount greater than 0.",
      });
      return;
    }

    
    if (form1Data.mssf == '' || form1Data.mssf == null) {
      Swal.fire({
        icon: "info",
        title: "MSSF",
        text: "Kindly Fill Mssf (yes / no)",
      });
      return;
    }
    if (form1Data.mssf == 'Yes' && (form1Data.mssf_id == '' || form1Data.mssf_id == null)) {
      Swal.fire({
        icon: "info",
        title: "MSSF ID",
        text: "Kindly Fill Mssf ID",
      });
      return;
    }
    if (form1Data.mssf == 'No' && (form1Data.mssf_reason == '' || form1Data.mssf_reason == null)) {
      Swal.fire({
        icon: "info",
        title: "MSSF Reason",
        text: "Kindly Fill Reason Of No Mssf Number",
      });
      return;
    }
    const data = {
      icm_ext: [
        {
          tran_id: form1Data.tran_id,
          fdo_date: form1Data.fdo_date,
          d_perc: form1Data.d_perc,
          fpfcharge: form1Data.fpfcharge,
          invoice_num: form1Data.invoice_num,
          date: form1Data.date,
          gstAmount1: form1Data.gstAmount1,
          totalfin: frompayout ? form1Data.totalfin : null,
          gstinc: form1Data.gstinc,
          finreceivedate: form1Data.finreceivedate,
          d_amt: form1Data.d_amt,
          tPayout_Rate: frompayout ? null : form1Data.tPayout_Rate,
          ttotalfin: frompayout ? null : form1Data.totalfin,
          executive_payout: form1Data.executive_payout,
          Taxable_Amt: form1Data.Taxable_Amt,
          mssf: form1Data.mssf,
          mssf_reason: form1Data.mssf_reason,
          findse: form1Data.findse,
          Payout_Received_Amount: form1Data.Payout_Received_Amount,
          Payout_TDS: form1Data.Payout_TDS,
          fin_branch: form1Data.fin_branch
        },
      ],
      icm_mst: [
        {
          ERP_DSE_NAME: form1Data.ERP_DSE_NAME,
          ERP_TL_NAME: form1Data.ERP_TL_NAME,
          TRAN_ID: form1Data.TRAN_ID,
          Tran_Type: form1Data.Tran_Type,
          DRD_ID: form1Data.DRD_ID,
          INV_No: form1Data.INV_No,
          INV_Date: form1Data.INV_Date,
          DMS_Inv: form1Data.DMS_Inv,
          Cust_Id: form1Data.Cust_Id,
          File_No: form1Data.File_No,
          File_Date: form1Data.File_Date,
          drpTitle: form1Data.drpTitle,
          drpTitl: form1Data.drpTitl,
          Ledg_Name: form1Data.Ledg_Name,
          Ledg_Add1: form1Data.Ledg_Add1,
          Ledg_Add2: form1Data.Ledg_Add2,
          Teh_Code: form1Data.Teh_Code,
          Stat_Code: form1Data.Stat_Code,
          Ph1: form1Data.Ph1,
          Email_Id: form1Data.Email_Id,
          drpCustType: form1Data.drpCustType,
          Pin_Code: form1Data.Pin_Code,
          Pan_No: form1Data.Pan_No,
          GST_No: form1Data.GST_No,
          Nomi_Name: form1Data.Nomi_Name,
          Rel_Code: form1Data.Rel_Code,
          NDOB: form1Data.NDOB,
          Fin_Code: form1Data.Fin_Code,
          Br_Code: form1Data.Br_Code,
          Fin_Dono: form1Data.Fin_Dono,
          Pymt_Mode: form1Data.Pymt_Mode,
          Modl_Grp: form1Data.Modl_Grp,
          Modl_Code: form1Data.Modl_Code,
          Veh_Clr: form1Data.Veh_Clr,
          Chas_Id: form1Data.Chas_Id,
          Chas_No: form1Data.Chas_No,
          Engn_No: form1Data.Engn_No,
          DMS_DSE: form1Data.DMS_DSE,
          ERP_DSE: form1Data.ERP_DSE,
          DMS_TL: form1Data.DMS_TL,
          ERP_TL: form1Data.ERP_TL,
          Spl_Rem: form1Data.Spl_Rem,
          Fin_Payout: form1Data.Fin_Payout,
          DSE_Payout: form1Data.DSE_Payout,
          Veh_Cost: form1Data.Veh_Cost,
          Totl_Disc: form1Data.Totl_Disc,
          OnRoad_Price: form1Data.OnRoad_Price,
          Rect_Tot: form1Data.Rect_Tot,
          Bank_Rcpt: form1Data.Bank_Rcpt,
          Net_Bal: form1Data.Net_Bal,
          User_Code: form1Data.User_Code,
          PC_Name: form1Data.PC_Name,
          ENTR_DATE: form1Data.ENTR_DATE,
          ENTR_TIME: form1Data.ENTR_TIME,
          ServerId: form1Data.ServerId,
          EXPORT_TYPE: form1Data.EXPORT_TYPE,
          Loc_Code: form1Data.Loc_Code,
          Veh_Del: form1Data.Veh_Del,
          Del_Date: form1Data.Del_Date,
          Org_Loc: form1Data.Org_Loc,
          DO_AMT: form1Data.DO_AMT,
          VIN: form1Data.VIN,
          Del_CustId: form1Data.Del_CustId,
          FFin_Code: form1Data.FFin_Code,
          FBr_Code: form1Data.FBr_Code,
          FPymt_Mode: form1Data.FPymt_Mode,
          FERP_DSE: form1Data.FERP_DSE,
          FERP_TL: form1Data.FERP_TL,
          Payout_Rate: form1Data.Payout_Rate,
          Payout_Amt: form1Data.Payout_Amt,
          Payout_GST: form1Data.Payout_GST,
          Net_Payout: form1Data.Net_Payout,
          FLoan_Status: form1Data.FLoan_Status,
          FLoan_Date: form1Data.FLoan_Date,
          FBank_Name: form1Data.FBank_Name,
          FAccount_No: form1Data.FAccount_No,
          FRecd_Amt: form1Data.FRecd_Amt,
          FCredit_Ref: form1Data.FCredit_Ref,
          FRemark: form1Data.FRemark,
          Delv_Date: form1Data.Delv_Date,
          Full_Pymt: form1Data.Full_Pymt,
          PO_No: form1Data.Full_Pymt,
          PO_Date: form1Data.PO_Date,
          PO_Amt: form1Data.PO_Amt,
          Prty_Name_1: form1Data.Prty_Name_1,
          Party_Trf_Amt_1: form1Data.Party_Trf_Amt_1,
          Party_Rem_1: form1Data.Party_Rem_1,
          Prty_Name_2: form1Data.Prty_Name_2,
          Party_Trf_Amt_2: form1Data.Party_Trf_Amt_2,
          Party_Rem_2: form1Data.Party_Rem_2,
          Prty_Name_3: form1Data.Prty_Name_3,
          Party_Trf_Amt_3: form1Data.Party_Trf_Amt_3,
          Party_Rem_3: form1Data.Party_Rem_3,
          PF_Charges: form1Data.PF_Charges,
          Old_Car_Status: form1Data.Old_Car_Status,
          Temp_No: form1Data.Temp_No,
          FORM16: form1Data.FORM16,
          GP_Seq: form1Data.GP_Seq,
          GP_Prefix: form1Data.GP_Prefix,
          GP_DATETIME: form1Data.GP_DATETIME,
          FUEL_TYPE: form1Data.FUEL_TYPE,
          DO_Pymt_Recd: form1Data.DO_Pymt_Recd,
          TV_Pymt_Recd: form1Data.TV_Pymt_Recd,
          TV_Pymt_Date: form1Data.TV_Pymt_Date,
          TV_JV_No: form1Data.TV_JV_No,
          PO_Pymt_Recd: form1Data.PO_Pymt_Recd,
          GM_Rem: form1Data.GM_Rem,
          IsMgmt: form1Data.IsMgmt,
          DMS_FINANCIER: form1Data.DMS_FINANCIER,
          TV_AMT: form1Data.TV_AMT,
          Ledg_Acnt: form1Data.Ledg_Acnt,
          EW_Pending: form1Data.EW_Pending,
          FT_Pending: form1Data.FT_Pending,
          AC_Pending: form1Data.AC_Pending,
          Disc_Apr_by: form1Data.Disc_Apr_by,
          Prty_Name_4: form1Data.Prty_Name_4,
          Party_Trf_Amt_4: form1Data.Party_Trf_Amt_4,
          Party_Rem_4: form1Data.Party_Rem_4,
          Prty_Name_5: form1Data.Prty_Name_5,
          Party_Trf_Amt_5: form1Data.Party_Trf_Amt_5,
          Party_Rem_5: form1Data.Party_Rem_5,
          Prty_Name_6: form1Data.Prty_Name_6,
          Party_Trf_Amt_6: form1Data.Party_Trf_Amt_6,
          Party_Rem_6: form1Data.Party_Rem_6,
          Prty_Trf_Acnt_Id_1: form1Data.Prty_Trf_Acnt_Id_1,
          Prty_Trf_Acnt_Id_2: form1Data.Prty_Trf_Acnt_Id_2,
          Prty_Trf_Acnt_Id_3: form1Data.Prty_Trf_Acnt_Id_3,
          Prty_Trf_Acnt_Id_4: form1Data.Prty_Trf_Acnt_Id_4,
          Prty_Trf_Acnt_Id_5: form1Data.Prty_Trf_Acnt_Id_5,
          Prty_Trf_Acnt_Id_6: form1Data.Prty_Trf_Acnt_Id_6,
          Dist_Code: form1Data.Dist_Code,
          Village: form1Data.Village,
          Aadhar_No: form1Data.Aadhar_No,
          FASTAG_Number: form1Data.FASTAG_Number,
          mssf_id: form1Data.mssf_id,
          PRICE_DT: form1Data.PRICE_DT,
          DUAL_TONE: form1Data.DUAL_TONE,
          ICM_Verified: form1Data.ICM_Verified,
          Verify_Date: form1Data.Verify_Date,
          Verify_By: form1Data.Verify_By,
          DO_Pymt_Recd_Date: form1Data.DO_Pymt_Recd_Date,
          ADNL_MGA_DISC: form1Data.ADNL_MGA_DISC,
        },
      ],
      username: user?.name,
      newcar: [
        {
          loan_type: form1Data.loan_type,
          financer: form1Data.financer,
          fin_dono: form1Data.fin_dono,
          fin_do_date: form1Data.fin_do_date,
          fin_doamt: form1Data.fin_doamt,
          fin_paymt_recd: form1Data.fin_paymt_recd,
          finpaymtrec_date: form1Data.finpaymtrec_date,
          losNo: form1Data.losNo,
          mssf_id: form1Data.mssf_id,
          roi: form1Data.roi,
          tendermonth: form1Data.tendermonth,
          cust_id: form1Data.cust_id,
          vin: form1Data.vin,
          inv_no: form1Data.inv_no,
          date: form1Data.date,
          entertime: form1Data.entertime,
          loc_code: form1Data.loc_code,
          export_type: form1Data.export_type,
          username: user?.name,
          loan_account_number: form1Data.loan_account_number,
          loan_amount: form1Data.loan_amount,
        },
      ],
    };
    // setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/updatefinance1`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      )
      Swal.fire({
        icon: "success",
        title: "Updated  Successfully",
        text: "",
      })
      setShowStates(false, true);
      dataapi();
      setIsClicked(false)

    } catch (err) {
      setIsClicked(false)

      console.log(err)
    }


  };

  
  
  const handleInputChange = (name, value) => {

    if (name === "gstinc") {
      if (user?.FINANCE_GST_INCLUDED === 1) {
        // Always keep it checked (true)
        setForm1Data((prevData) => ({
          ...prevData,
          gstinc: true,
        }));
        return;
      } 
      else if (user?.FINANCE_GST_INCLUDED === 2) {
        // Always keep it unchecked (false)
        setForm1Data((prevData) => ({
          ...prevData,
          gstinc: false,
        }));
        return;
      } 
      else {
        // When == 0 → allow user toggle freely
        setForm1Data((prevData) => ({
          ...prevData,
          gstinc: value,
        }));
        return;
      }
    }
    
    if (name === 'fdo_date') {
      setForm1Data((prevData) => ({
        ...prevData,
        [name]: value,
        FLoan_Date: value
      }))
    }
    if (name === 'loan_amount' && value > 4000000) {
      Swal.fire({
        icon: "info",
        title: "Payout Amount",
        text: "Amount Considered For Payout Cannot Be Greater Then 40 Lacs",
      })
    } else if (name === 'tPayout_Rate' && (value < 0.1 || value > 5)) {
      if (value < 0.1) {
        Swal.fire({
          icon: "info",
          title: "tentative Payout %",
          text: "Tentative Payout Cannot Be less Then 0.1",
        })
      }
      if (value > 5) {
        Swal.fire({
          icon: "info",
          title: "tentative Payout %",
          text: "Tentative Payout Cannot Be Greater Then 5",
        })
      }
    }
    else {
      setForm1Data((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  function handleInputChange1(name, value) {
    // Force uppercase
    value = value.toUpperCase();
  
    // Allow only alphabets and spaces
    if (value !== "" && !/^[A-Z\s]*$/.test(value)) {
      showSideAlert("Please enter only alphabets", "Oops...");
      return;
    }
  
    // Limit to 15 characters total (including spaces)
    if (value.length > 15) {
      showSideAlert("Maximum 15 characters allowed", "Oops...");
      return;
    }
  
    setForm1Data((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  console.log(user, "user")

  useEffect(() => {
    const fetchData = async () => {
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
          Branch: response.data.branch,
          fintype: response.data.fintype,
        }));
        setEmpcode(response.data.emp)
      } catch (err) {
        console.log(err)
      }
    };


    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
          {
            multi_loc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setEmpcode(response.data.emp)
      } catch (err) {
        console.log(err)
      }
    }
    fetchData()
  }, [])

  const yy = () => {
    setForm1Data(rowdata);
  };

  const calculateShortPayment = () => {
    let financeDoAmt = parseFloat(form1Data.DO_AMT);
    // let financePaymentReceived = parseFloat(form1Data.DO_Pymt_Recd);
    let financePaymentReceived = parseFloat(form1Data.loan_amount);
    if (isNaN(financeDoAmt) && !isNaN(financePaymentReceived)) {
      let shortPayment = -financePaymentReceived;
      setForm1Data((prevData) => ({
        ...prevData,
        Short_Payment: shortPayment.toFixed(2),
      }));
    } else if (!isNaN(financeDoAmt)) {
      if (!isNaN(financePaymentReceived)) {
        let shortPayment = financeDoAmt - financePaymentReceived;
        setForm1Data((prevData) => ({
          ...prevData,
          Short_Payment: shortPayment.toFixed(2),
        }));
      } else {
        setForm1Data((prevData) => ({
          ...prevData,
          Short_Payment: financeDoAmt.toFixed(2),
        }));
      }
    } else {
      setForm1Data((prevData) => ({
        ...prevData,
        Short_Payment: "",
      }));
    }
  };

  const calculateGrosspayoutandtaxableamt = () => {
    let financePaymentReceived = parseFloat(form1Data.loan_amount);
    // let financePaymentReceived = parseFloat(form1Data.DO_Pymt_Recd);
    let subventionPercentage = parseFloat(form1Data.d_perc);
    let PayoutPercentage = parseFloat(form1Data.Payout_Rate) || parseFloat(form1Data.tPayout_Rate);
    console.log(PayoutPercentage, "PayoutPercentage")
    let subventionAmt = parseFloat(form1Data.d_amt);

    let executivePayout = form1Data.executive_payout ? parseFloat(form1Data.executive_payout) : 0;

    // Ensure all required fields are filled
    if (!isNaN(financePaymentReceived) && !isNaN(PayoutPercentage)) {
      let grosspayout = (financePaymentReceived * PayoutPercentage) / 100;
      console.log(grosspayout, "grosspayout")
      console.log(subventionPercentage, "subventionPercentage")

      console.log(subventionAmt, "subventionAmt")

      // Check if either subvention percentage or amount is filled
      if (!isNaN(subventionPercentage) || !isNaN(subventionAmt)) {
        let Subvention = !isNaN(subventionPercentage)
          ? (financePaymentReceived * subventionPercentage) / 100
          : subventionAmt;
        let taxableamt = (grosspayout * 100) / 118;
        console.log(taxableamt,'taxableamt')
        setForm1Data((prevData) => ({
          ...prevData,
          d_amt: Subvention.toFixed(2),
          Payout_Amt: grosspayout.toFixed(2),
          Taxable_Amt: taxableamt.toFixed(2),
        }));
      } else {
          console.log('taxableamt')
        // If neither subvention percentage nor amount is filled
        setForm1Data((prevData) => ({
          ...prevData,
          Payout_Amt: grosspayout.toFixed(2),
          Taxable_Amt:  ((grosspayout * 100) / 118).toFixed(2),
        }));
      }
    }
  };

  const calculateNetPayout = () => {
     let financePaymentReceived = parseFloat(form1Data.loan_amount);
    let PayoutPercentage = parseFloat(form1Data.Payout_Rate) || parseFloat(form1Data.tPayout_Rate);
    console.log(PayoutPercentage, "PayoutPercentage")
      let grosspayout = (financePaymentReceived * PayoutPercentage) / 100;
    if (form1Data.gstinc == true) {
     
      let payoutamt = (grosspayout * 100) / 118;
      let gstamt = grosspayout - payoutamt;
      let executivePayout = form1Data.executive_payout ? parseFloat(form1Data.executive_payout) : 0;
      setForm1Data((prevData) => ({
        ...prevData,
        Fin_Payout: (payoutamt).toFixed(2),
        gstAmount1: gstamt.toFixed(2),
        totalfin: grosspayout.toFixed(2),
      }));
    } else {
      let gstAmount = (grosspayout * 18) / 100;
      let netpay = grosspayout + gstAmount;
      setForm1Data((prevData) => ({
        ...prevData,
        Fin_Payout: (grosspayout).toFixed(2),
        gstAmount1: gstAmount.toFixed(2),
        totalfin: netpay.toFixed(2),
        Taxable_Amt: (grosspayout).toFixed(2)
      }));
    }
  };


  useEffect(() => {
    yy();
  }, []);

  useEffect(() => {
    if (!frompayout) {
      calculateShortPayment();
      calculateGrosspayoutandtaxableamt();
      calculateNetPayout();
    }
  }, [
    form1Data.DO_Pymt_Recd,
    form1Data.DO_AMT,
    form1Data.Payout_Rate,
    form1Data.tPayout_Rate,
    form1Data.d_perc,
    form1Data.Payout_Amt,
    form1Data.d_amt,
    form1Data.Taxable_Amt,
    form1Data.gstinc,
    form1Data.executive_payout,
    form1Data.loan_amount
  ]);
  const reverseCalculateNetPayout = () => {
    let totalfin = parseFloat(form1Data.totalfin);
    let executivePayout = parseFloat(form1Data.executive_payout);
    let gstinc = form1Data.gstinc;
    if (!isNaN(totalfin) && !isNaN(executivePayout)) {
      let taxableAmt, gstAmount;
      taxableAmt = (totalfin) / 1.18;
      gstAmount = taxableAmt * 0.18;
      setForm1Data((prevData) => ({
        ...prevData,
        Taxable_Amt: taxableAmt.toFixed(2),
        gstAmount1: gstAmount.toFixed(2),
        Fin_Payout: totalfin.toFixed(2),
      }));
    }
  };

  const reverseCalculateGrosspayoutandtaxableamt = () => {
    let Taxable_Amt = parseFloat(form1Data.Taxable_Amt);
    if (!isNaN(Taxable_Amt)) {
      let grosspayout = Taxable_Amt - parseFloat(form1Data.executive_payout);
      setForm1Data((prevData) => ({
        ...prevData,
        Payout_Amt: grosspayout.toFixed(2),
      }));
    }
  };

  const reverseCalculatePayoutRate = () => {
    console.log(form1Data,'form1Data')
    let totalfin = parseFloat(form1Data.totalfin);
    let loan_amount = parseFloat(form1Data.loan_amount);

    if (!isNaN(totalfin) && !isNaN(loan_amount)) {
      let Payout_Rate = (totalfin / loan_amount) * 100;
      setForm1Data((prevData) => ({
        ...prevData,
        Payout_Rate: Payout_Rate.toFixed(2),
      }));
    }
  };

  const runReverseCalculations = () => {
    // reverseCalculateNetPayout();
    // reverseCalculateGrosspayoutandtaxableamt();
    reverseCalculatePayoutRate()
  };

  useEffect(() => {
    if (frompayout) {
      if (form1Data.totalfin) {
        runReverseCalculations();
      }
    }
  }, [form1Data.totalfin, form1Data.gstinc, form1Data.executive_payout, form1Data.Taxable_Amt, form1Data.Payout_Amt, form1Data.loan_amount]);

  useEffect(() => {
    yy();
  }, []);


  useEffect(() => {
    if (!frompayout) {
      if (form1Data.tPayout_Rate) {
        calculateGrosspayoutandtaxableamt();
        calculateNetPayout();
      }
    }
  }, [form1Data.tPayout_Rate]);

  const MssfReason = [
    { value: 'Other Dealer BKG', label: 'Other Dealer BKG' },
    { value: 'Not Logged', label: 'Not Logged' }
  ]
  return (
    <div>
      <div className="grid grid-cols-12 gap-3">
        <div className="lg:col-span-6 col-span-12 shadow dark:bg-primary dark:bg-opacity-10 pb-5 rounded-b">
          <div className="rounded-t col-span-12 bg-white dark:bg-dark mb-2 px-6 py-.5">
            <div className=" items-center justify-between gap-4">
              <h1 className="px-1 py-2 font-semibold text-base lg:text-xl  text-pretty  uppercase">
                Fill By ICM Team
              </h1>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 pr-2 pl-2  ">
            <div className="relative lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="Cust_Id"
                type="text"
                title="Customer ID"
                value={form1Data.Cust_Id}
                disabled
              />
              <FaIdCard className="absolute top-8 right-2 h-5 w-8 " />
            </div>
            <div className=" lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="DMS_Inv"
                type="text"
                title="Invoice No."
                value={form1Data.DMS_Inv}
                disabled
              />
            </div>
            <div className="  relative lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="Ledg_Name"
                type="text"
                title="Customer Name"
                value={form1Data.Ledg_Name}
                disabled
              />
              <BsPersonLinesFill className="absolute top-8 right-2 h-5 w-8  " />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="VIN"
                type="text"
                title="VIN"
                value={form1Data.VIN}
                disabled
              />
            </div>
            <div className=" lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="Chas_No"
                type="text"
                title="Chassis No."
                value={form1Data.Chas_No}
                disabled
              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <SelectSearch
                title="Branch"
                options={formData.Branch}
                selectedValue={
                  form1Data.Loc_Code ? form1Data.Loc_Code.toString() : null
                }
                handleInputChange={handleInputChange}
                name="Loc_Code"
                disabled
              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <SelectSearch
                title="Financier/HYP"
                options={formData.Financer}
                selectedValue={form1Data.Fin_Code}
                handleInputChange={handleInputChange}
                name={"Fin_Code"}
                disabled
              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <SelectSearch
                title="Fin Type"
                options={formData.fintype}
                name={"Pymt_Mode"}
                selectedValue={
                  form1Data.Pymt_Mode ? form1Data.Pymt_Mode.toString() : null
                }
                handleInputChange={handleInputChange}
                disabled
              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <AinputDate
                handleInputChange={handleInputChange}
                name="finreceivedate"
                type="date"
                title="Finance Received Date"
                value={form1Data.finreceivedate}
                disabled

              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="ModelName"
                type="text"
                title="Model Group"
                value={form1Data.Model_Group}
                disabled

              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="ERP_TL_NAME"
                type="text"
                title="ERPTL"
                value={form1Data.ERP_TL_NAME}
                disabled

              />
            </div>
            <div className="lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="ERP_DSE_NAME"
                type="text"
                title="ERPDSE"
                value={form1Data.ERP_DSE_NAME}
                disabled
              />
            </div>
            <div className="lg:col-span-6 col-span-12 flex gap-x-2">
              <SelectSearch
                title="Mssf (Yes / No)"
                options={mssfoption}
                name={"mssf"}
                selectedValue={form1Data.mssf}
                handleInputChange={handleInputChange}
              />
              <Ainput
                handleInputChange={handleInputChange}
                name="mssf_id"
                type="text"
                title="MSSF ID"
                value={form1Data.mssf_id}
                disabled={form1Data.mssf === 'No'}
              />
            </div>
            {form1Data.mssf === 'No' && (
              <div className="col-span-6 flex gap-x-2">
                <SelectSearch
                  title="Reason Of No Mssf Number"
                  options={MssfReason}
                  selectedValue={form1Data.mssf_reason}
                  handleInputChange={handleInputChange}
                  name="mssf_reason"
                />
                {/* <Ainput
                  handleInputChange={handleInputChange}
                  name="mssf_reason"
                  type="text"
                  title="Reason Of No Mssf Number"
                  value={form1Data.mssf_reason}
                /> */}
              </div>
            )}
            {/* {(user?.Comp_Code.toLowerCase() != 'seva-23' && user?.Comp_Code.toLowerCase() != 'kmpl-20' && user?.Comp_Code.toLowerCase() != 'stest-23') &&
              <div className="lg:col-span-6 col-span-12">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="roi"
                  type="text"
                  title="roi"
                  value={form1Data.roi}
                />
              </div>
            } */}
            {/* {(user?.Comp_Code.toLowerCase() != 'seva-23' && user?.Comp_Code.toLowerCase() != 'kmpl-20' && user?.Comp_Code.toLowerCase() != 'stest-23') &&
              <div className="lg:col-span-6 col-span-12">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="tendermonth"
                  type="text"
                  title="Tenure Month"
                  value={form1Data.tendermonth}
                />
              </div>
            } */}

            <div className="col-span-6 flex gap-x-2">
              <Ainput
                handleInputChange={handleInputChange}
                name="findse"
                type="text"
                title="Finance Dse"
                value={form1Data?.findse}
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 col-span-12 shadow dark:bg-primary dark:bg-opacity-10 pb-5 rounded-b">
          <div className="rounded-t col-span-12 bg-white dark:bg-dark  mb-2 px-6 py-.5">
            <div className="md:flex items-center justify-between gap-4">
              <h1 className="px-1 py-2 font-semibold ml-10 md:ml-0 text-pretty text-base lg:text-xl uppercase">
                Fill By Finance Team
              </h1>
              <div className="flex gap-x-2">
                <Button variant={"update"} onClick={update}>
                  update
                </Button>
                {/* <AButton text="rowdata" color="save" onClick={() => console.log(form1Data.findsename  )} /> */}
                <Button variant={"print"} onClick={back}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 pl-2 pr-2 ">
            <div className=" relative lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                disabled={frompayout}
                name="loan_account_number"
                type="text"
                title="Loan Account Number"

                value={form1Data.loan_account_number}
              />
              <MdOutlineFormatListNumbered className="absolute top-8 right-3 h-5 w-8 " />
            </div>
            <div className=" relative lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange1}
                name="fin_branch"
                redlabel="***"
                type="text"
                title="Financer Branch"
                value={form1Data.fin_branch}
              />
            </div>

            <div className=" relative lg:col-span-6 col-span-12">
              {/* <MdOutlineFormatListNumbered className="absolute top-8 right-3 h-5 w-8 " /> */}
              <Ainput
                handleInputChange={handleInputChange}
                disabled={frompayout}
                name="DO_AMT"
                type="number"
                title={`Loan Amount`}
                disabled
                value={form1Data.DO_AMT}
              />
           
            </div>
            <div className="lg:col-span-3 col-span-12">
              <Ainput
                redlabel="***"
                disabled={frompayout}
                handleInputChange={handleInputChange}
                name="fdo_date"
                type="date"
                title="finance Do Date"
                value={form1Data.fdo_date}
              />
            </div>
            <div className="lg:col-span-3 col-span-12">
              <Ainput
                disabled={frompayout}
                handleInputChange={handleInputChange}
                name="FLoan_Date"
                type="date"
                title="Loan Dis. Date"
                value={form1Data.FLoan_Date}
              />
            </div>
            <div className=" relative lg:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                redlabel="***"
                
                name="loan_amount"
                type="number"
                title="Loan Amount"
                title={'Amount Considered for Payout( Disb Amt.)'}
                value={form1Data.loan_amount}
              />
              <MdOutlineFormatListNumbered className="absolute top-8 right-3 h-5 w-8 " />
            </div>
            <div className={`${frompayout ? 'lg:col-span-3' : 'lg:col-span-3'} col-span-12`}>
              <Ainput
                handleInputChange={handleInputChange}
                redlabel="***"
                disabled={frompayout}
                name="tPayout_Rate"
                type="number"
                title="tentative Payout %"
                value={form1Data.tPayout_Rate}
              />
            </div>
            {
              frompayout && (
                <div className="lg:col-span-3 col-span-12 ">
                  <Ainput
                    handleInputChange={handleInputChange}
                    name="Payout_Rate"
                    type="number"
                    disabled={frompayout}
                    title="Actual Payout %"
                    value={form1Data.Payout_Rate}
                  />
                </div>
              )
            }
            <div className={`col-span-3`}>
              <Ainput
                handleInputChange={handleInputChange}
                name="executive_payout"
                type="number"
                title={`Executive Payout`}
                value={form1Data.executive_payout}
                disabled
                className="hover:cursor-not-allowed"
              />
            </div>

            <div className={`${frompayout ? 'col-span-3' : 'col-span-6'} `}>
              <Ainput
                handleInputChange={handleInputChange}
                name="Payout_Amt"
                type="number"
                title={`Gross Payout`}
                value={form1Data.Payout_Amt}
                disabled
                className="hover:cursor-not-allowed"
              />
            </div>
            {/* {(user?.Comp_Code.toLowerCase() != 'seva-23' && user?.Comp_Code.toLowerCase() != 'kmpl-20' && user?.Comp_Code.toLowerCase() != 'stest-23') &&
              <div className="lg:col-span-3 col-span-12 ">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="d_perc"
                  disabled={frompayout}
                  type="text"
                  title="Subvention%"
                  value={form1Data.d_perc}
                />
              </div>
            } */}

            {/* {(user?.Comp_Code.toLowerCase() != 'seva-23' && user?.Comp_Code.toLowerCase() != 'kmpl-20' && user?.Comp_Code.toLowerCase() != 'stest-23') &&
              <div className=" relative lg:col-span-3 col-span-12 ">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="d_amt"
                  type="number"
                  disabled={frompayout}
                  title="Subvention Amt."
                  value={form1Data.d_amt}
                />
                <LiaRupeeSignSolid className="absolute top-7 right-2 h-5 w-8  " />
              </div>
            } */}
            <div className={`${frompayout ? 'col-span-3' : 'col-span-6'} `}>

              <Ainput
                handleInputChange={handleInputChange}
                name="Taxable_Amt"
                type="number"
                title="Tax. Amt."
                disabled
                redlabel={`(E.P.+Gross)`}
                value={form1Data.Taxable_Amt}
              />
              {/* <LiaRupeeSignSolid className="absolute top-7 right-2 h-5 w-8" /> */}
            </div>
            {!frompayout && (
            <div className=" relative lg:col-span-3 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="Fin_Payout"
                type="number"
                title="Payout Amt."
                disabled
                value={form1Data.Fin_Payout}
              />
              <LiaRupeeSignSolid className="absolute top-7 right-2 h-5 w-8" />
            </div>
            )}
            {/* {!frompayout && ( */}
              <div className="lg:col-span-3 col-span-12 mt-5">
                <Acheckbox
                  name={"gstinc"}
                  label={"GST INCLUDED"}
                  value={form1Data.gstinc}
                  handleInputChange={handleInputChange}
                  disabled={frompayout}
                />
              </div>
              {/* )}  */}
            <div className=" relative lg:col-span-3 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="gstAmount1"
                type="number"
                title="GST Amt."
                value={form1Data.gstAmount1}
                disabled
                className="hover:cursor-not-allowed"
              />
              <LiaRupeeSignSolid className="absolute top-7 right-2 h-5 w-8" />
            </div>
            <div className="lg:col-span-3 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                name="Payout_GST"
                type="text"
                title="GST %"
                disabled
                value={form1Data.Payout_GST || 18}
              />
            </div>
            {frompayout && (
              <div className={`${frompayout ? 'col-span-3' : 'col-span-12'} `}>
                <Ainput
                  handleInputChange={handleInputChange}
                  name="ttotalfin"
                  type="number"
                  title=" tentative Net Payout"
                  value={form1Data.ttotalfin}
                  disabled
                  className="hover:cursor-not-allowed"
                />
                {/* <LiaRupeeSignSolid className="absolute top-7 right-2 h-5 w-8" /> */}
              </div>
            )}

            <div className={`${frompayout ? 'col-span-3' : 'col-span-12'} `}>
              <Ainput
                handleInputChange={handleInputChange}
                name="totalfin"
                type="number"
                title={frompayout ? (form1Data.payout_type === 'payout_2' ? 'Actual Net  (Second Payout)' : form1Data.payout_type === 'payout_3' ? 'Actual Net  (Third Payout)' : 'Actual Net Payout') : 'Net Payout'}
                value={form1Data.totalfin}
                disabled={frompayout === 'preinvoice' ? false : true}
                className="hover:cursor-not-allowed"
              />
            </div>
            {frompayout === 'payment' && (
              <div className="col-span-6">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="Payout_Received_Amount"
                  type="number"
                  title={'Payout Received Amount'}
                  value={form1Data?.Payout_Received_Amount}
                  className="hover:cursor-not-allowed"
                />
              </div>
            )}
            {frompayout === 'payment' && (
              <div className="col-span-6">
                <Ainput
                  handleInputChange={handleInputChange}
                  name="Payout_TDS"
                  type="number"
                  title={'TDS Amount'}
                  value={form1Data?.Payout_TDS}
                  className="hover:cursor-not-allowed"
                />
              </div>
            )}
            <div className="text-ellipsis whitespace-nowrap  w-full mx-auto col-span-12">
              <div className="text-exit">
                {form1Data.payout_type === 'payout_2' ? 'Fill Actual Payout For The Second Time Payout Received' : form1Data.payout_type === 'payout_3' ? 'Fill Actual Payout For The Third Time Payout Received' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />

    </div>
  );
};

export default Financeform;
