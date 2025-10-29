"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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

const Approver2 = () => {
  const user = useCurrentUser();
  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemImportFormat?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [branchdata, setBranchdata] = useState();
  const [formData1, setFormData1] = useState({
    Br_Code:String(user?.branch),Create_By:user.name
  });


  let fileInputRef = useRef(null);
  const columns1 =  [
    { Header: "Part No", accessor: "Part_No" },
    { Header: "Desc", accessor: "Descr" },
    {
      Header: "  Stock Qty",
      accessor: "Stock_Qty",
      Cell: ({ value }) => value.toFixed(2), // Format to 2 decimal places
    },
  ];

  useEffect(()=>{
    branch() 
  },[])
  const branch = async () => {
    try { 
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/branch`,
            {
            },
            {
                headers: {
                    compcode: user?.Comp_Code,name:user?.name,
                },
            }
        );
        // console.log(response, "Data saved successfully.");
        // console.log(response.data.Result.Branch, "Data saved successfully.");
        setBranchdata(response.data.Result.Branch)
    } catch (error) {
        console.log("Error saving data:", error.response?.data || error.message);
    }}
    
  const handleButtonClick = async () => {
    try {
      setTabledata([]);  
      setisLoadingonpage(true);  
      showSideAlert("Uploading file, please wait...", "loading");
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("branch", formData1.Br_Code);
      formData.append("Create_By", formData1.Create_By);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/excelimport`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",  
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response,"ffffff")
      setTabledata(response.data.Result)
      showSideAlert(response.data.Message, "success");
      setisLoadingonpage(false);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);
      console.error("Error uploading file:", error);
    }
  };
 
 

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension === "xlsx" || extension === "xls") {
        setFile(file);
      } else {
        setFile(null);
        fileInputRef.current.value = "";
        alert("Please select a valid Excel file.");
      }
    }
  };
  
  const abcd = () => {};


 
    
const handleInputChange = (name,value) => {
    setFormData1(prev => ({
        ...prev,
        [name]: value,
    }));
};


const formate = async () => {
  try {
    window.location.href = `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/formatstock?compcode=${user?.Comp_Code}`;
  } catch (error) {
    console.error("Error occurred while making the get request:", error);
  }}



const a =user?.multi
const selectedValues = a.split(',');
const filteredBranchData = branchdata?.filter(option => selectedValues.includes(option.value));
  return (<>
   <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                          {" "}
                          <FaTools size={34} className="" title="Payroll" />
                          <div className="ml-4"> Part Stock Register Import </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant={"save"} onClick={formate} >
              Download Sample
            </Button>
                          <Button variant={"print"} onClick={() => window.history.back()}>
                            back
                          </Button>
                        </div>
                      </div>
                    </div>
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
    
        <div className="grid grid-cols-12 p-3 gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
            <div className="lg:col-span-3 md:col-span-4 col-span-12">
               <Eselect h={"9"}
                option={filteredBranchData}
                 title={"Branch"}
                 name="Br_Code"
                //  disabled={true}
                 initialValue={formData1?.Br_Code}
                 handleInputChange={handleInputChange}> </Eselect>
            </div>
            <div className="lg:col-span-3 md:col-span-4 col-span-12">
                <div className="font-bold text-xs mt-1 mb-1 capitalize"> Upload Excel File</div>
            <input
              type="file"
              className=" h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              accept=".xlsx, .xls"
              onChange={handleChange}
              ref={fileInputRef}
            />
            </div>
              <div className="lg:col-span-3 md:col-span-4 col-span-12 lg:mt-6 md:mt-6 mt-2">
             <Button variant={"save"} onClick={handleButtonClick}>
              import
            </Button>
            </div>
        </div>
      </div>
   
   
    </div>
    <div className="grid grid-cols-12 p-2 mt-1 gap-2 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
    <div className="col-span-12">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            selectValue="UTD"
            data={tabledata}
            height="350px"
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoadingonpage} />
    </>
  );
};

export default Approver2;
