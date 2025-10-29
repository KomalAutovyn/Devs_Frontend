// "use client";
// import React, { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import { loginAction } from "../action/loginAction";
// import Link from "next/link";
// import Image from "next/image";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import { useDebounce } from "use-debounce";
// import { useToast } from "@/components/ui/use-toast";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog2";
// import Swal from "sweetalert2";

// export default function Index() {

//   function showSideAlert(message: any, type: any) {
//     const Toast = Swal.mixin({
//       toast: true,
//       position: "top-end",
//       showConfirmButton: false,
//       timer: 3000,
//       timerProgressBar: true,
//       customClass: {
//         container: "side-alert-container",
//         popup: `side-alert-${type}`,
//         title: "side-alert-title",
//         icon: "side-alert-icon",
//       },
//     });

//     Toast.fire({
//       icon: type,
//       title: message,
//     });
//   }



//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [compCode, setCompCode] = useState("");
//   const [debouncedCompCode] = useDebounce(compCode, 500);
//   const [isModalOpen, setModalOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('')
//   const [releaseNotes, setReleaseNotes] = useState({
//     web: [],
//     mobile: [],
//   });
//   // Toggle modal visibility
//   const toggleModal = () => setModalOpen(!isModalOpen);
//   const [activeTab, setActiveTab] = useState("web");
//   const { toast } = useToast();


//   useEffect(() => {
//     // Clear all relevant items from localStorage
//     localStorage.removeItem("activeFirstLevel");
//     localStorage.removeItem("activeFirstSecond");
//     localStorage.removeItem("activeFirstThird");
//     localStorage.removeItem("submodule");
//     localStorage.removeItem("submenu");
//     localStorage.removeItem('dateRange')
//   }, []); // Empty dependency array means this effect runs once on mount



//   React.useEffect(() => {
//     if (debouncedCompCode.length >= 4) {
//       fetchYear(debouncedCompCode);
//     }
//   }, [debouncedCompCode]);
//   const {
//     handleSubmit,
//     register,
//     reset,
//     setValue,
//     formState: { errors },
//   } = useForm();

//   const [errormsg, setErrorMsg] = useState(null);
//   const [yeardata, setYearData] = useState([]);
//   const [selectedYear, setSelectedYear] = useState("");

//   const onSubmit = async (data) => {
//     const { username, password, comp_code } = data
//     localStorage.setItem("username", username);
//     if (username === 'autovyndevelopement' && password === 'autovyndevelopement') {
//       await handleVersion(comp_code)
//     } else {
//       const res = await loginAction(data);
//       setErrorMsg(res?.error);
//     }
//   };


//   useEffect(() => {
//     const storedCompCode = localStorage.getItem("compCode");
//     const storedUsername = localStorage.getItem("username");
//     if (storedUsername) {
//       setValue("username", storedUsername); // Set the username in the form
//     }
//     if (storedCompCode) {
//       setCompCode(storedCompCode);
//       setValue("comp_code", storedCompCode);
//     }
//   }, []);

//   const handleVersion = async (comp_code) => {
//     try {
//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/users/dbauthenticate`,
//         {},
//         {
//           headers: {
//             compcode: comp_code,
//           },
//         }
//       );
//       if (response.status == 200) {
//         toast({
//           title: "Db Authentication Successfull",
//           variant: "default",
//         });
//       }
//     } catch (err) {
//       toast({
//         title: "Error In Db Authentication",
//         variant: "destructive",
//       });

//       console.log(err);
//     }
//   }

//   const handleComp_Code = (e) => {
//     setCompCode(e.target.value);
//   };

//   const fetchYear = async (year) => {
//     setYearData([]);
//     try {
//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/users/getyear`,
//         year,
//         {
//           headers: {
//             compcode: year,
//           },
//         }
//       );
//       if (response.status == 200) {
//         const yeararray = [];
//         response.data?.year?.forEach(function (item) {
//           let yeardata = {};
//           yeardata.value = item.year;
//           yeardata.label =
//             "FINANCIAL YEAR 20" + item.year + " - " + (parseInt(item.year) + 1);
//           yeararray.push(yeardata);
//         });
//         setYearData(yeararray);
//         setValue("year", yeararray[0].value);
//         localStorage.setItem('compCode', year);
//       }
//     } catch (err) {
//       setYearData([]);

