"use client";
import Ainput from "@/components/atoms/Input";
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Image from "next/image";
import FileViewer from "@/components/atoms/Fileviewer";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";

export default function Document() {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const { toast } = useToast();
  const [descriptions, setDescriptions] = useState(new Array(6).fill(""));

  const handleFileChange = async (event: any, index: any) => {
    const file = event.target.files[0];
    if (file) {
      await updatedataimage(file, index);
    }
  };

  const updatedataimage = async (file: any, index: any) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData.UTD);
      formdata1.append("name", user?.name);
      formdata1.append("Image", file);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );

      const updatedAttachments = [...formData.Attachments];
      updatedAttachments[index] = {
        imagePath: result.data,
        description: descriptions[index],
      };

      setFormData((prev) => ({
        ...prev,
        Attachments: updatedAttachments,
      }));

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });

      console.log("Updated Attachments:", updatedAttachments);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };


  const handleDescriptionChange = (event: any, index: any) => {
    const value = event.target.value;
    const updatedDescriptions = [...descriptions];
    updatedDescriptions[index] = value;
    setDescriptions(updatedDescriptions);
    const updatedAttachments = [...formData.Attachments];
    if (updatedAttachments[index]) {
      updatedAttachments[index].description = value;
    }
    setFormData((prev) => ({
      ...prev,
      Attachments: updatedAttachments,
    }));

    console.log("Updated descriptions:", updatedDescriptions);
    console.log("Updated Attachments:", updatedAttachments);

  };



  return (
    <div className="grid grid-cols-12 pt-4 gap-2">
      {[...Array(6)].map((_, index) => {
        const attachmentKey = `Image${index + 1}`;
        return (
          <div key={index} className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex flex-col items-center">
              <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                {!formData?.Attachments?.[index] ? (
                  <span className="text-gray-500 dark:text-gray-400">
                    <svg
                      className="w-6 h-6 text-gray-800 dark:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="ml-[-30px]">Upload Image</span>
                  </span>
                ) : (
                  <Image
                    width={80}
                    height={80}
                    src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Attachments[index]?.imagePath}`}
                    alt={`Uploaded`}
                    className="w-full h-full object-fill rounded-lg"
                  />
                )}

                <input
                  type="file"
                  className="hidden"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={(event) => handleFileChange(event, index)}
                />

              </label>
              {/* {formData.Attachments[index]?.imagePath && (
                <div className="flex">
                  <FileViewer fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.Attachments[index]?.imagePath}`} />
                </div>
              )} */}

            </div>

            <label htmlFor="" className="mt-2">Description</label>
            <input
              type="text"
              name="description"
              title="Description"
              value={formData?.Attachments?.[index]?.description || ""}
              onChange={(event) => handleDescriptionChange(event, index)}
              className=" flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
            />
            <div className="flex mt-2">
              {formData?.Attachments?.[index]?.imagePath && (
                <>
                  <p className="font-semibold">Status: </p>
                  <p
                    className={`ml-2 ${formData.Attachments?.[index]?.misspunch_inout == "1"
                        ? "text-save font-bold"
                        : formData.Attachments[index]?.misspunch_inout == "0"
                          ? "text-exit font-bold"
                          : ""
                      }`}
                  >
                    {formData?.Attachments?.[index]?.misspunch_inout == "1"
                      ? "Verified"
                      : formData?.Attachments[index]?.misspunch_inout == "0"
                        ? "Rejected"
                        : ""}
                  </p>
                </>
              )}
            </div>


          </div>
        );
      })}
    </div>
  );
}