"use client";
import Ainput from "@/components/atoms/Input";
import { useFormData } from "./Context/FormDataContext";

export default function Extra() {
    const { formData, setFormData } = useFormData();

    const handleInputChange = (name, value) => {
        setFormData((prevState) => ({
            ...prevState,
            extrafield: {
                ...prevState.extrafield,
                [name]: value,
            },
        }));
    };
    return (
        <div>
            {formData?.templete.length > 0 &&
                <div className="grid grid-cols-12 p-2 shadow gap-2 dark:bg-primary dark:bg-opacity-10">
                    {formData?.templete?.map((item, index) => (
                        <div key={index} className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                            <Ainput
                                handleInputChange={handleInputChange}
                                value={formData?.extrafield?.[item?.Table_field] || ""}
                                name={item?.Table_field}
                                title={item?.Field_Name}
                                required={item?.Field_Req}
                                type={item?.Field_Type}
                            />
                        </div>
                    ))}
                </div>}

        </div>
    );
}