//       console.log(err);
//     }
//   };
//   const handleYearChange = (e) => {
//     setSelectedYear(e.target.value);
//     setValue("year", e.target.value); // Update the form value
//   };

//   useEffect(() => {
//     findall();
//   }, [isModalOpen]);

//   const findall = async () => {
//     try {
//       const result = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/users/findreleaseforlogin`,
//         {},
//         {
//           headers: {
//             compcode: 'some',
//           },
//         }
//       );
//       console.log(result, "findreleaseforlogin")
//       setReleaseNotes({
//         web: result.data.web, // Assuming response contains 'web' and 'mobile' arrays
//         mobile: result.data.mobile,
//       });
//     } catch (err) {
//       console.log(err)
//     }
//   };

//   const filterNotes = (platform) => {
//     return releaseNotes[platform].filter(note => {
//       const moduleName = note.module_name?.toLowerCase();
//       const description = note.description?.toLowerCase();
//       const solution = note.solution?.toLowerCase();
//       const benefit = note.benefit?.toLowerCase();
//       const date = note.release_date?.toLowerCase();
//       const searchQuery = searchTerm.toLowerCase();
//       return moduleName?.includes(searchQuery) ||
//         description?.includes(searchQuery) ||
//         date?.includes(searchQuery) ||
//         solution?.includes(searchQuery) ||
//         benefit?.includes(searchQuery);
//     });
//   };

//   const ModelOpenImage = () => {
//     setIsModalVisible(true)
//   }


//   const handleModalOk = () => {
//     setIsModalVisible(false);
//   };

//   const [selectedNote, setSelectedNote] = useState(null);



//   return (
//     <div className="min-h-screen  py-4 flex flex-col justify-center sm:py-12  ">
//       <div className="relative py-3 sm:max-w-xl sm:mx-auto">
//         <div className="absolute inset-0 bg-gradient-to-r from-b300 to-b600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
//         <div className="relative px-4 py-8 bg-opacity-100 bg-off dark:bg-dark dark:bg-opacity-100 shadow-lg sm:rounded-3xl sm:p-20">
//           <form onSubmit={handleSubmit(onSubmit)}>
//             <div className="max-w-md mx-auto">
//               <div className="flex items-center">
//                 <h1 className="text-2xl font-semibold uppercase flex">
//                   Welcome To Autovyn
//                   <Image src="/logo.png" alt="Autovyn" width={60} height={60} />
//                 </h1>
//               </div>

//               <div className="divide-y divide-gray-200">
//                 <div className="py-8 text-base leading-6 space-y-2 text-gray-700 sm:text-lg sm:leading-7">
//                   <div className="w-full px-1">
//                     <fieldset>
//                       <label
//                         className="block uppercase  text-xs font-bold mb-1"
//                         htmlFor="comp_code"
//                       >
//                         Company Code
//                       </label>
//                       <Input
//                         type="text"
//                         className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
//                         {...register("comp_code", { required: true })}
//                         onChange={handleComp_Code}
//                       />

//                       {errors.comp_code?.type == "required" && (
//                         <p className="text-xs uppercase font-bold mb-1 text-exit">
//                           Company Code Required
//                         </p>
//                       )}
//                     </fieldset>
//                   </div>
//                   <div className="relative w-full px-1">
//                     <label
//                       className="block uppercase  text-xs font-bold mb-1"
//                       htmlFor="name"
//                     >
//                       Select Financial Year
//                     </label>
//                     <select
//                       className="border-0 py-2 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
//                       {...register("year", { required: true })}
//                       value={selectedYear}
//                       onChange={handleYearChange}
//                     >
//                       {yeardata.map((item, index) => (
//                         <option key={index} value={item.value}>
//                           {item.label}
//                         </option>
//                       ))}
//                     </select>
//                     {errors.year?.type == "required" && (
//                       <p className="text-xs uppercase font-bold mb-1 text-exit">
//                         Select Financial Year
//                       </p>
//                     )}
//                   </div>

