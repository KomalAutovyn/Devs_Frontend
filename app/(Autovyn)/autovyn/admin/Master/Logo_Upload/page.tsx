"use client";
import { useEffect, useState, useCallback } from "react"; //correct
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";
import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import ReportsRights from "@/components/Templates/ReportsRights";
import Swal from "sweetalert2";
import axios from "axios";
import Eselect from "@/components/atoms/Eselect";
import { toast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { FaUsers } from "react-icons/fa";
import FileViewer from "@/components/atoms/FileviewerBank";
import { GrUserAdmin } from "react-icons/gr";
import MediumTitle from "@/components/atoms/MediumTitle";


interface PurchaseReq {
  Maruti_Logo: string | null;
  Comp_Logo: string | null;
  Created_By: string | null;
  Location: string | null;
}


const Page = () => {
  const user = useCurrentUser();
  const [generatedOtp, setGeneratedOtp] = useState(false);

  // Using filters for all inputs
  const [filters, setFilters] = useState({
    inputText: "",
    otp: "",
    encryptedText: "",
  });

  const initialPurchaseReq: PurchaseReq = {

    Comp_Logo: null,
    Maruti_Logo: null,
    Created_By: user?.name,
    Location: user?.branch,
  };

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);

  const [dates, setDates] = useState({
    Image: null,
    maruti_Image: null,
  });



  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));

  };

  const updatedataimage = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadedImageforlogo`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
            token: user?.email
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        Comp_Logo: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      })

    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };



  // add marutilogo 



  const handleFileChange1 = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      maruti_Image: file,
    }));

  };

  const updatedataimage1 = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.maruti_Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadedImageforMaruti_Logo`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
            token: user?.email
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        Maruti_Logo: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      })

    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <div className="col-span-12 xl:col-span-5 md:col-span-12">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">

          {/* <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="col-span-6 md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <FaUsers size={34} title="Payroll" />
                </div>
              </div>
              <div className="col-span-6 md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <Button variant={"print"} onClick={() => window.history.back()}>
                    Back
                  </Button>
                </div>
              </div>
            </div>
          </div> */}


          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <GrUserAdmin size={30} className="mt-2" title="Admin" />
                <MediumTitle text={"PDF LOGO UPLOAD"} />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>



          <div className="grid grid-cols-12 gap-2 mt-2">
            <>
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <label className="flex text-xs font-bold">
                  Company Upload Document
                </label>
                <input
                  type="file"
                  title="upload Document"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <Button
                  variant={"outline"}
                  onClick={() => updatedataimage(1)}
                  className=" text-xs mt-4 w-full"
                >
                  Upload
                </Button>
              </div>
            </>
            {formData?.Comp_Logo && (
              <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                <FileViewer
                  fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Comp_Logo}`}
                />
              </div>
            )}
          </div>




          <div className="grid grid-cols-12 gap-2 mt-2">
            <>
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <label className="flex text-xs font-bold">
                  Maruti Upload Document
                </label>
                <input
                  type="file"
                  title="upload Document"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange1(event)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <Button
                  variant={"outline"}
                  onClick={() => updatedataimage1(1)}
                  className=" text-xs mt-4 w-full"
                >
                  Upload
                </Button>
              </div>
            </>
            {formData?.Maruti_Logo && (
              <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                <FileViewer
                  fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Maruti_Logo}`}
                />
              </div>
            )}
          </div>



          <div className="py-8"></div>
        </div>
      </div>
    </main>
  );

};

export default Page;