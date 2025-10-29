// import Image from "next/image";
// import React, { useState } from "react";
// import { useFormData } from "./Context/FormDataContext";
// import FileViewer from "@/components/atoms/Fileviewer";
// import { useToast } from "@/components/ui/use-toast";
// import Ainput from "@/components/atoms/Input";

// const uploadFields = Array.from({ length: 8 }, (_, i) => `Document${i + 1}`);

// const Docupload = () => {
//   const { formData, setFormData } = useFormData();
//   const [filePreviews, setFilePreviews] = useState<{ [key: string]: string | null }>({});
//   const { toast } = useToast();

//   const handleFileChange = (event, type) => {
//     const file = event.target.files[0];
//     if (file?.type.startsWith("image/")) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         const src = e.target?.result;
//         setFilePreviews((prev) => ({ ...prev, [type]: src as string }));
//         setFormData((prev) => ({ ...prev, [type]: file }));
//       };
//       reader.readAsDataURL(file);
//     } else {
//       setFilePreviews((prev) => ({ ...prev, [type]: null }));
//       toast({
//         title: "Invalid file type",
//         description: "Please upload an image file (JPEG, PNG, JPG)",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleInputChange = (name: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const getImageUrl = (path: any) => {
//     if (!path) return "";

//     // If it's a File object, generate a local URL for preview
//     if (typeof path === "object" && path instanceof File) {
//       return URL.createObjectURL(path);
//     }

//     // If it's a string path, process normally
//     if (typeof path === "string") {
//       return path.startsWith("http") || path.startsWith("data:")
//         ? path
//         : `https://erp.autovyn.com/backend/fetch?filePath=${path}`;
//     }

//     return "";
//   };



//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 bg-slate-300 pt-4 gap-4">
//       {uploadFields.map((field, i) => {
//         const preview = filePreviews[field];
//         const path = formData?.[field];
//         const desc = formData?.[`${field}_Desc`] || "";

//         return (
//           <div key={i} className="bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow">
//             <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100">
//               {!preview && !path ? (
//                 <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center gap-2">
//                   <svg className="w-6 h-6 text-gray-800 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
//                     <path
//                       fillRule="evenodd"
//                       d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
//                       clipRule="evenodd"
//                     />
//                   </svg>
//                   <span className="text-center px-2">Upload Image</span>
//                 </span>
//               ) : (
//                 <Image
//                   width={80}
//                   height={80}
//                   src={getImageUrl(preview || path)}
//                   alt={`Uploaded ${field}`}
//                   className="w-full h-full object-fill rounded-lg"
//                 />
//               )}
//               <input
//                 type="file"
//                 className="hidden"
//                 name={field}
//                 accept="image/png, image/jpeg, image/jpg"
//                 onChange={(e) => handleFileChange(e, field)}
//               />
//             </label>

//             <Ainput
//               className="h-6 mt-2 border"
//               title="Description"
//               type="text"
//               name={`${field}_Desc`}
//               value={desc}
//               handleInputChange={handleInputChange}
//             />
//             <FileViewer fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${path}`} celldata="" />
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default Docupload;


























import Image from "next/image";
import React, { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import FileViewer from "@/components/atoms/Fileviewer";
import { useToast } from "@/components/ui/use-toast";
import Ainput from "@/components/atoms/Input";

const uploadFields = Array.from({ length: 8 }, (_, i) => `Document${i + 1}`);

const Docupload = () => {
  const { formData, setFormData } = useFormData();
  const [filePreviews, setFilePreviews] = useState<{ [key: string]: string | null }>({});
  const { toast } = useToast();

  const handleFileChange = (event, type, index) => {
    const file = event.target.files[0];
    if (file?.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result; 
        setFilePreviews((prev) => ({ ...prev, [type]: src as string }));
        setFormData((prev) => ({ ...prev, [type]: file }));
        
        // Log the index and file information to console
        console.log(`Uploaded file index: ${index}`);
        console.log(`File name: ${file.name}`);
        console.log(`File type: ${file.type}`);
        console.log(`File size: ${file.size} bytes`);
        console.log(`Field name: ${type}`);
      };
      reader.readAsDataURL(file);
    } else {
      setFilePreviews((prev) => ({ ...prev, [type]: null }));
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPEG, PNG, JPG)",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const getImageUrl = (path: any) => {
    if (!path) return "";

    // If it's a File object, generate a local URL for preview
    if (typeof path === "object" && path instanceof File) {
      return URL.createObjectURL(path);
    }

    // If it's a string path, process normally
    if (typeof path === "string") {
      return path.startsWith("http") || path.startsWith("data:")
        ? path
        : `https://erp.autovyn.com/backend/fetch?filePath=${path}`;
    }

    return "";
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 bg-slate-300 pt-4 gap-4">
      {uploadFields.map((field, i) => {
        const preview = filePreviews[field];
        const path = formData?.[field];
        const desc = formData?.[`${field}_Desc`] || "";
        const index = i // Calculate the index (1-based)

        return (
          <div key={i} className="bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow">
            <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100">
              {!preview && !path ? (
                <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center gap-2">
                  <svg className="w-6 h-6 text-gray-800 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      fillRule="evenodd"
                      d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-center px-2">Upload Image {index}</span>
                </span>
              ) : (
                <Image
                  width={80}
                  height={80}
                  src={getImageUrl(preview || path)}
                  alt={`Uploaded ${field} (Index: ${index})`}
                  className="w-full h-full object-fill rounded-lg"
                />
              )}
              <input
                type="file"
                className="hidden"
                name={field}
                accept="image/png, image/jpeg, image/jpg"
                onChange={(e) => handleFileChange(e, field, index)}
              />
            </label>

            <Ainput
              className="h-6 mt-2 border"
              title="Description"
              type="text"
              name={`${field}_Desc`}
              value={desc}
              handleInputChange={handleInputChange}
              disabled={!preview && !path}
            />
            <FileViewer fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${path}`} celldata="" />
          </div>
        );
      })}
    </div>
  );
};

export default Docupload;