//                   <div className="w-full px-1">
//                     <fieldset>
//                       <label
//                         className="block uppercase  text-xs font-bold mb-1"
//                         htmlFor="Username"
//                       >
//                         UserName
//                       </label>
//                       <Input
//                         type="text"
//                         className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
//                         {...register("username", { required: true })}
//                       />

//                       {errors.username?.type == "required" && (
//                         <p className="text-xs uppercase font-bold mb-1 text-exit">
//                           UserName Required
//                         </p>
//                       )}
//                     </fieldset>
//                   </div>
//                   <div className="w-full  px-1">
//                     <fieldset>
//                       <label
//                         className="block uppercase  text-xs font-bold mb-1"
//                         htmlFor="Password"
//                       >
//                         Password
//                       </label>
//                       <Input

//                         className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
//                         type="password"
//                         {...register("password", { required: true })}
//                       />
//                       {errors.password?.type == "required" && (
//                         <p className="text-xs uppercase font-bold mb-1 text-exit">
//                           Password Required
//                         </p>
//                       )}
//                     </fieldset>
//                   </div>
//                   {errormsg && (
//                     <div className="text-md uppercase text-center font-bold mb-1 text-exit">
//                       {errormsg}
//                     </div>
//                   )}

//                   <div className="relative text-center">
//                     <fieldset>
//                       <button
//                         className={`uppercase mx-2 font-bold text-lg rounded-lg text-white bg-primary px-6 py-1 transition-transform transform hover:-rotate-1 hover:scale-105`}
//                         type="submit"
//                       >
//                         Submit
//                       </button>
//                     </fieldset>
//                   </div>
//                   <div className="mt-4 text-center">
//                     <button
//                       type="button"
//                       onClick={toggleModal}
//                       className="text-primary underline"
//                     >
//                       Release Note
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </form>
//         </div>
//       </div>
//       {isModalOpen && (
//         <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50 ">
//           <div className="bg-off dark:bg-dark rounded-lg shadow-lg w-full   max-w-screen-2xl p-6">
//             <h2 className="text-2xl font-bold mb-4 text-center">Release Notes</h2>

//             {/* Tabs for Web and Mobile */}
//             <div className="flex justify-center space-x-4 mb-6 border-b pb-2">
//               <button
//                 className={`px-4 py-2 ${activeTab === 'web' ? 'text-primary border-b-2 border-primary font-bold' : 'text-body-color'}`}
//                 onClick={() => setActiveTab('web')}
//               >
//                 Web
//               </button>
//               <button
//                 className={`px-4 py-2 ${activeTab === 'mobile' ? 'text-primary border-b-2 border-primary font-bold' : 'text-body-color'}`}
//                 onClick={() => setActiveTab('mobile')}
//               >
//                 Mobile
//               </button>
//             </div>

//             {/* Search Input */}
//             <div className="mb-4 flex justify-end">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="border rounded-lg p-2 w-56 max-w-xs"
//               />
//             </div>

//             {/* Content for Web or Mobile */}
//             <div className="overflow-scroll h-[350px] ">
//               <table className="min-w-full table-auto text-left ">
//                 <thead>
//                   <tr className="bg-gray-100">
//                     <th className="px-4 py-2 w-1/6">Module Name</th>  {/* ~16.6% width */}
//                     <th className="px-4 py-2 w-1/6">Date</th>         {/* ~16.6% width */}
//                     <th className="px-4 py-2 w-1/6">Problem</th>       {/* ~33.3% width */}
//                     <th className="px-4 py-2 w-1/6">Solution</th>      {/* ~16.6% width */}
//                     <th className="px-4 py-2 w-1/6">Benefit</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filterNotes(activeTab).map((note, index) => (
//                     <tr key={index} className="border-t hover:cursor-pointer" onClick={() => {
//                       if (note.images && note.images.length > 0) {
//                         setSelectedNote(note);
//                         ModelOpenImage();
//                       } else {
//                         showSideAlert("No images found for this release note.", "info");
//                       }
//                     }}>
//                       <td className="px-4 py-2 font-semibold ">{note.module_name}</td>
//                       <td className="px-4 py-2">{note.release_date
//                         ? (() => {
//                           const dateObj = new Date(note.release_date);
//                           if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

