import React, { createContext, useState, useContext } from "react";

interface ReceiptItem {
  SNo: string;
  Export_Type: string;
  Date: string;
  Mode_Of_Payment: string;
  Book_Amt: string;
}

interface FormData {
  Alot_chas: string | null;
  book_attachment: string | null;
  tran_id: string | null;
  flag: Boolean | null;
  Enq_No: string | null;
  update: Boolean | null;
  Ledg_Name: string | null;
  Ph1: string | null;
  Modl_Code: string | null;
  DSE_Gen: string | null;
  Enq_Stat: string | null;
  Status: string | null;
  Qty: string | null;
  Ledg_Add1: string | null;
  Teh_Code: string | null;
  Dist_Code: string | null;
  Stat_Code: string | null;
  Pin_Code: string | null;
  Email_Id: string | null;
  Ph2: string | null;
  Enq_Src: string | null;
  Cust_Ocu: string | null;
  Pymt_Mode: string | null;
  INV_Date: string | null;
  Full_Pymt: string | null;
  Fin_Code: string | null;
  Export_Type: string | null;
  ServerId: string | null;
  Modl_Var: string | null;
  Exp_Del_Date: string | null;
  rowdata: string[];
  BookingReceipts: ReceiptItem[];
  ImgSourseArray: string[];
  ImgSourseArray1: string[];
  imageSrc: string | null;
  imageSrc1: string | null;
  INV_No: string | null;

  Veh_Amt: string | null;
  Insu_Amt: string | null;
  RTO_Amt: string | null;
  war_Amt: string | null;
  Acc_Amt: string | null;
  Loy_Card_Amt: string | null;
  Other_Charge: string | null;
  Disc_Amt: number | null;
  Total_Amt: string | null;

  Book_Date: string | null;
  Book_No: string | null;
  Ledg_Code: string | null;
  Book_Rem: string | null;

  Lost_Date: string | null;
  Lost_Reason: string | null;
  Enq_id: string | null;
  Allot_Modl_Code: string | null;
  Allot_Modl_Color: string | null;
  Allot_Branch: string | null;
  Eng_No: string | null;
  chassis_id: string | null;
  chassis_no: string | null;
  Reason: string | null;
  Cancellation_Reason: string | null;
  Color: string | null;
  Book_Amt: string | null;
  DO_NUMBER: string | null;
  DO_DATE: string | null;
  DO_AMOUNT: string | null;

  Other_Lost_Reason: string | null;

  // invice

  Place_of_Supply: string | null;
  Approval_Status: string | null;
  color_label: string | null;
  chas_no: string | null;
  PInv_Date: string | null;
  modl_lable: string | null;
  DeAlot_Res: string | null;
  Old_Car_Yes_No: string | null;
  Old_Car_Remark: string | null;
  Mob_Ver: string | null;
  DSE_Reg: string | null;
  IS_PAN: string | null;
  IS_AADHAR: string | null;
  invoice_No: string | null;
  HSN_No: string | null;
  Gst_Perc: string | null;
  Cess_Perc: string | null;
  IGST: string | null;
  CGST: string | null;
  SGST: string | null;
  CESS: string | null;
  Total_Amount: string | null;
  totalAssesble: string | null;
  branchCode: string | null;
  PlaceOrderCode: string | null;
  Ledg_Add2: string | null;
  Ledg_Add3: string | null;
  Dlv_Add1: string | null;
  Dlv_Add2: string | null;
  Dlv_Add3: string | null;
  Invoice_Copy_Type: string | null;
  Pre_Invoice_Dtl: string | null;
  Invoice_Dtl: string | null;

  // CostOffers

  Is_Add_On1: number | null;
  YESNOTYPE: string | null;
  Sub_Add_On1: string | null;
  Price1: number | null;
  Pan_No: string | null;
  GST_No: string | null;
  Aadhar_No: string | null;
  OTP_With_Aadhaar: string | null;
  VIN_NO: string | null;
  DO_REC_DATE: string | null;
  DO_REC_AMT: string | null;
  PreInvoice_No: string | null;

  Totl_Amt: string | null;
  discAmt__vehicle: string | null;
  Total_Amt_vehicle: string | null;
  DO_AMOUNT1: string | null;
  DO_AMOUNT_Lable: string | null;
  PriceModelGroup: string | null;
  pricelistvariant: string | null;
  fincode_label: string | null;
  CancelInvoiceRemark: string | null;
  DSE_TL: string | null;
  //add by lakhan

