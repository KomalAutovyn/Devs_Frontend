import React, { createContext, useState, useContext } from "react";

interface FormData {
  VEH_REGNO1: string|null;
}




const FormDataContext = createContext<{
  formData1: FormData;
  setFormData1: React.Dispatch<React.SetStateAction<FormData>>;
}>({
    formData1: {
      VEH_REGNO1: null,
    },
  setFormData1: () => {},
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
  const [formData1, setFormData1] = useState<FormData>(
    {
      VEH_REGNO1: null,
  });
  

  return (
    <FormDataContext.Provider value={{ formData1, setFormData1 }}>
      {children}
    </FormDataContext.Provider>
  );
};
