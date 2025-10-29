"use client"

import AButton from "@/components/atoms/Buttton"
import Ainput from "@/components/atoms/Input"
import ATextArea from "@/components/atoms/textArea"
import { useFormData } from "./Context/FormDataContext"


export default function Notes() {
    const { formData, setFormData } = useFormData();
    const handleInputChange = (name: any, value: any) => {
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };
    return (
        <div>
            <div className="grid grid-cols-1 shadow  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1 dark:bg-primary dark:bg-opacity-10 p-2 mt-1">
                <div className="col-span-12 md:col-span-2 lg:col-span-12">
                    <ATextArea
                        rows={3}
                        className="w-full h-[140px] dark:bg-primary dark:bg-opacity-10"
                        title="notes"
                        name="notes"
                        value={formData.notes}
                        handleInputChange={handleInputChange}
                    />
                </div>
            </div>
             
        </div>
    )
}