//                           const day = dateObj.getDate();
//                           const month = dateObj.toLocaleString("default", { month: "long" });
//                           const year = dateObj.getFullYear();
//                           return `${day} ${month} ${year}`;
//                         })()
//                         : ""}</td>
//                       <td className="px-4 py-2 ">{note.description}</td>
//                       <td className="px-4 py-2 ">{note.solution}</td>
//                       <td className="px-4 py-2">{note.benefit}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Close Button */}
//             <div className="text-center mt-6">
//               <button
//                 onClick={toggleModal}
//                 className="bg-exit text-white px-4 py-2 rounded-lg"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>

//       )}


//       <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
//         <DialogContent className="w-full max-w-screen-2xl lg:h-[640px] md:h-[700px] z-50">
//           <DialogHeader>
//             {/* <div>hello</div> */}

//             <DialogTitle className="mt-2 ml-3 flex">
//               <div>Release Images</div>
//             </DialogTitle>

//             <hr className="bg-body-color mx-2" />

//             <DialogDescription>
//               <div className="p-2" style={{ maxHeight: "600px", overflowY: "scroll" }}>
//                 {selectedNote?.images?.length > 0 ? (
//                   <div className="grid grid-cols-12 pt-4 gap-x-5 gap-y-6">
//                     {selectedNote.images.map((img: any, index: any) => (
//                       <div
//                         key={index}
//                         className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-4"
//                       >
//                         <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
//                           <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
//                             <Image
//                               width={80}
//                               height={80}
//                               src={`https://erp.autovyn.com/backend/fetch?filePath=${img}`}
//                               alt={`Uploaded ${index + 1}`}
//                               className="w-full h-full object-contain rounded-lg"
//                             />
//                           </label>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <p className="text-center text-sm text-gray-500 pt-6">No images found.</p>
//                 )}
//               </div>
//             </DialogDescription>
//           </DialogHeader>
//         </DialogContent>
//       </Dialog>



//     </div>
//   );
// }





















































"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { loginAction } from "../action/loginAction";
import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useDebounce } from "use-debounce";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Swal from "sweetalert2";

