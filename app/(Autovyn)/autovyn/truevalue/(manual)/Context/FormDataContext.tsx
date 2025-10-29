import React, { createContext, useState, useContext } from "react";

interface FormData {
  Comp_Code: string | null;
  Created_by: string | null;
  valueforsave: boolean;
  DoView: boolean;
  valueforupdate: boolean;
  printvalue: boolean;
  invoiceapi: boolean;
  printvaluepur: boolean;
  gstinc: boolean;
  TYPE: number | null;
  IsPurchase: boolean;
  KM: boolean;
  EV_NAME: boolean;
  LedgStateCheck: number | null;
  clickedonthenondelivered: boolean;
  clickedonpendingpurchase: boolean;
  EditPurICMFlag: boolean;
  clickedondelivered: boolean;
  disableallpurchase: boolean;
  Salebutton: boolean;
  images: any;
  ImgSourseArray: any;
  TvIcmMst: {
    TvDo: string | null;
    DoDate: Date | null;
    DoNo: number | null;
    PUR_TRAN_TYPE: number | string | null;
    SALE_REMARKS: string | null;
    CAN_RES: string | null;
    CAN_RES1: string | null;
    DMS_DOC: string | null;
    Fin_Appr: string | null;
    VERF_DATE: string | null;
    Running_Date: string | null;
    UTD: string | null;
    LOC_CODE: string | null;
    TV_PUR_INV: string | null;
    TV_PUR_INV_DMS: string | null;
    TV_SALE_INV: string | null;
    CUST_ID: string | null;
    FILE_NO: string | null;
    ICM_SAVE_DATE: Date | null;
    VEHREGNO: string | null;
    OwnerStat: string | null;
    InsuStatus: string | null;
    CHAS_NO: string | null;
    ENGINE_NO: string | null;
    SELLER_NAME: number | string | null;
    MODEL_VARIANT: string | null;
    MODEL_VAR: string | null;
    REG_YEAR: string | null;
    VEH_TYPE: string | null;
    PURCHASE_COST: number | null;
    PUR_EVAL_NAME: string | null;
    SALE_CUST_TYPE: string | null;
    SALE_CUST_CODE: number | null;
    KM_DRIVEN: number | null;
    SALE_CUST_MOB: string | null;
    SALE_CUST_ADD: string | null;
    SALE_CUST_PINCD: string | null;
    SALE_CUST_PAN: string | null;
    DMS_SALE_INV: string | null;
    SALE_CUST_CITY: number | null;
    SALE_CUST_STATE: number | null;
    PUR_CUST_STATE: number | null;
    SALE_CUST_GST: string | null;
    SALE_FINANCIER: number | null;
    SALE_FIN_TYPE: number | null;
    SALE_FIN_DONO: string | null;
    SALE_EXEC_DESG: string | null;
    SALE_EXEC_NAME: string | null;
    SALE_STOCK_TYPE: string | null;
    DELV_STAT: number | null;
    DELV_DATE: Date | null;
    REMARKS: string | null;
    SALE_DATE: Date | null;
    PUR_DATE: Date | null;
    SALE_BOOK: number | string | null;
    PUR_BOOK: number | string | null;
    DRD_ID_SALE: number | null;
    totalTableAmount: number | null;
    pendingamtafterfinace: number | null;
    short: number | null;
    totalexpenses: number | null;
    VEH_STAT: string | null;
    RC_VAL_UPTO: Date | null;
    INSU_VAL_UPTO: Date | null;
    LOAN_AMT: number | null;
    CHALLAN_AMT: number | null;
    DOC_TRF_CHRGS: number | null;
    FIN_AMT: number | null;
    FIN_APPR_2: number | null;
    CHALLAN_DATE: Date | null;
    REG_DATE: Date | null;
    APPR_21_STAT: number | null;
    APPR_22_STAT: number | null;
    APPR_23_STAT: number | null;
    Export_Type: number | null;
    Purchase_Type: number | null;
  };
  TvIcmDtl: {
    GSTINC: boolean | null;
    SRNO: number | null;
    PURCHASE_COST: number | null;
    RF_BODYSHOP: number | null;
    RF_WORKSHOP: number | null;
    RF_TEFLON: number | null;
    RF: number | null;
    PUR_MGA_EXP: number | null;
    PUR_INS_EXP: number | null;
    PUR_WARR_EXP: number | null;
    PUR_MNGMT_EXP: number | null;
    PUR_EXCH_EXP: number | null;
    PUR_FUEL_EXP: number | null;
    PUR_INTEREST_EXP: number | null;
    PUR_OTHER_EXP: number | null;
    PUR_TOPUP_EXP: number | null;
    PUR_CARLOAN_EXP: number | null;
    EXPECT_SALEPERCT: number | null;
    EXPECT_SALEVAL: number | null;
    FIN_DO_AMT: number | null;
    FIN_PF_CHRG: number | null;
    NET_FIN_AMT: number | null;
    SALE_INV_AMT: number | null;
    GST_PERCT: number | null;
    GST_AMT: number | null;
    TOTAL_MARGIN: number | null;
    TOTAL_VALUE: number | null;
    SALE_RTO: number | null;
    SALE_INS: number | null;
    SALE_EW: number | null;
    SALE_OC: number | null;
    SALE_PUC: number | null;
    SALE_DISC: number | null;
    TTL_CTC: number | null;
    NET_PNL: number | null;
    MO1: number | null;
    MO2: number | null;
    MO3: number | null;
    MO4: number | null;
    PUR_CARR_EXP: number | null;
    SALE_TCS_PERCT: number | null;
    SALE_TCS: number | null;
  };
}