  USR_CODE: string | null;
  ENTR_DATE:string | null;
  ENTR_TIME:string | null;
  MOD_USER:string | null;
  MOD_DATE:string | null; 
  MOD_TIME:string | null;
  Dlv_Challan_Id:number | null; 
  Invoice_Id:number | null;
  Invoice_Date:number | null;
  Dlv_Challan_Date:number | null;
  Customer_Type: string | null;
}

const FormDataContext = createContext<{
  formData1: FormData;
  setFormData1: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData1: {
    Alot_chas: null,
    book_attachment: null,
    flag: false,
    tran_id: null,
    update: null,
    INV_Date: null,
    Enq_No: null,
    Ledg_Name: null,
    Ph1: null,
    Modl_Code: null,
    DSE_Gen: null,
    Enq_Stat: null,
    Status: null,
    Qty: "1",
    Ledg_Add1: null,
    Teh_Code: null,
    Dist_Code: null,
    Stat_Code: null,
    Pin_Code: null,
    Email_Id: null,
    Ph2: null,
    Enq_Src: null,
    Cust_Ocu: null,
    Pymt_Mode: null,
    INV_No: null,

    Full_Pymt: null,
    Fin_Code: null,
    Export_Type: "1",
    ServerId: "1",
    Modl_Var: null,
    Exp_Del_Date: null,
    ImgSourseArray: [],
    ImgSourseArray1: [],
    imageSrc: null,
    imageSrc1: null,
    rowdata: [],
    BookingReceipts: [],

    Veh_Amt: null,
    Insu_Amt: null,
    RTO_Amt: null,
    war_Amt: null,
    Acc_Amt: null,
    Loy_Card_Amt: null,
    Other_Charge: null,
    Disc_Amt: null,
    Total_Amt: null,

    Book_Date: null,
    Book_No: null,
    Ledg_Code: null,
    Book_Amt: null,
    Book_Mode: null,
    Book_Rem: null,

    Lost_Date: null,
    Lost_Reason: null,
    Enq_id: null,
    Allot_Modl_Code: null,
    Allot_Modl_Color: null,
    Allot_Branch: null,
    Eng_No: null,
    chassis_id: null,
    chassis_no: null,
    DO_NUMBER: null,
    DO_DATE: null,
    DO_AMOUNT: null,

    Place_of_Supply: null,
    Basic_Price: null,
    Reason: null,
    Cancellation_Reason: null,
    Other_Lost_Reason: null,
    Color: null,
    Approval_Status: null,
    color_label: null,
    chas_no: null,
    PInv_Date: null,
    modl_lable: null,
    DeAlot_Res: null,
    Old_Car_Yes_No: null,
    Old_Car_Remark: null,
    Mob_Ver: null,
    DSE_Reg: null,
    IS_PAN: null,
    IS_AADHAR: null,
    invoice_No: null,
    HSN_No: null,
    Gst_Perc: null,
    Cess_Perc: null,
    IGST: null,
    CGST: null,
    SGST: null,
    CESS: null,
    Total_Amount: null,
    totalAssesble: null,
    branchCode: null,
    PlaceOrderCode: null,
    Ledg_Add2: null,
    Ledg_Add3: null,
    Dlv_Add1: null,
    Dlv_Add2: null,
    Dlv_Add3: null,
    Invoice_Copy_Type: null,
    Pre_Invoice_Dtl: null,
    Invoice_Dtl: null,

    // CostOffers
    Is_Add_On1: null,
    YESNOTYPE: null,
    Sub_Add_On1: null,
    Price1: null,
    Pan_No: null,
    GST_No: null,
    Aadhar_No: null,
    OTP_With_Aadhaar: null,
    VIN_NO: null,
    DO_REC_DATE: null,
    DO_REC_AMT: null,
    PreInvoice_No: null,

    Totl_Amt: null,
    discAmt__vehicle: null,
    Total_Amt_vehicle: null,
    DO_AMOUNT1: null,
    DO_AMOUNT_Lable: null,
    PriceModelGroup: null,
    pricelistvariant: null,
    fincode_label: null,
    CancelInvoiceRemark: null,
    DSE_TL: null,
    USR_CODE: null,
  ENTR_DATE:null,
  ENTR_TIME:null,
  MOD_USER:null,
  MOD_DATE:null, 
  MOD_TIME:null,
  Dlv_Challan_Id:null,
  Invoice_Id:null,
  Invoice_Date:null,
  Dlv_Challan_Date:null,
  Customer_Type: null,
  },
  setFormData1: () => {},
});

