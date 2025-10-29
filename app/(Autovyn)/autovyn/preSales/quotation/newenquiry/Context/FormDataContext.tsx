import React, { createContext, useState, useContext } from "react";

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
  enquiry_date: string | null;
  Full_Pymt: string | null;
  Fin_Code: string | null;
  Export_Type: string | null;
  ServerId: string | null;
  Modl_Var: string | null;
  Exp_Del_Date: string | null;
  rowdata: string[];
  ImgSourseArray: string[];
  ImgSourseArray1: string[];
  imageSrc: string | null;
  imageSrc1: string | null;

  Veh_Amt: string | null;
  Insu_Amt: string | null;
  RTO_Amt: string | null;
  war_Amt: string | null;
  Acc_Amt: string | null;
  Loy_Card_Amt: string | null;
  Other_Charge: string | null;
  Disc_Amt: string | null;
  Total_Amt: string | null;

  Book_Date: string | null;
  Book_No: string | null;
  Book_Amt: string | null;
  Book_Mode: string | null;
  Book_Rem: string | null;

  Lost_Date: string | null;
  Lost_Reason: string | null;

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
    enquiry_date: null,
    Enq_No: null,
    Ledg_Name: null,
    Ph1: null,
    Modl_Code: null,
    DSE_Gen: null,
    Enq_Stat: null,
    Qty: null,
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
    Book_Amt: null,
    Book_Mode: null,
    Book_Rem: null,

    Lost_Date: null,
    Lost_Reason: null
  },
  setFormData1: () => { },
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
  const [formData1, setFormData1] = useState<FormData>(
    {
      Alot_chas: null,
      book_attachment: null,
      flag: false,
      tran_id: null,
      update: null,
      Enq_No: null,
      enquiry_date: null,
      Ledg_Name: null,
      Ph1: null,
      Modl_Code: null,
      DSE_Gen: null,
      Enq_Stat: null,
      Qty: null,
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
      Book_Amt: null,
      Book_Mode: null,
      Book_Rem: null,

      Lost_Date: null,
      Lost_Reason: null
    });


  return (
    <FormDataContext.Provider value={{ formData1, setFormData1 }}>
      {children}
    </FormDataContext.Provider>
  );
};