export default function Index() {

  function showSideAlert(message: any, type: any) {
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

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [compCode, setCompCode] = useState("");
  const [debouncedCompCode] = useDebounce(compCode, 500);
  const [isModalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('')
  const [releaseNotes, setReleaseNotes] = useState({
    web: [],
    mobile: [],
  });
  // Toggle modal visibility
  const toggleModal = () => setModalOpen(!isModalOpen);
  const [activeTab, setActiveTab] = useState("web");
  const { toast } = useToast();

  useEffect(() => {
    // Clear all relevant items from localStorage
    localStorage.removeItem("activeFirstLevel");
    localStorage.removeItem("activeFirstSecond");
    localStorage.removeItem("activeFirstThird");
    localStorage.removeItem("submodule");
    localStorage.removeItem("submenu");
    localStorage.removeItem('dateRange')
  }, []); // Empty dependency array means this effect runs once on mount

  React.useEffect(() => {
    if (debouncedCompCode.length >= 4) {
      fetchYear(debouncedCompCode);
    }
  }, [debouncedCompCode]);

  const {
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [errormsg, setErrorMsg] = useState(null);
  const [yeardata, setYearData] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");

  const onSubmit = async (data) => {
    const { username, password, comp_code } = data
    localStorage.setItem("username", username);
    if (username === 'autovyndevelopement' && password === 'autovyndevelopement') {
      await handleVersion(comp_code)
    } else {
      const res = await loginAction(data);
      setErrorMsg(res?.error);
    }
  };

  useEffect(() => {
    const storedCompCode = localStorage.getItem("compCode");
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setValue("username", storedUsername); // Set the username in the form
    }
    if (storedCompCode) {
      setCompCode(storedCompCode);
      setValue("comp_code", storedCompCode);
    }
  }, []);

  const handleVersion = async (comp_code) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/dbauthenticate`,
        {},
        {
          headers: {
            compcode: comp_code,
          },
        }
      );
      if (response.status == 200) {
        toast({
          title: "Db Authentication Successfull",
          variant: "default",
        });
      }
    } catch (err) {
      toast({
        title: "Error In Db Authentication",
        variant: "destructive",
      });

      console.log(err);
    }
  }

  const handleComp_Code = (e) => {
    setCompCode(e.target.value);
  };

  const fetchYear = async (year) => {
    setYearData([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/getyear`,
        year,
        {
          headers: {
            compcode: year,
          },
        }
      );
      if (response.status == 200) {
        const yeararray = [];
        response.data?.year?.forEach(function (item) {
          let yeardata = {};
          yeardata.value = item.year;
          yeardata.label =
            "FINANCIAL YEAR 20" + item.year + " - " + (parseInt(item.year) + 1);
          yeararray.push(yeardata);
        });
        setYearData(yeararray);
        setValue("year", yeararray[0].value);
        localStorage.setItem('compCode', year);
      }
    } catch (err) {
      setYearData([]);

      console.log(err);
    }
  };

  const handleYearChange = (e) => {
    setSelectedYear(e.target.value);
    setValue("year", e.target.value); // Update the form value
  };

  useEffect(() => {
    findall();
  }, [isModalOpen]);

  const findall = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/findreleaseforlogin`,
        {},
        {
          headers: {
            compcode: 'some',
          },
        }
      );
      console.log(result, "findreleaseforlogin")
      setReleaseNotes({
        web: result.data.web, // Assuming response contains 'web' and 'mobile' arrays
        mobile: result.data.mobile,
      });
    } catch (err) {
      console.log(err)
    }
  };

  const filterNotes = (platform) => {
    return releaseNotes[platform].filter(note => {
      const moduleName = note.module_name?.toLowerCase();
      const description = note.description?.toLowerCase();
      const solution = note.solution?.toLowerCase();
      const benefit = note.benefit?.toLowerCase();
      const date = note.release_date?.toLowerCase();
      const searchQuery = searchTerm.toLowerCase();
      return moduleName?.includes(searchQuery) ||
        description?.includes(searchQuery) ||
        date?.includes(searchQuery) ||
        solution?.includes(searchQuery) ||
        benefit?.includes(searchQuery);
    });
  };

  const ModelOpenImage = () => {
    setIsModalVisible(true)
  }

  const handleModalOk = () => {
    setIsModalVisible(false);
  };

  const [selectedNote, setSelectedNote] = useState(null);

  return (
    <div className="min-h-screen py-4 flex flex-col justify-center sm:py-12 bg-[#F3F8FC]">

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[#193A69] clip-diagonal"></div>
      </div>

      {/* Main Container with Diagonal Design */}
      <div className="relative w-full max-w-[1263px] mx-auto bg-tansparent shadow-[0_0_50px_0_rgba(0,0,0,0.3)] rounded-2xl overflow-hidden min-h-[600px]">

        {/* Diagonal Blue Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-tansparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex h-full min-h-[600px]">

          {/* Left Side - Logo and Welcome Section (White Background) */}
          {/* <div className="w-1/2 flex flex-col justify-center items-center p-12">
            <div className="">
              <Image
                src="/logo.png"
                alt="Autovyn"
                width={120}
                height={120}
                className="mb-4"
              />
            </div>
            <div className="space-y-2">
              <h1 className="text-6xl font-bold text-[#193A69] uppercase">
                AUTO-VYN
              </h1>
              <p className="text-xl text-[#193A69]/80 font-medium ">
                Automation Through Technologies
              </p>

            </div>
          </div> */}


          <div className="w-1/2 flex flex-col justify-center items-center  p-12">
            <div className="mb-4 flex flex-col justify-center items-center  ">
              <Image
                src="/logo.png"
                alt="Autovyn"
                width={120}
                height={120}
                className="mb-4"
              />

              <div className="space-y-2 flex flex-col justify-center items-center">
                <h1 className="text-5xl font-bold text-[#193A69] uppercase">
                  AUTO-VYN
                </h1>
                <p className="text-xl text-[#193A69]/80 font-bold">
                  Automation Through Technologies
                </p>

              </div>
            </div>
          </div>

          {/* Right Side - Login Form (Blue Background) */}
          <div className="w-1/2 flex flex-col justify-center items-center p-12">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="max-w-md mx-auto ">
                <div className="flex items-center">
                  <h1 className="text-3xl font-semibold uppercase flex text-white">
                    Welcome To Autovyn
                  </h1>
                </div>

                <div className="divide-y divide-gray-200">
                  <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                    <div className="w-full px-1">
                      <fieldset>
                        <label
                          className="block uppercase  text-sm font-semibold mb-1 text-white"
                          htmlFor="comp_code"
                        >
                          Company Code
                        </label>
                        <Input
                          type="text"
                          className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                          {...register("comp_code", { required: true })}
                          onChange={handleComp_Code}
                        />

                        {errors.comp_code?.type == "required" && (
                          <p className="text-xs uppercase font-bold mb-1 text-exit">
                            Company Code Required
                          </p>
                        )}
                      </fieldset>
                    </div>
                    <div className="relative w-full px-1">
                      <label
                        className="block uppercase  text-sm font-semibold mb-1 text-white"
                        htmlFor="name"
                      >
                        Select Financial Year
                      </label>
                      <select
                        className="border-0 py-2 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                        {...register("year", { required: true })}
                        value={selectedYear}
                        onChange={handleYearChange}
                      >
                        {yeardata.map((item, index) => (
                          <option key={index} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                      {errors.year?.type == "required" && (
                        <p className="text-xs uppercase font-bold mb-1 text-exit">
                          Select Financial Year
                        </p>
                      )}
                    </div>

                    <div className="w-full px-1">
                      <fieldset>
                        <label
                          className="block uppercase  text-sm font-semibold mb-1 text-white"
                          htmlFor="Username"
                        >
                          UserName
                        </label>
                        <Input
                          type="text"
                          className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                          {...register("username", { required: true })}
                        />

                        {errors.username?.type == "required" && (
                          <p className="text-xs uppercase font-bold mb-1 text-exit">
                            UserName Required
                          </p>
                        )}
                      </fieldset>
                    </div>
                    <div className="w-full  px-1">
                      <fieldset>
                        <label
                          className="block uppercase  text-sm font-semibold mb-1 text-white"
                          htmlFor="Password"
                        >
                          Password
                        </label>
                        <Input

                          className="border-0 px-1.5 py-1.5 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                          type="password"
                          {...register("password", { required: true })}
                        />
                        {errors.password?.type == "required" && (
                          <p className="text-xs uppercase font-bold mb-1 text-exit">
                            Password Required
                          </p>
                        )}
                      </fieldset>
                    </div>
                    {errormsg && (
                      <div className="text-md uppercase text-center font-bold mb-1 text-exit">
                        {errormsg}
                      </div>
                    )}

                    <div className="relative text-center ">
                      <fieldset>
                        <button
                          className="w-full mt-4 bg-white hover:bg-gray-100 text-[#193A69] font-bold py-1 px-4 rounded transition-colors duration-200 transform hover:scale-105 shadow"
                          type="submit"
                        >
                          LOGIN
                        </button>

                      </fieldset>
                    </div>
                    <div className="mt-4 text-center">
                      <button
                        type="button"
                        onClick={toggleModal}
                        className="text-white underline"
                      >
                        Release Note
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50 ">
          <div className="bg-off dark:bg-dark rounded-lg shadow-lg w-full   max-w-screen-2xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-center">Release Notes</h2>

            {/* Tabs for Web and Mobile */}
            <div className="flex justify-center space-x-4 mb-6 border-b pb-2">
              <button
                className={`px-4 py-2 ${activeTab === 'web' ? 'text-primary border-b-2 border-primary font-bold' : 'text-body-color'}`}
                onClick={() => setActiveTab('web')}
              >
                Web
              </button>
              <button
                className={`px-4 py-2 ${activeTab === 'mobile' ? 'text-primary border-b-2 border-primary font-bold' : 'text-body-color'}`}
                onClick={() => setActiveTab('mobile')}
              >
                Mobile
              </button>
            </div>

            {/* Search Input */}
            <div className="mb-4 flex justify-end">
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border rounded-lg p-2 w-56 max-w-xs"
              />
            </div>

            {/* Content for Web or Mobile */}
            <div className="overflow-scroll h-[350px] ">
              <table className="min-w-full table-auto text-left ">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 w-1/6">Module Name</th>  {/* ~16.6% width */}
                    <th className="px-4 py-2 w-1/6">Date</th>         {/* ~16.6% width */}
                    <th className="px-4 py-2 w-1/6">Problem</th>       {/* ~33.3% width */}
                    <th className="px-4 py-2 w-1/6">Solution</th>      {/* ~16.6% width */}
                    <th className="px-4 py-2 w-1/6">Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {filterNotes(activeTab).map((note, index) => (
                    <tr key={index} className="border-t hover:cursor-pointer" onClick={() => {
                      if (note.images && note.images.length > 0) {
                        setSelectedNote(note);
                        ModelOpenImage();
                      } else {
                        showSideAlert("No images found for this release note.", "info");
                      }
                    }}>
                      <td className="px-4 py-2 font-semibold ">{note.module_name}</td>
                      <td className="px-4 py-2">{note.release_date
                        ? (() => {
                          const dateObj = new Date(note.release_date);
                          if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

                          const day = dateObj.getDate();
                          const month = dateObj.toLocaleString("default", { month: "long" });
                          const year = dateObj.getFullYear();
                          return `${day} ${month} ${year}`;
                        })()
                        : ""}</td>
                      <td className="px-4 py-2 ">{note.description}</td>
                      <td className="px-4 py-2 ">{note.solution}</td>
                      <td className="px-4 py-2">{note.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Close Button */}
            <div className="text-center mt-6">
              <button
                onClick={toggleModal}
                className="bg-exit text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>

      )}


      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-full max-w-screen-2xl lg:h-[640px] md:h-[700px] z-50">
          <DialogHeader>
            {/* <div>hello</div> */}

            <DialogTitle className="mt-2 ml-3 flex">
              <div>Release Images</div>
            </DialogTitle>

            <hr className="bg-body-color mx-2" />

            <DialogDescription>
              <div className="p-2" style={{ maxHeight: "600px", overflowY: "scroll" }}>
                {selectedNote?.images?.length > 0 ? (
                  <div className="grid grid-cols-12 pt-4 gap-x-5 gap-y-6">
                    {selectedNote.images.map((img: any, index: any) => (
                      <div
                        key={index}
                        className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 xl:col-span-4"
                      >
                        <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex">
                          <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                            <Image
                              width={80}
                              height={80}
                              src={`https://erp.autovyn.com/backend/fetch?filePath=${img}`}
                              alt={`Uploaded ${index + 1}`}
                              className="w-full h-full object-contain rounded-lg"
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-sm text-gray-500 pt-6">No images found.</p>
                )}
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* CSS for Diagonal Clip */}
      <style jsx>{`
        .clip-diagonal {
          clip-path: polygon(60% 0, 100% 0, 100% 100%, 40% 100%);
        }
      `}</style>
    </div>
  );
}