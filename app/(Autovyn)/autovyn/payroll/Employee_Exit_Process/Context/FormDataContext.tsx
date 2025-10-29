import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { createContext, useState, useContext, useEffect } from "react";

 
interface FormData {
   
  TRAN_ID: number | null;
  Emp_Name: String |null,
  Emp_Code: String |null,
  Email: String |null,
  Mobile_no: String |null,
  Designation: String |null,
  Department: String |null,
  Address: String |null,
  Joining_Date: String |null,
  Left_Date: String |null,
  Exit_Feedback: String |null,
  Notice_Period:String| null,
  HOD_Left_Date:String |null,
  Emp_Reason: String |null,
  Emp_Attachment: String |null,
  HOD_Reason: String |null,
  HOD_Attachment: String |null,
  Revoked_yes:String |null,
  Revoked_no:String |null,
  Email_yes:String |null,
  Email_no:String |null,
  NOC_HOD:String |null,
  NOC_no:String |null,
  HR_Reason: String |null,
  HR_Attachment: String |null,
  Actual_Left_Date: String | null,
  NOC_HR:String | null,
  Status:String | null,
  Created_by?: string | null;
  Id?: string | null;
  LOC_CODE?: string | null;
  flag?: boolean | null;

}

 
const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    Emp_Name: null,
    Emp_Code: null,
    Email: null,
    Mobile_no: null,
    Designation: null,
    Department: null,
    Address: null,
    Joining_Date: null,
    Left_Date: null,
    Exit_Feedback: null,
    Notice_Period:null,
    HOD_Left_Date:null,
    Emp_Reason: null,
    Emp_Attachment: null,
    HOD_Reason: null,
    HOD_Attachment: null,
    Revoked_yes:null,
    Revoked_no:null,
    Email_yes:null,
    Email_no:null,
    NOC_HOD:null,
    NOC_no:null,
    HR_Reason: null,
    HR_Attachment: null,
    Actual_Left_Date:null,
    NOC_HR:null,
    Status:null,
    TRAN_ID: null,
    Created_by: null,
    Id: null,
    LOC_CODE: null,
    flag: null,
  },
  setFormData: () => {},
});

 
export const useFormData = () => {
  return useContext(FormDataContext);
};

interface FormDataProviderProps {
  children: React.ReactNode;
}

 
export const FormDataProvider: React.FC<FormDataProviderProps> = ({ children }) => {
  const [formData, setFormData] = useState<FormData>({
     
    TRAN_ID: null,
    Emp_Name: null,
    Emp_Code: null,
    Email: null,
    Mobile_no: null,
    Designation: null,
    Department: null,
    Address: null,
    Joining_Date: null,
    Left_Date: null,
    Exit_Feedback: null,
    Notice_Period:null,
    HOD_Left_Date:null,
    Emp_Reason: null,
    Emp_Attachment: null,
    HOD_Reason: null,
    HOD_Attachment: null,
    Revoked_yes:null,
    Revoked_no:null,
    Email_yes:null,
    Email_no:null,
    NOC_HOD:null,
    NOC_no:null,
    HR_Reason: null,
    HR_Attachment: null,
    Actual_Left_Date:null,
    NOC_HR:null,
    Status:null,
    Created_by: null,
    Id: null,
    LOC_CODE: null,
    flag: null,
  });

  const { user }:any = useCurrentUser(); 

  useEffect(() => {
    if (user) {
      setFormData(prevFormData => ({
        ...prevFormData,
        Created_by: user.name,
        Id: user.id,
        LOC_CODE: user.branch,
        // TRAN_ID:user.tran_id,
      }));
    }
  }, [user]);

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};

export default FormDataContext;
