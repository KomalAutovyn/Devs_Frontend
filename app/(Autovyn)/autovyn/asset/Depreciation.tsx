import Ainput from "@/components/atoms/Input";
import DepreciationDetails from "./_DepreciationDetails";
import { useFormData } from "./Context/FormDataContext";
import SelectSearch from "@/components/atoms/Select";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const option = [
  { value: "Written Down Value (WDV)", label: "Written Down Value (WDV)" },
  { value: "Straight Line", label: "Straight Line" },
  { value: "Double Declining Balance", label: "Double Declining Balance" },
  { value: "Units of Production", label: "Units of Production" },
  { value: "Sum of the Years' Digits", label: "Sum of the Years' Digits" },
];

const Durationoption = [
  { value: "Year", label: "Year" },
  { value: "Month", label: "Month" },
];



const Depreciation = () => {
  const user = useCurrentUser()
  const { formData, setFormData } = useFormData();
  const [usefulLife, setUsefulLife] = useState(getUsefulLifeInYears(formData));
  const [Rate, setRate] = useState(null)

  // Function to handle input changes
  const handleInputChange = (name, value) => {
    setFormData((prevState) => {
      if (name === 'unitsProduced') {
        const newUnitsProduced = value.split(',').map((item) => Number(item.trim()));
        return {
          ...prevState,
          General: {
            ...prevState.General,
            [name]: newUnitsProduced,
          },
        };
      } else {
        return {
          ...prevState,
          General: {
            ...prevState.General,
            [name]: value,
          },
        };
      }
    });
  };

  useEffect(() => {
    const data = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/finassetdprate`,
          {
            category: formData.General.Category,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
              token: user?.email,
            },
          }
        );
        if (result.data.DPRATE) {
          setRate(result.data.DPRATE)
        } else {
          setRate(5)
        }
        console.log(result)
      } catch (err) {
        console.log(err);
      }
    };
    data();
  }, [formData.General.Category]);

  useEffect(() => {
    if (Rate && formData.General.Purchase_value && formData.General.Category) {
      const purchaseValue = parseFloat(formData.General.Purchase_value);
      const rateValue = parseFloat(Rate);
      // Calculate the percentage value
      const calculatedResidualValue = (purchaseValue * rateValue) / 100;
      console.log(calculatedResidualValue)
      setFormData((prevState) => ({
        ...prevState,
        General: {
          ...prevState.General,
          residualValue: calculatedResidualValue
        },
      }));
    }

  }, [formData.General.Purchase_value, formData.General.Category])

  // Function to get useful life in years
  function getUsefulLifeInYears(data) {
    const duration = data.General?.Duration || 'Year';
    let lifeSpan = parseFloat(data.General?.Life_Span) || null;

    if (lifeSpan) {
      if (duration === 'Month') {
        // Convert to years for calculation
        lifeSpan = lifeSpan / 12;
      }
    }

    return lifeSpan;
  }


  // Update useful life when formData.General.Duration changes
  useEffect(() => {
    setUsefulLife(getUsefulLifeInYears(formData));
  }, [formData.General?.Duration, formData.General?.Life_Span]);

  // Asset object with updated useful life
  const asset = {
    purchaseDate: formData.General?.Purchase_Date || null,
    purchasePrice: formData.General?.Purchase_value || null,
    residualValue: formData.General?.residualValue || null,
    usefulLife: usefulLife,
    unitsProduced: formData.General?.unitsProduced || null,
    totalUnits: formData.General?.totalUnits || null,
  };

  // Check if asset data is complete based on the depreciation method
  const isAssetDataComplete = () => {
    const { Depreciation_Method } = formData.General;

    if (Depreciation_Method === 'Straight Line' || Depreciation_Method === 'Double Declining Balance') {
      return asset.purchaseDate && asset.purchasePrice && asset.residualValue && asset.usefulLife;
    }
    else if (Depreciation_Method === 'Units of Production' || Depreciation_Method === "Sum of the Years' Digits") {
      return asset.purchaseDate && asset.purchasePrice && asset.residualValue && asset.usefulLife && asset.unitsProduced && asset.totalUnits;
    }
    else if (Depreciation_Method === 'Written Down Value (WDV)') {
      return asset.purchaseDate && asset.purchasePrice && asset.residualValue && asset.usefulLife;
    }
    return false;
  };

  return (
    <div className="grid grid-cols-12 gap-2 mt-2">
      <div className="col-span-12 md:col-span-6 sm:col-span-12 dark:bg-primary dark:bg-opacity-10 shadow rounded">
        <div className="grid grid-cols-12 p-2 gap-2">
          <div className="col-span-12">
            <SelectSearch
              title={"Depreciation Method"}
              options={option}
              name="Depreciation_Method"
              selectedValue={formData.General.Depreciation_Method}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Purchase Date"}
              type={"date"}
              name="Purchase_Date"
              value={formData.General.Purchase_Date?.slice(0, 10)}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Purchase Price"}
              type={"Number"}
              name="Purchase_value"
              value={formData.General.Purchase_value}
              handleInputChange={handleInputChange}
              disabled={formData.IsDisabled}
              className={formData.IshighlightInput ? 'bg-yellow' : ''}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Residual Value"}
              type={"Number"}
              name="residualValue"
              value={formData.General.residualValue}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-12">
            <Ainput
              title={"Useful Life"}
              type={"Number"}
              name="Life_Span"
              value={formData.General.Life_Span}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-12 mt-1">
            <SelectSearch
              title={"Duration"}
              options={Durationoption}
              name="Duration"
              selectedValue={formData.General.Duration}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Units Produced"}
              type={"text"}
              name="unitsProduced"
              value={formData.General.unitsProduced || 0}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 sm:col-span-12">
            <Ainput
              title={"Total Units"}
              type={"text"}
              name="totalUnits"
              value={formData.General.totalUnits}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
      <div className="col-span-12 md:col-span-6 sm:col-span-12 bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded p-4">
        {isAssetDataComplete() ? (
          <DepreciationDetails asset={asset} method={formData.General.Depreciation_Method || 'Straight Line'} />
        ) : (
          <p>Please complete the required fields to view depreciation details.</p>
        )}
      </div>
    </div>
  );
};

export default Depreciation;
