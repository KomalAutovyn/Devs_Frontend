import React, { createContext, useState, useContext } from "react";

interface LabourEntry {
  SrNo: number;
  Labr_Code: string;
  LabourDesc: string;
  P_W_F_A: string;
  MachanicName: string;
  Time: number;
  Rate: number;
  Amount: number;

}

interface PartRequisitionSlip {
  SrNo: number,
  Part_No: string,
  Part_Description: string,
  P_W_F_A: string,
  D_Qty: number,
  I_Qty: number,
  Part_Rate: number,
  Part_Amount: number,
  Isu_Date: number,
  Rtn_Qty: number,
  MRP_Price: number,

}

interface DocUpload {
  SRNO: number;
  path: string;
  fileName: string;
  description: string;
  Doc_Type: string;
  TRAN_ID: number;
  File_Name: string;
  User_Name: string;
  Upload_Date: string;
  Export_type: number;
  Keywords: string;
  SOURCE: string | null;
}


interface JobEstimateSummary {
  SrNo: number;
  PartNo: string;
  PartName: string;
  Category: 'LABR' | 'TXBL';
  Qty: string;
  MRP: string;
  Rate: string;
  DiscPer: string;
  Disc: string;
  Taxable: string;
  CGST_Per: string;
  CGST_AMT: string;
  SGST_Per: string;
  SGST_AMT: string;
  IGST_Per: string;
  IGST_AMT: string;
  NET_AMT: string;
  PartCode: string;
}

interface FormData {

  tran_id_JobCard: string | null;
  tran_id_JobEstimate: string | null;
  tran_id_Performa: string | null;
  tran_id_CashMemo: string | null;
  tran_id_DebitMemo: string | null;
  tran_id_RequisitionSlip: string | null;

  flagJob: boolean;
  flagPerforma: boolean;
  flagCashMemo: boolean;
  flagDebitMemo: boolean;
  flagRequisition: boolean;

  EstimateTran: string | null;



  tran_id: string | null;
  RegisterNo: string | null;
  Job_No: string | null;
  Date: string | null;
  ModeOfService: "1";
  Job_Estimate_No: string | null;
  CustomberName: string | null;
  CustomberAdders: string | null;
  CustId: string | null;
  Tehsil: string | null;
  Dist_Code: string | null;
  Stat_Code: string | null;
  Pin_Code: string | null;
  Mobile_No: string | null;
  Mob_No: string | null;
  Phone_No: string | null;
  Driver_No: String | null;
  SoldByDlr: string | null;
  ChSrlNo: string | null;
  Regn_No: string | null;
  Engine_No: String | null;
  VehicleModele: String | null;
  ServiceType: String | null;
  Sadvisor: String | null;
  Coupon_No: String | null;
  Coupon_Amt: String | null;
  Lab_Estirnate: String | null;
  PartEst: String | null;
  Kms: String | null;
  Hours: String | null;
  Average_km: String | null;
  ECU_No: String | null;
  Make: String | null;
  InsuCo: String | null;
  insuDate: String | null;
  ValidUpto: String | null;
  saleDate: String | null;
  PartAmount: String | null;
  LabourAmount: String | null;
  DeputationChrg: String | null;
  OJWCharges: String | null;
  ServiceTexCharg: String | null;
  InvoiceTotal: String | null;
  JobOpDate: String | null;
  PromiseDate: String | null;
  CloseDate: String | null;
  JobOpTime: String | null;
  PromiseTime: String | null;
  CloseTime: String | null;


  // VehicleChekList


  ServiceBook: String | null;
  Wheel: String | null;
  Toolkit: String | null;
  MudFlaps: String | null;
  Jack: String | null;
  BootMats: String | null;
  JackHandle: String | null;
  Lighter: String | null;
  Stereo: String | null;
  Tyres: String | null;
  CDPlayer: String | null;
  Battery: String | null;
  WheelCaps: String | null;
  ExtWrty: String | null;
  Fuel: String | null;
  Dent: String | null;
  Crack: String | null;
  Peel: String | null;
  Scratch: String | null;


