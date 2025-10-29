"use client"
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
 
import { useRouter } from "next/navigation";

const columns = [
 
  { Header: "Model variant", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO"  },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "Seller", accessor: "SellerName" },
  { Header: "Purchase price", accessor: "PURCHASE_COST", Cell: ({ value }) => parseFloat(value).toFixed(2), align: "right" },
];
const Table3=()=>{
  const user = useCurrentUser();
  const [tabledata,setTabledata]=useState([])
  const [isLoading, setIsLoading] = useState(false);
  const {formData,setFormData}=useFormData()

  const data = async () => {
    setIsLoading(true); 
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Tvicm/nonDelivered`, {
        "multi_loc": user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });
      console.log(result,"nondelivered")
      setTabledata(result.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    finally {
      setIsLoading(false);
    } 
  };


  useEffect(()=>{
    data()
  },[])


  const onDoubleClick = async (row) => {
    setIsLoading(true);
    localStorage.removeItem("formData");
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Tvicm/TvViewManual`, {
        "UTD":row.UTD,
        "multi_loc": user?.branch
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });
      console.log(result,"nondelivered")
      const updatedFormData = { ...result.data };
      updatedFormData.valueforsave =true;
      updatedFormData.valueforupdate =false;
      updatedFormData.printvalue=true;
      updatedFormData.clickedonthenondelivered=true;
      updatedFormData.clickedonpendingpurchase=false;
      updatedFormData.printvaluepur=false;
      updatedFormData.IsPurchase=true;
      updatedFormData.disableallpurchase=true;
      setFormData(updatedFormData);
      back();
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
      setIsLoading(false);
    }  
  }
  
  

  const router=useRouter()

  const back=()=>{
    router.push("/autovyn/truevalue/manualmain");
  }
  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase"> non delivered tv cars</div>
              <div className="flex">
              <Button size={"default"} variant={"print"} onClick={back}>back</Button>
              </div>
            </div>
          </div>
          <DataTable columns={columns} data={tabledata} onRowDoubleClick={onDoubleClick} />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}

export default Table3