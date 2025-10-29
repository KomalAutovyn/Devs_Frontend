import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { createContext, useState, useContext } from "react";

interface FormData {
  "User_Name": string | number | null;
  "Mobile_No": string | number | null;
  "Multi_Loc": string | number | null;
  "User_Code": string | number | null;
  "ABCD": string | number | null;
  "Is_Admin": string | number | null;
  "Show_Statement": string | number | null;
  "Show_Balance": string | number | null;
}

const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    "User_Name": null,
    "Mobile_No": null,
    "Multi_Loc": null,
    "User_Code": null,
    "ABCD": null,
    "Is_Admin": 0,
    "Show_Statement": 0,
    "Show_Balance": 0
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
    "User_Name": null,
    "Mobile_No": null,
    "Multi_Loc": null,
    "User_Code": null,
    "ABCD": null,
    "Is_Admin": 0,
    "Show_Statement": 0,
    "Show_Balance": 0,
  });

  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};

export default FormDataContext;
