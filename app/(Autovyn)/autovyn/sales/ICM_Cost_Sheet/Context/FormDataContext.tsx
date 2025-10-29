import React, { createContext, useState, useContext } from "react";

interface FormData {
  User_Id: string | null;
  IcmMst: {
    Loc_Code: string | null;
    drpTitle: string | null;
    Ledg_Name: string | null;
    drpTitl: string | null;
    Ledg_Add1: string | null;
    Ledg_Add2: string | null;
    Village: string | null;
    Dist_Code: string | null;
    Teh_Code: string | null;
    Stat_Code: string | null;
    Ph1: string | null;
    drpCustType: string | null;
    Email_Id: string | null;
    Cust_Id: string | null;
    MSSF_Id: string | null;
    Pin_Code: string | null;
    Aadhar_No: Date | null;
    Pan_No: string | null;
    GST_No: string | null;
    DMS_FINANCIER: string | null;
    Fin_Code: number | string | null;
    Br_Code: string | null;
    DO_AMT: number | null;
    PF_Charges: number | null;
    Fin_Dono: number | null;
    PO_No: number | null;
    PO_Amt: number | null;
    PO_Date: string | null;
    Modl_Grp: number | null;
    Modl_Code: number | null;
    Veh_Desc: string | null;
    Veh_Clr: string | null;
    Key_No: string | null;
    VIN: string | null;
    Chas_No: number | null;
    Engn_No: number | null;
    DMS_DSE: number | null;
    ERP_DSE: string | null;
    DMS_TL: number | null;
    ERP_TL: number | null;
    DMS_Inv: string | null;
    File_No: string | null;
    INV_Date: string | null;
    Book_Date: string | null;
    ICM_Verified: string | null;
    Verify_Date: string | null;
    Veh_Del: string | null;
    Delv_Date: string | null;
    PURCHASE_COST: string | null;
    FORM16: string | null;
    Pymt_Mode: string | null;
    DO_pymt_Recd: string | null;
    Totl_Disc: string | null;
    OnRoad_Price: string | null;
    Rect_Tot: string | null;
    Bank_Rcpt: string | null;
    TV_AMT: string | null;
    Net_Bal: string | null;
    Veh_Cost: number | null;
    INV_No: number | null;
    Fin_Payout: number | null;
    DSE_Payout: number | null;
    Del_CustId: number | null;
    CheckPanCard: number | null;
    Form60: boolean,


    GP_Seq: number | null;
  };
  IcmDtl: {
    MRP_Price: number | null;
    TCS_PERC: number | null;
    EW_Date: string | null;
    drp_RTO: number | null;
    RTO_Pric: number | null;
    RC_Card: number | null;
    Choice_No: number | null;
    drpInsu: number | null;
    Ins_Pric: number | null;
    drpEW: number | null;
    EW_Pric: number | null;
    drpMGA: number | null;
    Nexa_Card: number | null;
    MGA_Pric: number | null;
    PAN_Card: number | null;
    FasTag: number | null;
    Fastag_Id: number | null;
    Card_Charges: number | null;
    NonMGA_Oth: number | null;
    VAS_Sale: number | null;
    MGA_Labor: number | null;
    Sankool: number | null;
    Seva_Oth: number | null;
    Cons_Disc: number | null;
    Exch_Disc: number | null;
    Corp_Disc: number | null;
    MI1_Date: string | null;
    MI2_Date: string | null;
    RIPS1_Disc: number | null;
    TV_SALE_INV: String | number | null;
    RIPS2_Disc: number | null;
    RIPS3_Disc: number | null;
    MDS_Offer: number | null;
    MSSF: number | null;
    Emp_Disc_MSIL: number | null;
    Emp_Disc_DLR: number | null;
    Adnl_Disc: number | null;
    ISLK: number | null;
    RMK: number | null;
    Adnl_Disc_MSIL: number | null;
    RTO_Pric2: number | null;
    drpRTO: number | null;
    RTO_FIN_PYMT_REF: number | null;
    PPC_Chrgs: number | null;
    Parking_Tax: number | null;
    NonMGA_Chrgs: number | null;
    HPN_Chrgs: number | null;
    Cons_Disc1: number | null;
    Buffer_Disc: number | null;
    Emp_Disc: number | null;
    EXCHANGE: number | null;
    SCRAP: number | null;
    AdnlDisc_Remark: number | null;
    MCP_Chrgs: number | null;
    Meter_Patti: number | null;
    EW_PolicyNo: number | null;
    MI_PolicyNo: number | null;


    Insu_Policy_Amt: number | null;
    EW_Policy_Amount: number | null;
    CCP_Policy_Amt: number | null;
    MGA_Policy_Amt: number | null;
    EW_Policy_Date: number | null;


  };
  BhatiaInv: {
    GODW_SEQ: number | null;
    MODEL_INV: number | null;
    SALE_INV_PREFIX: string | null;
    Invoice_No: string | null;
    Modl_Desc: string | null;
    Gst_Perc: number | null;
    Cess_Perc: number | null;
    HSN_No: number | null;
    VIN_INV: string | null;
    Ledger_Name: string | null;
    Engn_No: string | null;
    Financier: string | null;
    Color: string | null;
    Cust_Catg: number | null;
    DHI_No: string | null;
    DHI_Date: string | null;
    Taxi_Veh: string | null;
    Place_of_Supply: string | null;
    SR_NUM: string | null;
    TC_NUMBER: string | null;
    Param_Address: string | null;
    Temp_Address: string | null;
    Basic_Price: number | null;
    Cons_Disc: number | null;
    MSSF_Disc: number | null;
    Corp_Disc: number | null;
    Spl_Scheme_Disc: number | null;
    Exch_Disc: number | null;
    Tot_Disc_Inv: number | null;
    Assessable_Value: number | null;
    CGST_Amt: number | null;
    SGST_Amt: number | null;
    IGST_Amt: number | null;
    Cess_Amt: number | null;
    TCS_AMT: number | null;
    Totl_Amt: number | null;
    Veh_Class: string | null;
    Fuel_Type: string | null;
    Maker_Name: string | null;
    Cyl_Cnt: number | null;
    HP_CC: number | null;
    Seat_Cap: number | null;
    Mfg_Year: string | null;
    Unld_Wt: number | null;
    Frnt_Axle: number | null;
    Modl_GVW: number | null;
    Euro_Type: string | null;
    Body_Type: string | null;
    PI_Date: string | null;
    Pre_Inv_Dtl: string | null;
    Taxi_Vehicle: string | null;
    Print_Inov_Copy: string | null;
    Invoice_Date: string | null;
    ENG_Prefix: string | null;
    Inv_Dtl: string | null;
    Invoice_Cust_Code: string | null;
  };
  ExchVeh: {
    OldRegno_1: string | null;
    OldChasNo_1: string | null;
    oldEngno_1: string | null;
    Relation_1: string | null;
    Exch_Type_1: string | null;
    TV_Evaluator_1: string | null;
    Party_Name_1: string | null;
    TVCust_Id_1: string | null;
    TV_PAN_1: string | null;
    OldModel_1: string | null;
    OldMfgYr_1: string | null;
    OldKm_1: string | null;
    OldAmount_1: number | null;
    TV_PurcAmt_1: number | null;
    Loan_Paid_1: number | null;
    Thirdparty_InsuAmt_1: number | null;
    TV_NetAmt_1: number | null;
    TV_JV_No: string | null;
    TV_Pymt_Date: string | null;
    TV_Pymt_Recd: number | null;
    Refurb_Est_1: number | null;
    Refurb_Act_1: number | null;
    Notes_1: string | null;
    OldRegno_2: string | null;
    OldChasNo_2: string | null;
    oldEngno_2: string | null;
    Relation_2: string | null;
    Exch_Type_2: string | null;
    TV_Evaluator_2: string | null;
    Party_Name_2: string | null;
    TVCust_Id_2: string | null;
    TV_PAN_2: string | null;
    OldModel_2: string | null;
    OldMfgYr_2: string | null;
    OldKm_2: string | null;
    OldAmount_2: number | null;
    TV_PurcAmt_2: number | null;
    Loan_Paid_2: number | null;
    Thirdparty_InsuAmt_2: number | null;
    TV_NetAmt_2: number | null;
    TV_JV_No2: string | null;
    TV_Pymt_Date2: string | null;
    TV_Pymt_Recd2: number | null;
    Refurb_Est_2: number | null;
    Refurb_Act_2: number | null;
    Notes_2: string | null;
    OldRegno_3: string | null;
    OldChasNo_3: string | null;
    oldEngno_3: string | null;
    Relation_3: string | null;
    Exch_Type_3: string | null;
    TV_Evaluator_3: string | null;
    Party_Name_3: string | null;
    TVCust_Id_3: string | null;
    TV_PAN_3: string | null;
    OldModel_3: string | null;
    OldMfgYr_3: string | null;
    OldKm_3: string | null;
    OldAmount_3: number | null;
    TV_PurcAmt_3: number | null;
    Loan_Paid_3: number | null;
    Thirdparty_InsuAmt_3: number | null;
    TV_NetAmt_3: number | null;
    TV_JV_No3: string | null;
    TV_Pymt_Date3: string | null;
    TV_Pymt_Recd3: number | null;
    Refurb_Est_3: number | null;
    Refurb_Act_3: number | null;
    Notes_3: string | null;
  };
  BHATIAEW: {
    EW_Branch: string | null,
    EW_Type: string | null,
    EW_No: string | null,
    EW_Prefix: string | null,
    EW_Dated: string | null,
    EW_Amt: string | null,
    EW_Valid_Upto: string | null,
    EW_KMS: string | null,
    EW_Basic: string | null,
    EW_CGST: string | null,
    EW_SGST: string | null,
    EW_IGST: string | null,
    TOTAL_PRICE: string | null,
  }
  ImgSourseArray: [];
  NonMga: [];
  Spot_Inc: [];
  FinancialPosting:[];
};

