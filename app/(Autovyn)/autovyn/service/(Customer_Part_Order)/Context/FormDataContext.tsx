import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { createContext, useState, useContext, useEffect } from "react";

// Define the FormData interface with the fields you need
interface FormData {
  POT_CUST_DTL:[];
  COPYDTL:[];
  UTD: string | null;
  adv_name:string | null;
  flag: boolean;
  TRAN_ID: number | null;
  VEHREGNO: string | null;
  CHASS_NO: string | null;
  MOD_GRP: string | null;
  MOD_NAME: string | null;
  CUST_NAME: string | null;
  MOBILE: string | null;
  EMAIL: string | null;
  PART_DESC: string | null;
  QTY: string | null;
  PRIORITY: string | null;
  CUST_ADV_PYMT: string | null;
  EXP_DELV_DATE: string | null;
  PART_NO: string | null;
  DMS_PART_NO: string | null;
  DMS_PART_DATE: string | null;
     ORDER_STATUS:string | null;
    LAST_STATUS_UP_ON:string | null;
  Created_by?: string | null;
  Id?: string | null;
  LOC_CODE?: string | null;
}

// Create the context with default values
const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    POT_CUST_DTL:[],
    COPYDTL:[],
    UTD:null,
    flag:false,
    TRAN_ID: null,
    adv_name: null,
    VEHREGNO: null,
    CHASS_NO: null,
    MOD_GRP: null,
    MOD_NAME: null,
    CUST_NAME: null,
    MOBILE: null,
    EMAIL: null,
    PART_DESC: null,
    QTY: null,
    PRIORITY: null,
    CUST_ADV_PYMT: null,
    EXP_DELV_DATE: null,
    PART_NO: null,
    DMS_PART_NO: null,
    DMS_PART_DATE: null,
       ORDER_STATUS:null,
    LAST_STATUS_UP_ON:null,
    Created_by: null,
    Id: null,
    LOC_CODE: null,
  },
  setFormData: () => {},
});

// Custom hook to use the FormData context
export const useFormData = () => {
  return useContext(FormDataContext);
};

interface FormDataProviderProps {
  children: React.ReactNode;
}

// FormDataProvider component that wraps children with FormDataContext.Provider
export const FormDataProvider: React.FC<FormDataProviderProps> = ({ children }) => {
  const [formData, setFormData] = useState<FormData>({
    POT_CUST_DTL:[],
    COPYDTL:[],
    UTD: null,
    flag:false,
    TRAN_ID: null,
    adv_name: null,
    VEHREGNO: null,
    CHASS_NO: null,
    MOD_GRP: null,
    MOD_NAME: null,
    CUST_NAME: null,
    MOBILE: null,
    EMAIL: null,
    PART_DESC: null,
    QTY: null,
    PRIORITY: null,
    CUST_ADV_PYMT: null,
    EXP_DELV_DATE: null,
    PART_NO: null,
    DMS_PART_NO: null,
    DMS_PART_DATE: null,
    ORDER_STATUS:null,
    LAST_STATUS_UP_ON:null,
    Created_by: null,
    Id: null,
    LOC_CODE: null,
  });

  const  user = useCurrentUser(); // Hook to get the current user

  useEffect(() => {
    
      setFormData(prevFormData => ({
        ...prevFormData,
 
        LOC_CODE: user?.branch,
    
      }));
  
  }, [user]);

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};

export default FormDataContext;