export const useFormData1 = () => {
  return useContext(FormDataContext);
};

interface FormDataProviderProps {
  children: React.ReactNode;
}

export const FormDataProvider: React.FC<FormDataProviderProps> = ({
  children,
}) => {
  const [formData1, setFormData1] = useState<FormData>({
    Alot_chas: null,
    book_attachment: null,
    flag: false,
    tran_id: null,
    update: null,
    Enq_No: null,
    INV_Date: null,
    Ledg_Name: null,
    Ph1: null,
    Modl_Code: null,
    DSE_Gen: null,
    Enq_Stat: null,
    Status: null,
    Qty: "1",
    Ledg_Add1: null,
    Teh_Code: null,
    Dist_Code: null,
    Stat_Code: null,
    Pin_Code: null,
    Email_Id: null,
    Ph2: null,
    Enq_Src: null,
    Cust_Ocu: null,
    Pymt_Mode: null,
    INV_No: null,

    Full_Pymt: null,
    Fin_Code: null,
    Export_Type: "1",
    ServerId: "1",
    Modl_Var: null,
    Exp_Del_Date: null,
    ImgSourseArray: [],
    ImgSourseArray1: [],
    imageSrc: null,
    imageSrc1: null,
    rowdata: [],
    BookingReceipts: [],

    Veh_Amt: null,
    Insu_Amt: null,
    RTO_Amt: null,
    war_Amt: null,
    Acc_Amt: null,
    Loy_Card_Amt: null,
    Other_Charge: null,
    Disc_Amt: null,
    Total_Amt: null,

    Book_Date: null,
    Book_No: null,
    Ledg_Code: null,
    Book_Amt: null,
    Book_Mode: null,
    Book_Rem: null,

    Lost_Date: null,
    Lost_Reason: null,
    Enq_id: null,
    Allot_Modl_Code: null,
    Allot_Modl_Color: null,
    Allot_Branch: null,
    Eng_No: null,
    chassis_id: null,
    chassis_no: null,
    Reason: null,
    Cancellation_Reason: null,
    Other_Lost_Reason: null,
    Place_of_Supply: null,
    Color: null,
    Approval_Status: null,
    color_label: null,
    chas_no: null,
    PInv_Date: null,
    modl_lable: null,
    DeAlot_Res: null,
    Old_Car_Yes_No: null,
    Old_Car_Remark: null,
    Mob_Ver: null,
    DSE_Reg: null,
    IS_AADHAR: null,
    IS_PAN: null,
    invoice_No: null,
    HSN_No: null,
    Gst_Perc: null,
    Cess_Perc: null,
    IGST: null,
    CGST: null,
    SGST: null,
    CESS: null,
    Total_Amount: null,
    totalAssesble: null,
    branchCode: null,
    PlaceOrderCode: null,
    Ledg_Add2: null,
    Ledg_Add3: null,
    Dlv_Add1: null,
    Dlv_Add2: null,
    Dlv_Add3: null,
    DO_NUMBER: null,
    DO_DATE: null,
    DO_AMOUNT: null,
    Invoice_Copy_Type: null,
    Pre_Invoice_Dtl: null,
    Invoice_Dtl: null,

    // CostOffers
    Is_Add_On1: null,
    YESNOTYPE: null,
    Sub_Add_On1: null,
    Price1: null,

    Pan_No: null,
    GST_No: null,
    Aadhar_No: null,
    OTP_With_Aadhaar: null,
    VIN_NO: null,
    DO_REC_DATE: null,
    DO_REC_AMT: null,
    PreInvoice_No: null,

    Totl_Amt: null,
    discAmt__vehicle: null,
    Total_Amt_vehicle: null,
    DO_AMOUNT1: null,
    DO_AMOUNT_Lable: null,
    PriceModelGroup: null,
    pricelistvariant: null,
    fincode_label: null,
    CancelInvoiceRemark: null,
    DSE_TL: null,
    USR_CODE: null,
    ENTR_DATE:null,
    ENTR_TIME:null,
    MOD_USER:null,
    MOD_DATE:null, 
    MOD_TIME:null,
    Dlv_Challan_Id:null,
  Invoice_Id:null,
  Invoice_Date:null,
  Dlv_Challan_Date:null,
  Customer_Type: null,
  });

  return (
    <FormDataContext.Provider value={{ formData1, setFormData1 }}>
      {children}
    </FormDataContext.Provider>
  );
};