const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    User_Id: null,
    IcmMst: {
      Loc_Code: null,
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
      Pin_Code: null,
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
      PURCHASE_COST: null,
      FORM16: null,
      Pymt_Mode: null,
      DO_pymt_Recd: null,
      Totl_Disc: null,
      OnRoad_Price: null,
      Rect_Tot: null,
      Bank_Rcpt: null,
      TV_AMT: null,
      Net_Bal: null,
      Veh_Cost: null,
      INV_No: null,
      Fin_Payout: null,
      DSE_Payout: null,
      Form60: false,
      Del_CustId: null,
      CheckPanCard: null,




      GP_Seq: null,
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
      TV_SALE_INV: null,
      ISLK: null,
      RMK: null,
      Adnl_Disc_MSIL: null,
      RTO_Pric2: null,
      drpRTO: null,
      RTO_FIN_PYMT_REF: null,
      PPC_Chrgs: null,
      Parking_Tax: null,
      NonMGA_Chrgs: null,
      HPN_Chrgs: null,
      Cons_Disc1: null,
      Buffer_Disc: null,
      Emp_Disc: null,
      EXCHANGE: null,
      SCRAP: null,
      AdnlDisc_Remark: null,
      MCP_Chrgs: null,
      Meter_Patti: null,
      EW_PolicyNo: null,
      MI_PolicyNo: null,


      Insu_Policy_Amt: null,
      EW_Policy_Amount: null,
      CCP_Policy_Amt: null,
      MGA_Policy_Amt: null,
      EW_Policy_Date: null,
    },
    BhatiaInv: {
      GODW_SEQ: null,
      MODEL_INV: null,
      SALE_INV_PREFIX: null,
      Invoice_No: null,
      Modl_Desc: null,
      Gst_Perc: null,
      Cess_Perc: null,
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
      Invoice_Date: null,
      ENG_Prefix: null,
      Inv_Dtl: null,
      Invoice_Cust_Code: null,
    },
    ExchVeh: {
      OldRegno_1: null,
      OldChasNo_1: null,
      oldEngno_1: null,
      Relation_1: null,
      Exch_Type_1: null,
      TV_Evaluator_1: null,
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
      OldRegno_2: null,
      OldChasNo_2: null,
      oldEngno_2: null,
      Relation_2: null,
      Exch_Type_2: null,
      TV_Evaluator_2: null,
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
      OldRegno_3: null,
      OldChasNo_3: null,
      oldEngno_3: null,
      Relation_3: null,
      Exch_Type_3: null,
      TV_Evaluator_3: null,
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
    BHATIAEW: {
    EW_Branch: null,
    EW_Type: "BHATIA EXTENDED WARRANTY",
    EW_No: null,
    EW_Prefix: null,
    EW_Dated: null,
    EW_Amt: null,
    EW_Valid_Upto: null,
    EW_KMS: "100000",
    EW_Basic: null,
    EW_CGST: null,
    EW_SGST: null,
    EW_IGST: null,
    TOTAL_PRICE: null,
    },
    ImgSourseArray: [],
    NonMga: [],
    Spot_Inc: [],
    FinancialPosting: []
    
  },
  setFormData: () => {},
});