  // CustomerComplain


  CustomerComplain: String | null;
  Source: String | null;
  Opening_Status: String | null;
  Closing_Status: String | null;

  CustomerComplainTwo: String | null;
  SourceTwo: String | null;
  Opening_StatusTwo: String | null;
  Closing_StatusTwo: String | null;

  CustomerComplainThree: String | null;
  SourceThree: String | null;
  Opening_StatusThree: String | null;
  Closing_StatusThree: String | null;

  CustomerComplainFour: String | null;
  SourceFour: String | null;
  Opening_StatusFour: String | null;
  Closing_StatusFour: String | null;

  CustomerComplainFive: String | null;
  SourceFive: String | null;
  Opening_StatusFive: String | null;
  Closing_StatusFive: String | null;




  PdiServKms: String | null;
  PdiServDate: String | null;

  PdiServKmsI: String | null;
  PdiServDateI: String | null;

  PdiServKmsII: String | null;
  PdiServDateII: String | null;


  PdiServKmsIII: String | null;
  PdiServDateIII: String | null;

  PdiServKmsIV: String | null;
  PdiServDateIV: String | null;

  PdiServKmsV: String | null;
  PdiServDateV: String | null;


  PdiServKmsVI: String | null;
  PdiServDateVI: String | null;


  // imageupload


  Document1: string | null;
  Document2: string | null;
  Document3: string | null;
  Document4: string | null;
  Document5: string | null;
  Document6: string | null;
  Document7: string | null;
  Document8: string | null;

  LabourEntries: LabourEntry[];
  DocUploads: DocUpload[];

  // PartRequisitionSlip
  PartRequisitionSlip: PartRequisitionSlip[]

  //  specialRemark
  SpecialRemark: string | null;
  Special_Remark: string | null;

  // CustomerFeedback

  CustomerFeedback?: string | null;


  // JobEstimate

  JobVehicleModel: string | number | null;
  JobDiscount: string | number | null;
  JobInoiceTotal: string | number | null;
  JobOtherExpe: string | number | null;
  JobIgstAmt: string | number | null;
  JobSgstAmt: string | number | null;
  JobCgstAmt: string | number | null;
  JobLabourAmt: string | number | null;
  JobPartAmt: string | number | null;
  JobDiscOnLabAmt: string | number | null;
  JobDiscOnLab: string | number | null;
  JobDiscGoodsAmt: string | number | null;
  JobDiscOnGoods: string | number | null;
  JobDate: string | number | null;
  JobSumInsured: string | number | null;
  JobInsuSurveyor: string | number | null;
  JobInsuComp: string | number | null;
  JobPartyPanNo: string | number | null;
  JobPartyGstin: string | number | null;
  JobRegType: string | number | null;
  JobPlaceOfSupply: string | number | null;
  JobRemark: string | number | null;
  JobPartyName: string | number | null;
  JobPhoneNo: string | number | null;
  JobKmReading: string | number | null;
  BookName: string | number | null;
  EstimateNo: string | number | null;
  EstimateDate: string | number | null;
  JobNumber: string | number | null;
  jobRegNo: string | number | null;
  JobChassisNo: string | number | null;
  JobEngineNo: string | number | null;
  JobServiceType: string | number | null;
  JobPartyAddress: string | number | null;


  other_Exp: string | number | null;
  other_Exp_Amt: string | number | null;
  other_Exp_Two: string | number | null;
  other_Exp_Amt_Two: string | number | null;
  Round_Off_Amt: string | number | null;


  JobEstimateSummary: JobEstimateSummary[];


  // Performainvoice

  Performa_Invoice_No: string | number | null;
  Performa_Supp_Name: string | number | null;
  Contact_No: string | number | null;
  Performa_Supp_Address: string | number | null;


