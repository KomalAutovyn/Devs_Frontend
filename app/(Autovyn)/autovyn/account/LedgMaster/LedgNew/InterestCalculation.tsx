 
 
import ATextArea from "@/components/atoms/textArea";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";

export default function InterestCalculation() {

  const { formData, setFormData } = useFormData();
  

  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
        [name]: value,
    }));
  };

  const Periodtype = [
    {value: "0", label : "Calendar Year"},
    {value: "1", label : "Calendar Month"},
  ]

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-4 p-4">
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="Intr_Perc"
              title="Interest Rate"
              value={formData.Intr_Perc}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Eselect
              option={Periodtype}
              title="Period"
              name="Calc_AsPer"
              initialValue={formData.Calc_AsPer?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
            <Einput
              type="date"
              name="DateFrom"
              title="Date From"
              value={formData.DateFrom}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Einput
              type="date"
              name="DateUpto"
              title="Date To"
              value={formData.DateUpto}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12 pt-5 pl-7">
            <Button variant={"save"}>Show</Button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-12 shadow rounded-lg mx-44 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-4 p-4">
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="IntrTotal"
              title="Grand Total"
              value={formData.IntrTotal}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12 flex justify-center">
            <Button variant={"save"}>Export</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