export const useFormData = () => {
  return useContext(FormDataContext);
};

interface FormDataProviderProps {
  children: React.ReactNode;
}

export const FormDataProvider: React.FC<FormDataProviderProps> = ({
  children,
}) => {
  const [formData, setFormData] = useState<FormData>({
    User_Id: null,
    IcmMst: {
      Loc_Code: null,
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
      Pin_Code: null,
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
      PURCHASE_COST: null,
      FORM16: null,
      Pymt_Mode: null,
      DO_pymt_Recd: null,
      Totl_Disc: null,
      OnRoad_Price: null,
      Rect_Tot: null,
      Bank_Rcpt: null,
      TV_AMT: null,
      Net_Bal: null,
      Veh_Cost: null,
      INV_No: null,
      DSE_Payout: null,
      Fin_Payout: null,
      Form60: false,
      Del_CustId: null,
      CheckPanCard: null,


      GP_Seq: null,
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
      TV_SALE_INV: null,
      RIPS3_Disc: null,
      MDS_Offer: null,
      MSSF: null,
      Emp_Disc_MSIL: null,
      Emp_Disc_DLR: null,
      Adnl_Disc: null,
      ISLK: null,
      RMK: null,
      Adnl_Disc_MSIL: null,
      RTO_Pric2: null,
      drpRTO: null,
      RTO_FIN_PYMT_REF: null,
      PPC_Chrgs: null,
      Parking_Tax: null,
      NonMGA_Chrgs: null,
      HPN_Chrgs: null,
      Cons_Disc1: null,
      Buffer_Disc: null,
      Emp_Disc: null,
      EXCHANGE: null,
      SCRAP: null,
      AdnlDisc_Remark: null,
      MCP_Chrgs: null,
      Meter_Patti: null,
      EW_PolicyNo: null,
      MI_PolicyNo: null,
     

      Insu_Policy_Amt: null,
      EW_Policy_Amount: null,
      CCP_Policy_Amt: null,
      MGA_Policy_Amt: null,
      EW_Policy_Date: null,


    },
    BhatiaInv: {
      GODW_SEQ: null,
      MODEL_INV: null,
      SALE_INV_PREFIX: null,
      Invoice_No: null,
      Modl_Desc: null,
      Gst_Perc: null,
      Cess_Perc: null,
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
      Invoice_Date: null,
      ENG_Prefix: null,
      Inv_Dtl: null,
      Invoice_Cust_Code: null,
    },
    ExchVeh: {
      OldRegno_1: null,
      OldChasNo_1: null,
      oldEngno_1: null,
      Relation_1: null,
      Exch_Type_1: null,
      TV_Evaluator_1: null,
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
      OldRegno_2: null,
      OldChasNo_2: null,
      oldEngno_2: null,
      Relation_2: null,
      Exch_Type_2: null,
      TV_Evaluator_2: null,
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
      OldRegno_3: null,
      OldChasNo_3: null,
      oldEngno_3: null,
      Relation_3: null,
      Exch_Type_3: null,
      TV_Evaluator_3: null,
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
    BHATIAEW: {
    EW_Branch: null,
    EW_Type: "BHATIA EXTENDED WARRANTY",
    EW_No: null,
    EW_Prefix: null,
    EW_Dated: null,
    EW_Amt: null,
    EW_Valid_Upto: null,
    EW_KMS: "100000",
    EW_Basic: null,
    EW_CGST: null,
    EW_SGST: null,
    EW_IGST: null,
    TOTAL_PRICE: null,
    },
    ImgSourseArray: [],
    NonMga: [], 
    Spot_Inc: [],
    FinancialPosting: []

  });

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};