  // CashMemoInvoice

  Re_Inspect: string | number | null;
  Survey_By: string | number | null;

  // DebitMemoInvoice

  Incentive_Amt: string | number | null;
  Incentive_By: string | number | null;


  // Requistion Slip
  Req_Register: string | null;
  ReqNo: string | null;
  Req_Date: string | null;
  MOBILENO: string | null;
  Req_Remark: string | null;
  Demand_Qty: string | null;
  Issue_Qty: string | null;
  Total_Amount: string | null;





}

const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {

    tran_id_JobCard: null,
    tran_id_JobEstimate: null,
    tran_id_Performa: null,
    tran_id_CashMemo: null,
    tran_id_DebitMemo: null,
    tran_id_RequisitionSlip: null,

    flagJob: false,
    flagPerforma: false,
    flagCashMemo: false,
    flagDebitMemo: false,
    flagRequisition: false,

     EstimateTran: null,


    tran_id: null,
    RegisterNo: null,
    Job_No: null,
    Date: null,
    ModeOfService: "1",
    Job_Estimate_No: null,
    CustomberName: null,
    CustomberAdders: null,
    CustId: null,
    Tehsil: null,
    Dist_Code: null,
    Stat_Code: null,
    Pin_Code: null,
    Mobile_No: null,
    Mob_No: null,
    Phone_No: null,
    Driver_No: null,
    SoldByDlr: null,
    ChSrlNo: null,
    Regn_No: null,
    Engine_No: null,
    VehicleModele: null,
    ServiceType: null,
    Sadvisor: null,
    Coupon_No: null,
    Coupon_Amt: null,
    Lab_Estirnate: null,
    PartEst: null,
    Kms: null,
    Hours: null,
    Average_km: null,
    ECU_No: null,
    Make: null,
    InsuCo: null,
    insuDate: null,
    ValidUpto: null,
    saleDate: null,
    PartAmount: null,
    LabourAmount: null,
    DeputationChrg: null,
    OJWCharges: null,
    ServiceTexCharg: null,
    InvoiceTotal: null,
    JobOpDate: null,
    PromiseDate: null,
    CloseDate: null,
    JobOpTime: null,
    PromiseTime: null,
    CloseTime: null,



    // VehicleChekList

    ServiceBook: null,
    Wheel: null,
    Toolkit: null,
    MudFlaps: null,
    Jack: null,
    BootMats: null,
    JackHandle: null,
    Lighter: null,
    Stereo: null,
    Tyres: null,
    CDPlayer: null,
    Battery: null,
    WheelCaps: null,
    ExtWrty: null,
    Fuel: null,
    Dent: null,
    Crack: null,
    Peel: null,
    Scratch: null,



    // CustomerComplain



    CustomerComplain: null,
    Source: null,
    Opening_Status: null,
    Closing_Status: null,

    CustomerComplainTwo: null,
    SourceTwo: null,
    Opening_StatusTwo: null,
    Closing_StatusTwo: null,

    CustomerComplainThree: null,
    SourceThree: null,
    Opening_StatusThree: null,
    Closing_StatusThree: null,

    CustomerComplainFour: null,
    SourceFour: null,
    Opening_StatusFour: null,
    Closing_StatusFour: null,

    CustomerComplainFive: null,
    SourceFive: null,
    Opening_StatusFive: null,
    Closing_StatusFive: null,




    PdiServKms: null,
    PdiServDate: null,

    PdiServKmsI: null,
    PdiServDateI: null,

    PdiServKmsII: null,
    PdiServDateII: null,


    PdiServKmsIII: null,
    PdiServDateIII: null,

    PdiServKmsIV: null,
    PdiServDateIV: null,

    PdiServKmsV: null,
    PdiServDateV: null,


    PdiServKmsVI: null,
    PdiServDateVI: null,


    // imageupload
    Document1: null,
    Document2: null,
    Document3: null,
    Document4: null,
    Document5: null,
    Document6: null,
    Document7: null,
    Document8: null,

    DocUploads: [],

    // LabourEntries
    LabourEntries: [],

    PartRequisitionSlip: [],

    //  specialRemark
    SpecialRemark: null,
    Special_Remark: null,

    // CustomerFeedback


    // JobEstimate

    JobVehicleModel: null,
    JobDiscount: null,
    JobInoiceTotal: null,
    JobOtherExpe: null,
    JobIgstAmt: null,
    JobSgstAmt: null,
    JobCgstAmt: null,
    JobLabourAmt: null,
    JobPartAmt: null,
    JobDiscOnLabAmt: null,
    JobDiscOnLab: null,
    JobDiscGoodsAmt: null,
    JobDiscOnGoods: null,
    JobDate: null,
    JobSumInsured: null,
    JobInsuSurveyor: null,
    JobInsuComp: null,
    JobPartyPanNo: null,
    JobPartyGstin: null,
    JobRegType: null,
    JobPlaceOfSupply: null,
    JobRemark: null,
    JobPartyName: null,
    JobPhoneNo: null,
    JobKmReading: null,
    BookName: null,
    EstimateNo: null,
    EstimateDate: null,
    JobNumber: null,
    jobRegNo: null,
    JobChassisNo: null,
    JobEngineNo: null,
    JobServiceType: null,
    JobPartyAddress: null,


    other_Exp: null,
    other_Exp_Amt: null,
    other_Exp_Two: null,
    other_Exp_Amt_Two: null,
    Round_Off_Amt: null,


    JobEstimateSummary: [],


    // Performainvoice

    Performa_Invoice_No: null,
    Performa_Supp_Name: null,
    Contact_No: null,
    Performa_Supp_Address: null,

    // CashMemoInvoice

    Re_Inspect: null,
    Survey_By: null,

    // DebitMemoInvoice
    Incentive_Amt: null,
    Incentive_By: null,



    // Requistion Slip
    Req_Register: null,
    ReqNo: null,
    Req_Date: null,
    MOBILENO: null,
    Req_Remark: null,
    Demand_Qty: null,
    Issue_Qty: null,
    Total_Amount: null,




  },
  setFormData: () => { },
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

    tran_id_JobCard: null,
    tran_id_JobEstimate: null,
    tran_id_Performa: null,
    tran_id_CashMemo: null,
    tran_id_DebitMemo: null,
    tran_id_RequisitionSlip: null,

    flagJob: false,
    flagPerforma: false,
    flagCashMemo: false,
    flagDebitMemo: false,
    flagRequisition: false,

    EstimateTran: null,

    tran_id: null,
    RegisterNo: null,
    Job_No: null,
    Date: null,
    ModeOfService: "1",
    Job_Estimate_No: null,
    CustomberName: null,
    CustomberAdders: null,
    CustId: null,
    Tehsil: null,
    Dist_Code: null,
    Stat_Code: null,
    Pin_Code: null,
    Mobile_No: null,
    Mob_No: null,
    Phone_No: null,
    Driver_No: null,
    SoldByDlr: null,
    ChSrlNo: null,
    Regn_No: null,
    Engine_No: null,
    VehicleModele: null,
    ServiceType: null,
    Sadvisor: null,
    Coupon_No: null,
    Coupon_Amt: null,
    Lab_Estirnate: null,
    PartEst: null,
    Kms: null,
    Hours: null,
    Average_km: null,
    ECU_No: null,
    Make: null,
    InsuCo: null,
    insuDate: null,
    ValidUpto: null,
    saleDate: null,
    PartAmount: null,
    LabourAmount: null,
    DeputationChrg: null,
    OJWCharges: null,
    ServiceTexCharg: null,
    InvoiceTotal: null,
    JobOpDate: null,
    PromiseDate: null,
    CloseDate: null,
    JobOpTime: null,
    PromiseTime: null,
    CloseTime: null,



    // VehicleChekList

    ServiceBook: null,
    Wheel: null,
    Toolkit: null,
    MudFlaps: null,
    Jack: null,
    BootMats: null,
    JackHandle: null,
    Lighter: null,
    Stereo: null,
    Tyres: null,
    CDPlayer: null,
    Battery: null,
    WheelCaps: null,
    ExtWrty: null,
    Fuel: null,
    Dent: null,
    Crack: null,
    Peel: null,
    Scratch: null,



    // CustomerComplain



    CustomerComplain: null,
    Source: null,
    Opening_Status: null,
    Closing_Status: null,

    CustomerComplainTwo: null,
    SourceTwo: null,
    Opening_StatusTwo: null,
    Closing_StatusTwo: null,

    CustomerComplainThree: null,
    SourceThree: null,
    Opening_StatusThree: null,
    Closing_StatusThree: null,

    CustomerComplainFour: null,
    SourceFour: null,
    Opening_StatusFour: null,
    Closing_StatusFour: null,

    CustomerComplainFive: null,
    SourceFive: null,
    Opening_StatusFive: null,
    Closing_StatusFive: null,




    PdiServKms: null,
    PdiServDate: null,

    PdiServKmsI: null,
    PdiServDateI: null,

    PdiServKmsII: null,
    PdiServDateII: null,


    PdiServKmsIII: null,
    PdiServDateIII: null,

    PdiServKmsIV: null,
    PdiServDateIV: null,

    PdiServKmsV: null,
    PdiServDateV: null,


    PdiServKmsVI: null,
    PdiServDateVI: null,


    // imageupload
    Document1: null,
    Document2: null,
    Document3: null,
    Document4: null,
    Document5: null,
    Document6: null,
    Document7: null,
    Document8: null,
    DocUploads: [],

    // LabourEntries
    LabourEntries: [],
    PartRequisitionSlip: [],


    SpecialRemark: null,
    Special_Remark: null,



    // JobEstimate

    JobVehicleModel: null,
    JobDiscount: null,
    JobInoiceTotal: null,
    JobOtherExpe: null,
    JobIgstAmt: null,
    JobSgstAmt: null,
    JobCgstAmt: null,
    JobLabourAmt: null,
    JobPartAmt: null,
    JobDiscOnLabAmt: null,
    JobDiscOnLab: null,
    JobDiscGoodsAmt: null,
    JobDiscOnGoods: null,
    JobDate: null,
    JobSumInsured: null,
    JobInsuSurveyor: null,
    JobInsuComp: null,
    JobPartyPanNo: null,
    JobPartyGstin: null,
    JobRegType: null,
    JobPlaceOfSupply: null,
    JobRemark: null,
    JobPartyName: null,
    JobPhoneNo: null,
    JobKmReading: null,
    BookName: null,
    EstimateNo: null,
    EstimateDate: null,
    JobNumber: null,
    jobRegNo: null,
    JobChassisNo: null,
    JobEngineNo: null,
    JobServiceType: null,
    JobPartyAddress: null,


    other_Exp: null,
    other_Exp_Amt: null,
    other_Exp_Two: null,
    other_Exp_Amt_Two: null,
    Round_Off_Amt: null,

    JobEstimateSummary: [],

    // Performainvoice

    Performa_Invoice_No: null,
    Performa_Supp_Name: null,
    Contact_No: null,
    Performa_Supp_Address: null,

    // CashMemoInvoice

    Re_Inspect: null,
    Survey_By: null,

    // DebitMemoInvoice
    Incentive_Amt: null,
    Incentive_By: null,


    // Requistion Slip

    Req_Register: null,
    ReqNo: null,
    Req_Date: null,
    MOBILENO: null,
    Req_Remark: null,
    Demand_Qty: null,
    Issue_Qty: null,
    Total_Amount: null,





  });

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};