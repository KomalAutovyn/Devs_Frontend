import { useCurrentUser } from "@/app/hooks/use-current-user";
import React, { createContext, useState, useContext } from "react";

interface FormData {
  General: {
    UTD: number | null;
    Name: string | number | null;
    Category: string | number | null;
    AssetCode: string | number | null;
    Subcategory: string | number | null;
    Location: string | number | null;
    Manufacturer: string | number | null;
    Description: string | number | null;
    Model: string | number | null;
    asset_number: string | number | null;
    Serial_No: string | number | null;
    Characteristics: string | number | null;
    BarCode: string | number | null;
    Asset_Status: string | number | null;
    QRCode: string | number | null;
    Asset_Nature: string | number | null;
    Notes: string | number | null;
    Purchase_Date: string | number | null;
    Purchase_value: string | number | null;
    Qty: string | number | null;
    Life_Span: string | number | null;
    Icon: string | number | null;
    Depreciation_Method: string | number | null;
    Created_By: string | number | null;
    Min_Qty: string | number | null;
    Available: string | number | null;
    Unit_Rate: string | number | null;
    MRP: string | number | null;
    Price: string | number | null;
  };
  Attachments: [];
  Finance: {
    Vendor: string | number | null;
    Purchase_Price: string | number | null;
    Purchase: string | number | null;
    Ac_Code: string | number | null;
    Market_value: string | number | null;
    In_Service: string | number | null;
    Po_No: string | number | null;
    Document: string | number | null;
    Scrap_Value: string | number | null;
    Warrent_End: string | number | null;
    Created_By: string | number | null;
  };
  Vendor: {
    Vendor_Name: string | number | null;
    Vendor_Number: string | number | null;
    Invoice_No: string | number | null;
    Contact_Name: string | number | null;
    Vendor_Code: string | number | null;
    Invoice_Date: string | number | null;
    Email: string | number | null;
    Phone_No: string | number | null;
    Document: string | number | null;
    city: string | null,
    address: string | null,
    Created_By: string | number | null;
  };
  Service: [],
  templete: [],
  extrafield: {

  },
  IsDisabled: boolean | null
  IsDisabledAssetStatus: boolean | null
  IshighlightInput: boolean | null
}

const FormDataContext = createContext<{
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}>({
  formData: {
    General: {
      UTD: null,
      Name: null,
      Category: null,
      Subcategory: null,
      Location: null,
      Manufacturer: null,
      Description: null,
      Model: null,
      AssetCode: null,
      asset_number: null,
      Serial_No: null,
      Asset_Status: null,
      Asset_Nature: null,
      Notes: null,
      Purchase_Date: null,
      Icon: null,
      Purchase_value: null,
      Characteristics: null,
      Qty: null,
      QRCode: null,
      BarCode: null,
      Life_Span: null,
      Depreciation_Method: null,
      Created_By: null,
      Min_Qty: null,
      Available: null,
      Unit_Rate: null,
      MRP: null,
      Price: null,
    },
    Attachments: [],
    Finance: {
      Vendor: null,
      Purchase_Price: null,
      Purchase: null,
      Ac_Code: null,
      Market_value: null,
      In_Service: null,
      Po_No: null,
      Document: null,
      Scrap_Value: null,
      Warrent_End: null,
      Created_By: null,
    },
    Vendor: {
      Vendor_Name: null,
      Vendor_Number: null,
      Invoice_No: null,
      Contact_Name: null,
      Invoice_Date: null,
      Email: null,
      Phone_No: null,
      Document: null,
      Vendor_Code: null,
      city: null,
      address: null,
      Created_By: null,
    },
    Service: [],
    templete: [],
    extrafield: {

    },
    IsDisabled: false,
    IsDisabledAssetStatus: false,
    IshighlightInput: false,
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
  const user = useCurrentUser();
  const [formData, setFormData] = useState<FormData>({
    General: {
      UTD: null,
      Name: null,
      Category: null,
      Subcategory: null,
      Location: user?.branch,
      Manufacturer: null,
      Description: null,
      Model: null,
      asset_number: null,
      Serial_No: null,
      AssetCode: null,
      Asset_Status: null,
      QRCode: null,
      BarCode: null,
      Asset_Nature: null,
      Characteristics: null,
      Notes: null,
      Purchase_Date: null,
      Purchase_value: null,
      Qty: null,
      Life_Span: null,
      Icon: null,
      Depreciation_Method: null,
      MRP: null,
      Min_Qty: null,
      Available: null,
      Unit_Rate: null,
      Price: null,
      Created_By: user?.id,
    },
    Attachments: [],
    Finance: {
      Vendor: null,
      Purchase_Price: null,
      Purchase: null,
      Ac_Code: null,
      Market_value: null,
      In_Service: null,
      Po_No: null,
      Document: null,
      Scrap_Value: null,
      Warrent_End: null,
      Created_By: null,
    },

    Vendor: {
      Vendor_Name: null,
      Vendor_Number: null,
      Invoice_No: null,
      Contact_Name: null,
      Email: null,
      Phone_No: null,
      Invoice_Date: null,
      Vendor_Code: null,
      Document: null,
      city: null,
      address: null,
      Created_By: null,
    },
    Service: [],
    templete: [],
    extrafield: {

    },
    IsDisabled: false,
    IsDisabledAssetStatus: false,
    IshighlightInput: false,
  });
  return (
    <FormDataContext.Provider value={{ formData, setFormData }}>
      {children}
    </FormDataContext.Provider>
  );
};

export default FormDataContext;
