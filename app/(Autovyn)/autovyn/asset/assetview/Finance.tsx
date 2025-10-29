"use client";

import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { useFormData } from "./Context/FormDataContext";
import FileViewer from "../_FileViewer";

export default function Finance() {

  const service = [
    { value: 1, label: "Yes" },
    { value: 2, label: "No" },
  ];

  const { formData, setFormData } = useFormData();
  const handleInputChange = (name: any, value: any) => {
    setFormData((prevState) => ({
      ...prevState,
      Finance: {
        ...prevState.Finance,
        [name]: value,
      },
    }));
  };
  return (
    <div>
      <div className=" w-full  p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 mt-1">
        <div className="grid grid-cols-12 gap-1 p-2">
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Vendor A/C Code"}
              type={"text"}
              name="Vendor"
              value={formData?.Finance?.Vendor}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          {/* <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <Ainput
              title={"Vendor A/C Code"}
              type={"text"}
              name="Ac_Code"
              value={formData?.Finance?.Ac_Code}
              handleInputChange={handleInputChange}
            />
          </div> */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Purchase Price"}
              type={"text"}
              name="Purchase_Price"
              value={formData?.Finance?.Purchase_Price}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Purchased"}
              type={"text"}
              name="Purchase"
              value={formData?.Finance?.Purchase}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <SelectSearch
              title={"In Service"}
              options={service}
              handleInputChange={handleInputChange}
              name="In_Service"
              selectedValue={formData?.Finance?.In_Service}
            />
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Market Value"}
              type={"text"}
              name="Market_value"
              value={formData?.Finance?.Market_value}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Warranty End"}
              type={"date"}
              name="Warrent_End"
              value={formData?.Finance?.Warrent_End?.slice(0, 10)}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <Ainput
              title={"Scrap Value"}
              type={"text"}
              name="Scrap_Value"
              value={formData?.Finance?.Scrap_Value}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-1">
            <Ainput
              title={"PO No."}
              type={"text"}
              name="Po_No"
              value={formData?.Finance?.Po_No}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          {formData?.Finance?.Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-1">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Finance?.Document}`}
                      />
                    </div>
                  )}
        </div>
      </div>
    </div>
  );
}
