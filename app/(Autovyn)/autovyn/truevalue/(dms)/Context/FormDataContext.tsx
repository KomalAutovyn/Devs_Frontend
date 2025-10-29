import React, { createContext, useState, useContext } from "react";

interface FormData {
  Comp_Code: string|null;
  Created_by: string|null;
  valueforsave:boolean;
  valueforupdate:boolean;
  printvalue:boolean;
  gstinc:boolean;
  verify:boolean;
  clickedonthenondelivered:boolean,
  clickedondelivered:Boolean,
  clickedonPurchase:boolean,
  clickedonSale:Boolean,
  TvIcmMst: {
    SALE_REMARKS: string|null;
    TV_PUR_INV: string|null;
    TV_SALE_INV: string|null;
    CUST_ID: string|null;
    FILE_NO: string|null;
    ICM_SAVE_DATE: Date|null;
    VEHREGNO: string|null;
    CHAS_NO: string|null;
    ENGINE_NO: string|null;
    SELLER_NAME: string|null;
    MODEL_VARIANT: string|null;
    REG_YEAR: string|null;
    VEH_TYPE: string|null;
    PURCHASE_COST: number|null;
    PUR_EVAL_NAME: string|null;
    SALE_CUST_TYPE: string|null;
    SALE_CUST_CODE: number|null;
    SALE_CUST_MOB: string|null;
    SALE_CUST_ADD: string|null;
    SALE_CUST_PINCD: string|null;
    SALE_CUST_PAN: string|null;
    SALE_CUST_CITY: number|null;
    SALE_CUST_STATE: number|null;
    SALE_CUST_GST: string|null;
    SALE_FINANCIER: number|null;
    SALE_FIN_TYPE: number|null;
    SALE_FIN_DONO: string|null;
    SALE_EXEC_DESG: string|null;
    SALE_EXEC_NAME: string|null;
    DELV_STAT: number|null;
    PUR_DATE: number|null;
    DELV_DATE: Date|null;
    REMARKS: string|null;
    SALE_DATE: Date|null;
    totalTableAmount:number|null;
    pendingamtafterfinace:number|null;
    short:number|null;
    totalexpenses:number|null
  };
  TvIcmDtl: {
    GSTINC:number|null,
    SRNO: number|null;
    PURCHASE_COST: number|null;
    RF_BODYSHOP: number|null;
    RF_WORKSHOP: number|null;
    RF_TEFLON: number|null;
    RF: number|null;
    PUR_MGA_EXP: number|null;
    PUR_INS_EXP: number|null;
    PUR_WARR_EXP: number|null;
    PUR_MNGMT_EXP: number|null;
    PUR_EXCH_EXP: number|null;
    PUR_FUEL_EXP: number|null;
    PUR_INTEREST_EXP: number|null;
    PUR_OTHER_EXP: number|null;
    PUR_TOPUP_EXP: number|null;
    PUR_CARLOAN_EXP: number|null;
    EXPECT_SALEPERCT: number|null;
    EXPECT_SALEVAL: number|null;
    FIN_DO_AMT: number|null;
    FIN_PF_CHRG: number|null;
    NET_FIN_AMT: number|null;
    SALE_INV_AMT: number|null;
    GST_PERCT: number|null;
    GST_AMT: number|null;
    TOTAL_MARGIN: number|null;
    TOTAL_VALUE: number|null;
    SALE_RTO: number|null;
    SALE_INS: number|null;
    SALE_EW: number|null;
    SALE_OC: number|null;
    SALE_PUC: number|null;
    SALE_DISC: number|null;
    TTL_CTC: number|null;
    NET_PNL: number|null;


  };
}




const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
    formData: {
      Comp_Code: null,
      Created_by: null,
      valueforsave:true,
      valueforupdate:true,
      printvalue:true,
      gstinc:true,
      verify:false,
      clickedonthenondelivered:false,
      clickedondelivered:false,
      clickedonPurchase:true,
      clickedonSale:true,
      TvIcmMst: {
        SALE_REMARKS:null,
        TV_PUR_INV: null,
        TV_SALE_INV: null,
        CUST_ID: null,
        FILE_NO: null,
        ICM_SAVE_DATE: null,
        VEHREGNO: null,
        CHAS_NO: null,
        ENGINE_NO: null,
        SELLER_NAME: null,
        MODEL_VARIANT: null,
        REG_YEAR: null,
        VEH_TYPE: null,
        PURCHASE_COST: null,
        PUR_EVAL_NAME: null,
        SALE_CUST_TYPE: null,
        SALE_CUST_CODE: null,
        SALE_CUST_MOB: null,
        SALE_CUST_ADD: null,
        SALE_CUST_PINCD: null,
        SALE_CUST_PAN: null,
        SALE_CUST_CITY: null,
        SALE_CUST_STATE: null,
        SALE_CUST_GST: null,
        SALE_FINANCIER: null,
        SALE_FIN_TYPE: null,
        SALE_FIN_DONO: null,
        SALE_EXEC_DESG: null,
        SALE_EXEC_NAME: null,
        DELV_STAT: null,
        DELV_DATE: null,
        PUR_DATE: null,
        REMARKS: null,
        SALE_DATE: null,
        totalTableAmount:null,
        pendingamtafterfinace:null,
        short:null,
        totalexpenses:null
      },
      TvIcmDtl: {
        GSTINC:null,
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
  const [formData, setFormData] = useState<FormData>(
    {
    Comp_Code: null,
    Created_by: null,
    valueforsave:true,
    valueforupdate:true,
    printvalue:true,
    gstinc:true,
    verify:false,
    clickedonthenondelivered:false,
    clickedondelivered:false,
    clickedonPurchase:true,
    clickedonSale:true,
    TvIcmMst: {
      SALE_REMARKS:null,
      TV_PUR_INV: null,
      TV_SALE_INV: null,
      CUST_ID: null,
      FILE_NO: null,
      ICM_SAVE_DATE: null,
      VEHREGNO: null,
      CHAS_NO: null,
      ENGINE_NO: null,
      SELLER_NAME: null,
      MODEL_VARIANT: null,
      REG_YEAR: null,
      VEH_TYPE: null,
      PURCHASE_COST: null,
      PUR_EVAL_NAME: null,
      SALE_CUST_TYPE: null,
      SALE_CUST_CODE: null,
      SALE_CUST_MOB: null,
      SALE_CUST_ADD: null,
      SALE_CUST_PINCD: null,
      SALE_CUST_PAN: null,
      SALE_CUST_CITY: null,
      SALE_CUST_STATE: null,
      SALE_CUST_GST: null,
      SALE_FINANCIER: null,
      SALE_FIN_TYPE: null,
      SALE_FIN_DONO: null,
      SALE_EXEC_DESG: null,
      SALE_EXEC_NAME: null,
      DELV_STAT: null,
      DELV_DATE: null,
      PUR_DATE: null,
      REMARKS: null,
      SALE_DATE: null,
      totalTableAmount:null,
      pendingamtafterfinace:null,
      short:null,
      totalexpenses:null

    },
    TvIcmDtl: {
      GSTINC:null,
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
 
    },
  });
  

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};
