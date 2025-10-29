import Acheckbox from "@/components/atoms/Checkbox";
import SmallTitle from "@/components/atoms/smallTitle";
 
 
import { useFormData } from "../Context/FormDataContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";

const General = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [District, setDistrict] = useState([]);
  const [Tehsil, setTehsil] = useState([]);
  const [errors, setErrors] = useState({});

  const handleEmpChange = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/findMasters`,
      {
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(response.data);
    setDistrict(response.data.dist);
    setTehsil(response.data.tehcode);
  };

  useEffect(() => {
    handleEmpChange();
  }, []);

  const phoneNo = (
    title: string,
    name: string,
    value: number,
    maxLength: number
  ) => {
    if (value !== maxLength) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: `${title} must be exactly ${maxLength} digits`,
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const validatePinCode = (value) => {
    const regex = /^[1-9][0-9]{5}$/;
    return regex.test(value);
  };

  const handleInputChange1 = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "Ledg_Ph2" || name === "Ledg_Ph1" || name === "Ledg_Ph3") {
      isValid = validateMobile(value);
    }else if (name === "Ledg_PIN") {
      isValid = validatePinCode(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true, 
    }));
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-4 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Contact Person Details" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Ledg_Name3"
              title="Contact Person"
              value={formData.Ledg_Name3}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12 ">
            <Einput
              type="number"
              name="Ledg_Ph2"
              title="Mobile No./WA No."
              value={formData.Ledg_Ph2}
              handleInputChange={handleInputChange1}
              errorMessage={errors.Ledg_Ph2 ? "Invalid Number" : ""}
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Ledg_Email"
              title="E-mail"
              value={formData.Ledg_Email}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
      <div className="lg:col-span-8 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Key person Details" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-5 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Ledg_Name2"
              title="Key Person Name"
              value={formData.Ledg_Name2}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="Ledg_Ph1"
              title="Mobile No."
              value={formData.Ledg_Ph1}
              handleInputChange={handleInputChange1}
              errorMessage={errors.Ledg_Ph1 ? "Invalid Number" : ""}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Email2"
              title="Email"
              value={formData.Email2}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="Ledg_Ph3"
              title="Phone"
              value={formData.Ledg_Ph3}
              handleInputChange={handleInputChange1}
              errorMessage={errors.Ledg_Ph3 ? "Invalid Number" : ""}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="Ledg_PIN"
              title="Pin"
              value={formData.Ledg_PIN}
              handleInputChange={handleInputChange1}
              errorMessage={errors.Ledg_PIN ? "Invalid PIN" : ""}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            < Eselect
              option={District}
              name="Dist_Code"
              title="District"
              initialValue={formData.Dist_Code?.toString()}
              handleInputChange={handleInputChange1}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            < Eselect
              option={Tehsil}
              name="Teh_Code"
              title="Tehsil"
              initialValue={formData.Teh_Code?.toString()}
              handleInputChange={handleInputChange1}
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Ledg_Add1"
              title="Address1"
              value={formData.Ledg_Add1}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default General;
