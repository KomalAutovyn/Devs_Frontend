import React, { createContext, useState, useContext } from "react";
interface FormData {
  Financer: object[];
  Branch: object[];
  fintype: object[];
}

const FinancerDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    Financer: [],
    Branch: [],
    fintype: [],
  },
  setFormData: () => { },
});

export const useFormData = () => {
  return useContext(FinancerDataContext);
};
interface FormDataProviderProps {
  children: React.ReactNode;
}

export const FormDataProvider: React.FC<FormDataProviderProps> = ({
  children,
}) => {
  const [formData, setFormData] = useState<FormData>({
    Financer: [],
    Branch: [],
    fintype: [],
  });
  return (
    <FinancerDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FinancerDataContext.Provider>
  );
};

export default FinancerDataContext;