const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    Comp_Code: null,
    Created_by: null,
    DoView: false,
    valueforsave: false,
    valueforupdate: true,
    EditPurICMFlag: false,
    printvalue: true,
    printvaluepur: true,
    gstinc: true,
    TYPE: 1,
    IsPurchase: false,
    disableallpurchase: false,
    clickedonthenondelivered: false,
    clickedonpendingpurchase: true,
    clickedondelivered: false,
    Salebutton: true,
    invoiceapi: false,
    KM: true,
    EV_NAME: true,
    LedgStateCheck: null,
    images: null,
    ImgSourseArray: null,
    TvIcmMst: {
      TvDo: null,
      DoDate: null,
      DoNo: null,
      PUR_TRAN_TYPE: null,
      SALE_REMARKS: null,
      CAN_RES: null,
      CAN_RES1: null,
      DMS_DOC: null,
      Fin_Appr: null,
      VERF_DATE: null,
      Running_Date: null,
      UTD: null,
      LOC_CODE: null,
      TV_PUR_INV: null,
      TV_PUR_INV_DMS: null,
      OwnerStat: null,
      InsuStatus: null,
      TV_SALE_INV: null,
      CUST_ID: null,
      FILE_NO: null,
      ICM_SAVE_DATE: null,
      VEHREGNO: null,
      CHAS_NO: null,
      ENGINE_NO: null,
      SELLER_NAME: null,
      MODEL_VARIANT: null,
      MODEL_VAR: null,
      REG_YEAR: null,
      VEH_TYPE: null,
      PURCHASE_COST: null,
      PUR_EVAL_NAME: null,
      SALE_CUST_TYPE: null,
      SALE_CUST_CODE: null,
      KM_DRIVEN: null,
      SALE_CUST_MOB: null,
      SALE_CUST_ADD: null,
      SALE_CUST_PINCD: null,
      SALE_CUST_PAN: null,
      SALE_CUST_CITY: null,
      SALE_CUST_STATE: null,
      SALE_STOCK_TYPE: null,
      SALE_CUST_GST: null,
      SALE_FINANCIER: null,
      SALE_FIN_TYPE: null,
      SALE_FIN_DONO: null,
      SALE_EXEC_DESG: null,
      SALE_EXEC_NAME: null,
      DELV_STAT: null,
      DELV_DATE: null,
      REMARKS: null,
      SALE_DATE: null,
      SALE_BOOK: null,
      PUR_BOOK: null,
      PUR_DATE: null,
      PUR_CUST_STATE: null,
      totalTableAmount: null,
      pendingamtafterfinace: null,
      short: null,
      totalexpenses: null,
      DRD_ID_SALE: null,
      VEH_STAT:  null,
      RC_VAL_UPTO: null,
      INSU_VAL_UPTO:  null,
      LOAN_AMT: null,
      CHALLAN_AMT: null,
      DOC_TRF_CHRGS: null,
      FIN_AMT: null,
      CHALLAN_DATE: null,
      REG_DATE: null,
      FIN_APPR_2: null,
      APPR_21_STAT: null,
      APPR_22_STAT: null,
      APPR_23_STAT: null,
      Export_Type: null,
      Purchase_Type: null,
    },
    TvIcmDtl: {
      GSTINC: true,
      SRNO: null,
      PURCHASE_COST: null,
      RF_BODYSHOP: null,
      RF_WORKSHOP: null,
      RF_TEFLON: null,
      RF: null,
      PUR_MGA_EXP: null,
      PUR_INS_EXP: null,
      PUR_WARR_EXP: null,
      PUR_MNGMT_EXP: null,
      PUR_EXCH_EXP: null,
      PUR_FUEL_EXP: null,
      PUR_INTEREST_EXP: null,
      PUR_OTHER_EXP: null,
      PUR_TOPUP_EXP: null,
      PUR_CARLOAN_EXP: null,
      EXPECT_SALEPERCT: null,
      EXPECT_SALEVAL: null,
      FIN_DO_AMT: null,
      FIN_PF_CHRG: null,
      DMS_SALE_INV: null,
      NET_FIN_AMT: null,
      SALE_INV_AMT: null,
      GST_PERCT: null,
      GST_AMT: null,
      TOTAL_MARGIN: null,
      TOTAL_VALUE: null,
      SALE_RTO: null,
      SALE_INS: null,
      SALE_EW: null,
      SALE_OC: null,
      SALE_PUC: null,
      SALE_DISC: null,
      TTL_CTC: null,
      NET_PNL: null,
      MO1: null,
      MO2: null,
      MO3: null,
      MO4: null,
      PUR_CARR_EXP: null,
      SALE_TCS_PERCT: null,
      SALE_TCS: null

    },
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
    Comp_Code: null,
    Created_by: null,
    DoView: false,
    valueforsave: false,
    valueforupdate: true,
    EditPurICMFlag: false,
    printvalue: true,
    printvaluepur: true,
    gstinc: true,
    TYPE: 1,
    IsPurchase: false,
    clickedonthenondelivered: false,
    clickedonpendingpurchase: true,
    disableallpurchase: false,
    clickedondelivered: false,
    Salebutton: true,
    invoiceapi: false,
    KM: true,
    EV_NAME: true,
    LedgStateCheck: null,
    images: null,
    ImgSourseArray: null,
    TvIcmMst: {
      TvDo: null,
      DoDate: null,
      DoNo: null,
      PUR_TRAN_TYPE: null,
      SALE_REMARKS: null,
      CAN_RES: null,
      CAN_RES1: null,
      DMS_DOC: null,
      Fin_Appr: null,
      VERF_DATE: null,
      Running_Date: null,
      UTD: null,
      LOC_CODE: null,
      TV_PUR_INV: null,
      TV_PUR_INV_DMS: null,
      TV_SALE_INV: null,
      CUST_ID: null,
      FILE_NO: null,
      ICM_SAVE_DATE: null,
      VEHREGNO: null,
      CHAS_NO: null,
      ENGINE_NO: null,
      SELLER_NAME: null,
      MODEL_VARIANT: null,
      MODEL_VAR: null,
      REG_YEAR: null,
      VEH_TYPE: null,
      PURCHASE_COST: null,
      PUR_EVAL_NAME: null,
      SALE_CUST_TYPE: null,
      SALE_CUST_CODE: null,
      KM_DRIVEN: null,
      SALE_CUST_MOB: null,
      SALE_CUST_ADD: null,
      OwnerStat: null,
      InsuStatus: null,
      SALE_CUST_PINCD: null,
      SALE_CUST_PAN: null,
      SALE_CUST_CITY: null,
      SALE_STOCK_TYPE: null,
      DMS_SALE_INV: null,
      SALE_CUST_STATE: null,
      SALE_CUST_GST: null,
      SALE_FINANCIER: null,
      SALE_FIN_TYPE: null,
      SALE_FIN_DONO: null,
      SALE_EXEC_DESG: null,
      SALE_EXEC_NAME: null,
      DELV_STAT: null,
      DELV_DATE: null,
      REMARKS: null,
      SALE_DATE: null,
      SALE_BOOK: null,
      PUR_BOOK: null,
      PUR_DATE: null,
      PUR_CUST_STATE: null,
      totalTableAmount: null,
      pendingamtafterfinace: null,
      short: null,
      totalexpenses: null,
      DRD_ID_SALE: null,
      VEH_STAT:  null,
      RC_VAL_UPTO: null,
      INSU_VAL_UPTO:  null,
      LOAN_AMT: null,
      CHALLAN_AMT: null,
      DOC_TRF_CHRGS: null,
      FIN_AMT: null,
      CHALLAN_DATE: null,
      REG_DATE: null,
      FIN_APPR_2: null,
      APPR_21_STAT: null,
      APPR_22_STAT: null,
      APPR_23_STAT: null,
      Export_Type: null,
      Purchase_Type: null,
    },
    TvIcmDtl: {
      GSTINC: true,
      SRNO: null,
      PURCHASE_COST: null,
      RF_BODYSHOP: null,
      RF_WORKSHOP: null,
      RF_TEFLON: null,
      RF: null,
      PUR_MGA_EXP: null,
      PUR_INS_EXP: null,
      PUR_WARR_EXP: null,
      PUR_MNGMT_EXP: null,
      PUR_EXCH_EXP: null,
      PUR_FUEL_EXP: null,
      PUR_INTEREST_EXP: null,
      PUR_OTHER_EXP: null,
      PUR_TOPUP_EXP: null,
      PUR_CARLOAN_EXP: null,
      EXPECT_SALEPERCT: null,
      EXPECT_SALEVAL: null,
      FIN_DO_AMT: null,
      FIN_PF_CHRG: null,
      NET_FIN_AMT: null,
      SALE_INV_AMT: null,
      GST_PERCT: null,
      GST_AMT: null,
      TOTAL_MARGIN: null,
      TOTAL_VALUE: null,
      SALE_RTO: null,
      SALE_INS: null,
      SALE_EW: null,
      SALE_OC: null,
      SALE_PUC: null,
      SALE_DISC: null,
      TTL_CTC: null,
      NET_PNL: null,
      MO1: null,
      MO2: null,
      MO3: null,
      MO4: null,
      PUR_CARR_EXP: null,
      SALE_TCS_PERCT: null,
      SALE_TCS: null
    },
  });

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};
