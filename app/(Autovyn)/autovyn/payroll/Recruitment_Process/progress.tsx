import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "./Context/FormDataContext";

export default function Progress() {
    const { formData1, setFormData1 } = useFormData();

    return (
        <div className="">
            <div>
                <p className="text-sm uppercase font-bold">Interview Process</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((stage) => (
                    <div key={stage} className="w-full h-auto px-1  dark:bg-primary dark:bg-opacity-10 rounded-lg shadow-signUp p-1">
                        <div>
                            <h1 className="text-xl uppercase font-bold">Stage {stage}:</h1>
                        </div>
                        <div>
                           <span className="semibold"> Name of Interviewer:-</span> {formData1[`employeename${stage}`] || ""} 
                        </div>
                        <div>
                        <span className="semibold"> Remark:-</span> {formData1[`INTR${stage}REMARK`] || ""} 
                        </div>
                        <div>
                            <p className="mt-2 text-xl font-medium ">Reviewer Feedback</p>
                        </div>
                        <div>
                            <li className="ml-4">{`Rating:- ${formData1[`INTR${stage}RATING`] || ""}`}</li>
                        </div>
                        <div>
                            <li className="ml-4 ">{`Salary we can think of:- ${formData1[`INTR${stage}SALARY`] || ""}`} </li>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
