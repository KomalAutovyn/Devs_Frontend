"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}
const Attachment = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const { toast } = useToast();
  const handleFileChange = async (event, index) => {
    const file = event.target.files[0];
    console.log(file, index, "sskss");
    if (file) {
      await updatedataimage(file, index);
    }
  };
  const updatedataimage = async (file, index) => {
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
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      )
      setFormData((prev) => {
        const updatedAttachments = [...prev.Attachments];
        updatedAttachments[index] = result.data; // Assuming result.data contains the URL or identifier for the uploaded image

        return {
          ...prev,
          Attachments: updatedAttachments as [
            string | number | null,
            string | number | null,
            string | number | null,
            string | number | null,
            string | number | null,
            string | number | null
          ],
        };
      });
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="grid grid-cols-12 pt-4 gap-2">
      {[...Array(6)].map((_, index) => {
        const attachmentKey = `Image${index + 1}`;
        return (
          <div key={index} className="col-span-2 md:col-span-2 sm:col-span-6">
            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
              <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                {!formData?.Attachments[index] ? (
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
                    src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Attachments[index]}`}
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
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Attachment;
