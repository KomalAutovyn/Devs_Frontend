"use client";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import FileViewer from "@/components/atoms/Fileviewer";
import Image from "next/image";
const DocUpload = ({ DropDownData }) => {
  const { formData, setFormData } = useFormData();

  const [imageSrc, setImageSrc] = useState<(string | null)[]>(
    Array(8).fill(null)
  );
  const [imageFiles, setImageFiles] = useState<(File | null)[]>(
    Array(8).fill(null)
  );

  const [formData1, setFormData1] = useState({
    images: [],
  });
  const user = useCurrentUser();

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.IcmDtl,
        [name]: value,
      },
    }));
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const newImageFiles = [...imageFiles];
      newImageFiles[index] = file;
      setImageFiles(newImageFiles);
  
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageSrc((prevSrc) =>
          prevSrc.map((src, i) => (i === index ? e.target?.result as string : src))
        );
  
        // Update formData1 with the new image URL
        setFormData1((prev) => {
          const updatedImages = [...prev.images];
          updatedImages[index] = {
            path: e.target?.result as string,
            SRNO: (index + 1).toString(),
          };
          return { ...prev, images: updatedImages };
        });
      };
  
      if (file.type.startsWith("image/")) {
        reader.readAsDataURL(file);
      } else if (file.type === "application/pdf") {
        const fileUrl = URL.createObjectURL(file);
        setImageSrc((prevSrc) =>
          prevSrc.map((src, i) => (i === index ? fileUrl : src))
        );
  
        setFormData1((prev) => {
          const updatedImages = [...prev.images];
          updatedImages[index] = {
            path: fileUrl,
            SRNO: (index + 1).toString(),
          };
          return { ...prev, images: updatedImages };
        });
      }
    }
  };
  

  useEffect(() => {
    if (formData1?.images) {
      const initialImageSrc = [];
      formData1.images.forEach((image) => {
        if (image.path) {
          initialImageSrc[
            parseInt(image.SRNO) - 1
          ] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
        }
      });
      console.log(initialImageSrc, "ahdjasgdajsgdjhasasjhdhj");
      setImageSrc(initialImageSrc);
    }
  }, [formData1?.images]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      ImgSourseArray: imageFiles,
    }));
  }, [imageFiles]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 bg-slate-300 pt-4 gap-4  max-h-[400px] overflow-y-auto">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
          <div key={index} className="justify-center">
            <div className="flex justify-center font-extrabold">
              {index === 0
                ? "PAN Card"
                : index == 1
                ? "Aadhar Card"
                : index == 2
                ? "Corporate Document - 1"
                : index === 3
                ? "Corporate Document - 2"
                : index == 4
                ? "Finance Delivery Order"
                : index == 5
                ? "Sale Covering Letter"
                : index == 6
                ? "Exchange Document - 1"
                : index == 7
                ? "Exchange Document - 2"
                : ""}{" "}
            </div>
            <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
              <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                {imageSrc[index] ? (
                 
                  // <FileViewer
                  //   fileLink={`${imageSrc[index]}`}
                  //   celldata={"File Uploaded Sucessfully"}
                  // />
                  <>
                   {console.log(imageSrc,'imageSrc')}
                  <Image
                    width={80}
                    height={80}
                    src={imageSrc[index]}
                    alt="Uploaded Images"
                    className="w-full h-full object-fill rounded-lg"
                  />
                  </>
                ) : (
                  
                  <span className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                    <svg
                      className="w-9 h-9 text-gray-800 dark:text-white text-save"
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
                    <span className="mt-2 text-b600">
                      {index === 0
                        ? "PAN Card"
                        : index == 1
                        ? "Aadhar Card"
                        : index == 2
                        ? "Corporate Document - 1"
                        : index === 3
                        ? "Corporate Document - 2"
                        : index == 4
                        ? "Finance Delivery Order"
                        : index == 5
                        ? "Sale Covering Letter"
                        : index == 6
                        ? "Exchange Document - 1"
                        : index == 7
                        ? "Exchange Document - 2"
                        : ""}{" "}
                    </span>
                  </span>
                )}
                <input
                  type="file"
                  className="hidden"
                  name="images"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={(event) => handleFileChange(event, index)}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default DocUpload;
